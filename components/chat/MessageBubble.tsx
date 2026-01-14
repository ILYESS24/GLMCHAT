"use client";
import { useState } from "react";
import { Copy, Check, ThumbsUp, ThumbsDown, RotateCcw, Sparkles, User } from "lucide-react";

interface MessageProps {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp?: Date;
  isStreaming?: boolean;
  model?: string;
}

export function MessageBubble({ id, role, content, timestamp, isStreaming, model }: MessageProps) {
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState<"up" | "down" | null>(null);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (role === "user") {
    return (
      <div className="flex justify-end group">
        <div className="flex items-end gap-3 max-w-[80%]">
          <div className="bg-[#2563eb] text-white px-4 py-3 rounded-2xl rounded-br-sm">
            <p className="text-[15px] leading-relaxed whitespace-pre-wrap">{content}</p>
          </div>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center shrink-0">
            <User size={14} className="text-white" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-start group">
      <div className="flex items-start gap-3 max-w-[85%]">
        {/* Avatar */}
        <div className="w-8 h-8 rounded-full bg-[#1a1a1a] border border-[#333] flex items-center justify-center shrink-0">
          <Sparkles size={14} className="text-white" />
        </div>

        <div className="flex-1 space-y-2">
          {/* Model Label */}
          {model && (
            <p className="text-xs text-white/40 mb-1">{model}</p>
          )}

          {/* Message Content */}
          <div className="bg-[#1a1a1a] border border-[#262626] text-white px-4 py-3 rounded-2xl rounded-bl-sm">
            <div className="text-[15px] leading-relaxed whitespace-pre-wrap">
              {content}
              {isStreaming && (
                <span className="inline-block w-2 h-4 bg-white ml-1 cursor-blink" />
              )}
            </div>
          </div>

          {/* Actions */}
          {!isStreaming && (
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button 
                onClick={handleCopy}
                className="p-1.5 rounded-lg hover:bg-[#252525] text-white/40 hover:text-white transition-colors"
                title="Copy"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
              </button>
              <button 
                onClick={() => setFeedback(feedback === "up" ? null : "up")}
                className={`p-1.5 rounded-lg hover:bg-[#252525] transition-colors ${
                  feedback === "up" ? "text-green-500" : "text-white/40 hover:text-white"
                }`}
                title="Good response"
              >
                <ThumbsUp size={14} />
              </button>
              <button 
                onClick={() => setFeedback(feedback === "down" ? null : "down")}
                className={`p-1.5 rounded-lg hover:bg-[#252525] transition-colors ${
                  feedback === "down" ? "text-red-500" : "text-white/40 hover:text-white"
                }`}
                title="Bad response"
              >
                <ThumbsDown size={14} />
              </button>
              <button 
                className="p-1.5 rounded-lg hover:bg-[#252525] text-white/40 hover:text-white transition-colors"
                title="Regenerate"
              >
                <RotateCcw size={14} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}