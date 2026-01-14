// AI Providers Integration
// ========================
// This module handles connections to various AI providers:
// - OpenAI (GPT-4, GPT-3.5)
// - Anthropic (Claude)
// - Zhipu AI (GLM)
// - Local/Custom endpoints

import OpenAI from 'openai';

// Provider configurations
export const AI_PROVIDERS = {
  openai: {
    name: 'OpenAI',
    baseUrl: 'https://api.openai.com/v1',
    models: ['gpt-4o', 'gpt-4o-mini', 'gpt-4-turbo', 'gpt-3.5-turbo'],
  },
  anthropic: {
    name: 'Anthropic',
    baseUrl: 'https://api.anthropic.com/v1',
    models: ['claude-3-5-sonnet-20241022', 'claude-3-haiku-20240307'],
  },
  zhipu: {
    name: 'Zhipu AI',
    baseUrl: 'https://open.bigmodel.cn/api/paas/v4',
    models: ['glm-4', 'glm-4-flash', 'glm-3-turbo'],
  },
  custom: {
    name: 'Custom',
    baseUrl: process.env.CUSTOM_AI_BASE_URL || '',
    models: [],
  },
} as const;

export type ProviderName = keyof typeof AI_PROVIDERS;
export type ModelId = string;

// Model metadata
export interface ModelInfo {
  id: string;
  name: string;
  provider: ProviderName;
  contextLength: number;
  inputCostPer1k: number;
  outputCostPer1k: number;
  capabilities: string[];
}

export const MODEL_INFO: Record<string, ModelInfo> = {
  'gpt-4o': {
    id: 'gpt-4o',
    name: 'GPT-4o',
    provider: 'openai',
    contextLength: 128000,
    inputCostPer1k: 0.005,
    outputCostPer1k: 0.015,
    capabilities: ['vision', 'function-calling', 'json-mode'],
  },
  'gpt-4o-mini': {
    id: 'gpt-4o-mini',
    name: 'GPT-4o Mini',
    provider: 'openai',
    contextLength: 128000,
    inputCostPer1k: 0.00015,
    outputCostPer1k: 0.0006,
    capabilities: ['vision', 'function-calling', 'json-mode'],
  },
  'claude-3-5-sonnet-20241022': {
    id: 'claude-3-5-sonnet-20241022',
    name: 'Claude 3.5 Sonnet',
    provider: 'anthropic',
    contextLength: 200000,
    inputCostPer1k: 0.003,
    outputCostPer1k: 0.015,
    capabilities: ['vision', 'tool-use'],
  },
  'glm-4': {
    id: 'glm-4',
    name: 'GLM-4',
    provider: 'zhipu',
    contextLength: 128000,
    inputCostPer1k: 0.001,
    outputCostPer1k: 0.002,
    capabilities: ['tool-use', 'code'],
  },
};

// Message types
export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface ChatCompletionOptions {
  model: string;
  messages: ChatMessage[];
  temperature?: number;
  maxTokens?: number;
  stream?: boolean;
  systemPrompt?: string;
}

// Get API client for a provider
function getClient(provider: ProviderName, apiKey?: string): OpenAI {
  const config = AI_PROVIDERS[provider];
  const key = apiKey || getApiKey(provider);
  
  return new OpenAI({
    apiKey: key,
    baseURL: config.baseUrl,
  });
}

// Get API key from environment
function getApiKey(provider: ProviderName): string {
  switch (provider) {
    case 'openai':
      return process.env.OPENAI_API_KEY || '';
    case 'anthropic':
      return process.env.ANTHROPIC_API_KEY || '';
    case 'zhipu':
      return process.env.GLM_API_KEY || '';
    case 'custom':
      return process.env.CUSTOM_AI_API_KEY || '';
    default:
      return '';
  }
}

// Determine provider from model ID
export function getProviderFromModel(modelId: string): ProviderName {
  if (modelId.startsWith('gpt-')) return 'openai';
  if (modelId.startsWith('claude-')) return 'anthropic';
  if (modelId.startsWith('glm-')) return 'zhipu';
  return 'custom';
}

// Non-streaming chat completion
export async function createChatCompletion(options: ChatCompletionOptions) {
  const provider = getProviderFromModel(options.model);
  const client = getClient(provider);
  
  const messages: ChatMessage[] = [];
  
  // Add system prompt if provided
  if (options.systemPrompt) {
    messages.push({ role: 'system', content: options.systemPrompt });
  }
  
  messages.push(...options.messages);
  
  try {
    const completion = await client.chat.completions.create({
      model: options.model,
      messages: messages as any,
      temperature: options.temperature ?? 0.7,
      max_tokens: options.maxTokens ?? 4096,
    });
    
    return {
      success: true,
      content: completion.choices[0]?.message?.content || '',
      usage: {
        promptTokens: completion.usage?.prompt_tokens || 0,
        completionTokens: completion.usage?.completion_tokens || 0,
        totalTokens: completion.usage?.total_tokens || 0,
      },
    };
  } catch (error: any) {
    console.error('Chat completion error:', error);
    return {
      success: false,
      error: error.message || 'Failed to generate response',
    };
  }
}

// Streaming chat completion
export async function* createChatCompletionStream(options: ChatCompletionOptions) {
  const provider = getProviderFromModel(options.model);
  const client = getClient(provider);
  
  const messages: ChatMessage[] = [];
  
  if (options.systemPrompt) {
    messages.push({ role: 'system', content: options.systemPrompt });
  }
  
  messages.push(...options.messages);
  
  try {
    const stream = await client.chat.completions.create({
      model: options.model,
      messages: messages as any,
      temperature: options.temperature ?? 0.7,
      max_tokens: options.maxTokens ?? 4096,
      stream: true,
    });
    
    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content || '';
      if (content) {
        yield { type: 'content', content };
      }
    }
    
    yield { type: 'done' };
  } catch (error: any) {
    console.error('Streaming error:', error);
    yield { type: 'error', error: error.message || 'Stream failed' };
  }
}

// Estimate token count (rough approximation)
export function estimateTokens(text: string): number {
  // Rough estimation: ~4 characters per token for English
  return Math.ceil(text.length / 4);
}

// Calculate cost for a completion
export function calculateCost(
  modelId: string, 
  inputTokens: number, 
  outputTokens: number
): number {
  const model = MODEL_INFO[modelId];
  if (!model) return 0;
  
  const inputCost = (inputTokens / 1000) * model.inputCostPer1k;
  const outputCost = (outputTokens / 1000) * model.outputCostPer1k;
  
  return inputCost + outputCost;
}