import { NextRequest } from "next/server";
import OpenAI from "openai";

// AI Provider configuration
const AI_PROVIDERS = {
  openai: {
    baseURL: "https://api.openai.com/v1",
    apiKey: process.env.OPENAI_API_KEY,
    models: ["gpt-4", "gpt-3.5-turbo"],
  },
  anthropic: {
    baseURL: "https://api.anthropic.com/v1",
    apiKey: process.env.ANTHROPIC_API_KEY,
    models: ["claude-3-opus", "claude-3-sonnet"],
  },
  zhipu: {
    baseURL: "https://open.bigmodel.cn/api/paas/v4",
    apiKey: process.env.GLM_API_KEY,
    models: ["glm-4.7", "glm-4"],
  },
};

// Get provider for model
function getProviderForModel(modelId: string): keyof typeof AI_PROVIDERS {
  if (modelId.startsWith("gpt")) return "openai";
  if (modelId.startsWith("claude")) return "anthropic";
  if (modelId.startsWith("glm")) return "zhipu";
  return "openai"; // default
}

// Rate limiting (simple in-memory, use Redis in production)
const rateLimits = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(userId: string, limit: number = 50): boolean {
  const now = Date.now();
  const userLimit = rateLimits.get(userId);

  if (!userLimit || userLimit.resetAt < now) {
    rateLimits.set(userId, { count: 1, resetAt: now + 24 * 60 * 60 * 1000 });
    return true;
  }

  if (userLimit.count >= limit) {
    return false;
  }

  userLimit.count++;
  return true;
}

export async function POST(request: NextRequest) {
  try {
    const { messages, model = "gpt-3.5-turbo" } = await request.json();

    // Validate input
    if (!messages || !Array.isArray(messages)) {
      return new Response(JSON.stringify({ error: "Messages array is required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Check rate limit (mock user ID - in production, get from auth)
    const userId = "demo-user";
    if (!checkRateLimit(userId)) {
      return new Response(JSON.stringify({ error: "Rate limit exceeded" }), {
        status: 429,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Get provider configuration
    const providerName = getProviderForModel(model);
    const provider = AI_PROVIDERS[providerName];

    if (!provider.apiKey) {
      return new Response(JSON.stringify({ error: `API key not configured for ${providerName}` }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Create OpenAI client (works with OpenAI-compatible APIs)
    const client = new OpenAI({
      apiKey: provider.apiKey,
      baseURL: provider.baseURL,
    });

    // Create streaming response
    const stream = await client.chat.completions.create({
      model,
      messages: messages.map((m: { role: string; content: string }) => ({
        role: m.role as "user" | "assistant" | "system",
        content: m.content,
      })),
      stream: true,
      max_tokens: 4096,
      temperature: 0.7,
    });

    // Convert to SSE stream
    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            const content = chunk.choices[0]?.delta?.content || "";
            if (content) {
              const data = JSON.stringify({
                choices: [{ delta: { content } }],
              });
              controller.enqueue(encoder.encode(`data: ${data}\n\n`));
            }
          }
          controller.enqueue(encoder.encode("data: [DONE]\n\n"));
          controller.close();
        } catch (error) {
          console.error("[CHAT] Stream error:", error);
          controller.error(error);
        }
      },
    });

    // Log usage
    console.log(`[CHAT] User ${userId} sent message using ${model}`);

    return new Response(readable, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error) {
    console.error("[CHAT] Error:", error);
    return new Response(JSON.stringify({ error: "Failed to process chat request" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}