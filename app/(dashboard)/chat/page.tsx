"use client";
import { useState, useRef, useEffect } from "react";
import { 
  Send, 
  Loader2, 
  Copy, 
  Check, 
  RefreshCw, 
  ThumbsUp, 
  ThumbsDown,
  Sparkles,
  ChevronDown,
  Paperclip,
  Mic,
  Settings,
  Image as ImageIcon
} from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  model?: string;
}

interface Model {
  id: string;
  name: string;
  provider: string;
  description: string;
}

const MODELS: Model[] = [
  { id: "gpt-4", name: "GPT-4", provider: "OpenAI", description: "Most capable model" },
  { id: "gpt-3.5-turbo", name: "GPT-3.5", provider: "OpenAI", description: "Fast and efficient" },
  { id: "claude-3-opus", name: "Claude 3 Opus", provider: "Anthropic", description: "Advanced reasoning" },
  { id: "claude-3-sonnet", name: "Claude 3 Sonnet", provider: "Anthropic", description: "Balanced performance" },
  { id: "glm-4.7", name: "GLM-4.7", provider: "Zhipu", description: "Chinese-optimized" },
];

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedModel, setSelectedModel] = useState<Model>(MODELS[0]);
  const [showModelSelector, setShowModelSelector] = useState(false);
  const [streamingContent, setStreamingContent] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, streamingContent]);

  // Auto resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [input]);

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);
    setStreamingContent("");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMessage].map((m) => ({
            role: m.role,
            content: m.content,
          })),
          model: selectedModel.id,
        }),
      });

      if (!response.ok) throw new Error("Failed to send message");

      // Handle SSE streaming
      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let accumulatedContent = "";

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value);
          const lines = chunk.split("\n");

          for (const line of lines) {
            if (line.startsWith("data: ")) {
              const data = line.slice(6);
              if (data === "[DONE]") continue;
              
              try {
                const parsed = JSON.parse(data);
                const content = parsed.choices?.[0]?.delta?.content || "";
                accumulatedContent += content;
                setStreamingContent(accumulatedContent);
              } catch {
                // Non-JSON data, might be plain text
                accumulatedContent += data;
                setStreamingContent(accumulatedContent);
              }
            }
          }
        }
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: accumulatedContent || "I apologize, but I couldn't generate a response.",
        timestamp: new Date(),
        model: selectedModel.name,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Chat error:", error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Sorry, there was an error processing your request. Please try again.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      setStreamingContent("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const copyToClipboard = async (text: string, id: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const regenerate = () => {
    if (messages.length < 2) return;
    const lastUserMessage = [...messages].reverse().find((m) => m.role === "user");
    if (lastUserMessage) {
      setMessages((prev) => prev.slice(0, -1));
      setInput(lastUserMessage.content);
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#0a0a0a]">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
        <div className="relative">
          <button
            onClick={() => setShowModelSelector(!showModelSelector)}
            className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-colors"
          >
            <Sparkles size={16} className="text-blue-400" />
            <span className="text-white font-medium">{selectedModel.name}</span>
            <ChevronDown size={16} className="text-white/60" />
          </button>

          {/* Model Dropdown */}
          {showModelSelector && (
            <div className="absolute top-full left-0 mt-2 w-72 bg-[#111] border border-white/10 rounded-xl shadow-2xl z-50 overflow-hidden">
              {MODELS.map((model) => (
                <button
                  key={model.id}
                  onClick={() => {
                    setSelectedModel(model);
                    setShowModelSelector(false);
                  }}
                  className={`w-full flex items-start gap-3 px-4 py-3 hover:bg-white/5 transition-colors text-left ${
                    selectedModel.id === model.id ? "bg-white/5" : ""
                  }`}
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Sparkles size={14} className="text-white" />
                  </div>
                  <div>
                    <p className="text-white font-medium">{model.name}</p>
                    <p className="text-xs text-white/40">{model.provider} · {model.description}</p>
                  </div>
                  {selectedModel.id === model.id && (
                    <Check size={16} className="text-blue-400 ml-auto" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        <button className="p-2 rounded-lg hover:bg-white/5 text-white/60 hover:text-white transition-colors">
          <Settings size={20} />
        </button>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto scrollbar-hide">
        {messages.length === 0 ? (
          /* Empty State */
          <div className="flex flex-col items-center justify-center h-full px-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-2xl flex items-center justify-center mb-6">
              <Sparkles size={32} className="text-blue-400" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">How can I help you today?</h2>
            <p className="text-white/60 text-center max-w-md mb-8">
              Ask me anything. I can help with writing, analysis, coding, math, and much more.
            </p>
            
            {/* Suggestion Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl w-full">
              {[
                "Explain quantum computing in simple terms",
                "Write a Python function to sort a list",
                "What are the best practices for REST APIs?",
                "Help me plan a marketing strategy",
              ].map((suggestion, idx) => (
                <button
                  key={idx}
                  onClick={() => setInput(suggestion)}
                  className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-left text-white/70 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* Messages */
          <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-4 ${message.role === "user" ? "justify-end" : ""}`}
              >
                {message.role === "assistant" && (
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Sparkles size={14} className="text-white" />
                  </div>
                )}

                <div
                  className={`max-w-[80%] ${
                    message.role === "user"
                      ? "bg-blue-600 text-white rounded-2xl rounded-br-sm px-4 py-3"
                      : "bg-transparent"
                  }`}
                >
                  <div className={`${message.role === "assistant" ? "markdown-content text-white/90" : ""}`}>
                    {message.content}
                  </div>

                  {/* Assistant Actions */}
                  {message.role === "assistant" && (
                    <div className="flex items-center gap-2 mt-3 pt-3 border-t border-white/5">
                      <button
                        onClick={() => copyToClipboard(message.content, message.id)}
                        className="p-1.5 rounded-lg hover:bg-white/10 text-white/40 hover:text-white transition-colors"
                        title="Copy"
                      >
                        {copiedId === message.id ? <Check size={14} /> : <Copy size={14} />}
                      </button>
                      <button
                        onClick={regenerate}
                        className="p-1.5 rounded-lg hover:bg-white/10 text-white/40 hover:text-white transition-colors"
                        title="Regenerate"
                      >
                        <RefreshCw size={14} />
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-white/10 text-white/40 hover:text-white transition-colors" title="Good response">
                        <ThumbsUp size={14} />
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-white/10 text-white/40 hover:text-white transition-colors" title="Bad response">
                        <ThumbsDown size={14} />
                      </button>
                      {message.model && (
                        <span className="ml-auto text-xs text-white/30">{message.model}</span>
                      )}
                    </div>
                  )}
                </div>

                {message.role === "user" && (
                  <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-xs text-white font-bold">JD</span>
                  </div>
                )}
              </div>
            ))}

            {/* Streaming Message */}
            {streamingContent && (
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Sparkles size={14} className="text-white" />
                </div>
                <div className="markdown-content text-white/90 streaming-cursor">
                  {streamingContent}
                </div>
              </div>
            )}

            {/* Loading Indicator */}
            {isLoading && !streamingContent && (
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Sparkles size={14} className="text-white" />
                </div>
                <div className="flex items-center gap-2 text-white/60">
                  <Loader2 size={16} className="animate-spin" />
                  <span>Thinking...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="border-t border-white/10 p-4">
        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
          <div className="relative bg-[#111] border border-white/10 rounded-2xl focus-within:border-white/20 transition-colors">
            {/* Toolbar */}
            <div className="flex items-center gap-1 px-3 pt-2">
              <button
                type="button"
                className="p-2 rounded-lg hover:bg-white/5 text-white/40 hover:text-white transition-colors"
                title="Attach file"
              >
                <Paperclip size={18} />
              </button>
              <button
                type="button"
                className="p-2 rounded-lg hover:bg-white/5 text-white/40 hover:text-white transition-colors"
                title="Add image"
              >
                <ImageIcon size={18} />
              </button>
              <button
                type="button"
                className="p-2 rounded-lg hover:bg-white/5 text-white/40 hover:text-white transition-colors"
                title="Voice input"
              >
                <Mic size={18} />
              </button>
            </div>

            {/* Textarea */}
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Message Open WebUI..."
              rows={1}
              className="w-full px-4 py-3 bg-transparent text-white placeholder-white/40 resize-none focus:outline-none min-h-[52px] max-h-[200px]"
            />

            {/* Send Button */}
            <div className="flex items-center justify-end px-3 pb-3">
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className={`p-2 rounded-lg transition-all ${
                  input.trim() && !isLoading
                    ? "bg-blue-600 text-white hover:bg-blue-500"
                    : "bg-white/5 text-white/20"
                }`}
              >
                {isLoading ? (
                  <Loader2 size={20} className="animate-spin" />
                ) : (
                  <Send size={20} />
                )}
              </button>
            </div>
          </div>

          <p className="text-center text-xs text-white/30 mt-3">
            Open WebUI can make mistakes. Consider checking important information.
          </p>
        </form>
      </div>
    </div>
  );
}