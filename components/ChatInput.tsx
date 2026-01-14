"use client";
import { useState, useRef, KeyboardEvent } from "react";
import { Mic, Paperclip, CornerDownLeft, Lock, ChevronDown } from "lucide-react";

interface ChatInputProps {
  onSubmit: (message: string) => void;
  value?: string;
  onChange?: (message: string) => void;
}

export function ChatInput({ onSubmit, value, onChange }: ChatInputProps) {
  const [internalMessage, setInternalMessage] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const message = value !== undefined ? value : internalMessage;
  const setMessage = (newMessage: string) => {
    if (onChange) {
      onChange(newMessage);
    } else {
      setInternalMessage(newMessage);
    }
  };

  const handleSubmit = () => {
    if (message.trim()) {
      onSubmit(message);
      setMessage("");
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="w-full bg-[#1A1A1A] border border-[#252525] rounded-[32px] p-2 transition-all duration-200 focus-within:border-[#404040]">
      <div className="relative flex flex-col w-full">
        <textarea
          ref={textareaRef}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Décris ce dont tu as besoin d'aide..."
          className="w-full min-h-[50px] max-h-[200px] px-4 pt-3 pb-2 bg-transparent text-[#E5E5E5] text-[15px] placeholder-[#666666] resize-none focus:outline-none scrollbar-hide"
          rows={1}
          style={{ height: '50px' }}
        />
        
        <div className="flex items-center justify-between px-2 pb-1">
          <div className="flex items-center gap-2">
            {/* Paperclip */}
            <button 
              className="p-2 rounded-full text-[#A0A0A0] hover:text-[#E5E5E5] hover:bg-[#252525] transition-colors"
              onClick={() => fileInputRef.current?.click()}
            >
              <Paperclip size={20} />
            </button>
            
            {/* Integrations (Slack/Trello lookalikes) */}
            <div className="flex items-center -space-x-2 relative">
              <div className="w-8 h-8 rounded-full bg-[#252525] border-2 border-[#1A1A1A] flex items-center justify-center z-10">
                <img src="https://cdn.worldvectorlogo.com/logos/slack-new-logo.svg" alt="Slack" className="w-4 h-4" />
              </div>
              <div className="w-8 h-8 rounded-full bg-[#252525] border-2 border-[#1A1A1A] flex items-center justify-center z-0 relative">
                <div className="absolute -top-1 -right-1 bg-[#252525] rounded-full p-[1px]">
                  <Lock size={8} className="text-[#A0A0A0]" />
                </div>
                <div className="w-3 h-3 rounded-sm bg-blue-500/20" />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Kortix Menu */}
            <button className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#252525] hover:bg-[#333333] text-[#E5E5E5] text-sm font-medium transition-colors border border-transparent hover:border-[#404040]">
              <span>⌘ Kortix</span>
              <ChevronDown size={14} className="text-[#A0A0A0]" />
            </button>

            {/* Mic */}
            <button className="p-2 rounded-full text-[#A0A0A0] hover:text-[#E5E5E5] hover:bg-[#252525] transition-colors">
              <Mic size={20} />
            </button>

            {/* Send Button */}
            <button
              onClick={handleSubmit}
              disabled={!message.trim()}
              className={`p-2 rounded-xl transition-all duration-200 ${
                message.trim() 
                  ? "bg-[#E5E5E5] text-[#0A0A0A] hover:bg-white" 
                  : "bg-[#252525] text-[#666666]"
              }`}
            >
              <CornerDownLeft size={20} />
            </button>
          </div>
        </div>
      </div>
      <input type="file" ref={fileInputRef} className="hidden" multiple />
    </div>
  );
}