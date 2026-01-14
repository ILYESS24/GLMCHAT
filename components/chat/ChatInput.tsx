"use client";
import { useState, useRef, KeyboardEvent, useEffect } from "react";
import { Send, Paperclip, Mic, Image, StopCircle, Loader2 } from "lucide-react";

interface ChatInputProps {
  onSubmit: (message: string, files?: File[]) => void;
  isLoading?: boolean;
  onStop?: () => void;
  placeholder?: string;
  disabled?: boolean;
}

export function ChatInput({ 
  onSubmit, 
  isLoading = false, 
  onStop,
  placeholder = "Message OpenWebUI...",
  disabled = false
}: ChatInputProps) {
  const [message, setMessage] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 200) + 'px';
    }
  }, [message]);

  const handleSubmit = () => {
    if ((message.trim() || files.length > 0) && !isLoading && !disabled) {
      onSubmit(message, files.length > 0 ? files : undefined);
      setMessage("");
      setFiles([]);
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setFiles(prev => [...prev, ...newFiles]);
    }
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="w-full">
      {/* File Preview */}
      {files.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-3">
          {files.map((file, index) => (
            <div 
              key={index}
              className="flex items-center gap-2 px-3 py-1.5 bg-[#252525] rounded-lg border border-[#333]"
            >
              <span className="text-xs text-white/80 max-w-[150px] truncate">
                {file.name}
              </span>
              <button 
                onClick={() => removeFile(index)}
                className="text-white/40 hover:text-white"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Input Container */}
      <div className="relative flex items-end gap-3 p-3 bg-[#141414] border border-[#262626] rounded-2xl focus-within:border-[#404040] transition-colors">
        {/* Left Actions */}
        <div className="flex items-center gap-1 pb-1">
          <input
            ref={fileInputRef}
            type="file"
            multiple
            onChange={handleFileSelect}
            className="hidden"
            accept="image/*,.pdf,.doc,.docx,.txt,.csv,.json"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="p-2 rounded-lg text-white/40 hover:text-white hover:bg-[#252525] transition-colors"
            title="Attach files"
          >
            <Paperclip size={18} />
          </button>
          <button
            className="p-2 rounded-lg text-white/40 hover:text-white hover:bg-[#252525] transition-colors"
            title="Upload image"
          >
            <Image size={18} />
          </button>
        </div>

        {/* Textarea */}
        <textarea
          ref={textareaRef}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled || isLoading}
          rows={1}
          className="flex-1 resize-none bg-transparent text-white text-[15px] placeholder-white/40 focus:outline-none disabled:opacity-50 max-h-[200px] py-2"
        />

        {/* Right Actions */}
        <div className="flex items-center gap-1 pb-1">
          <button
            className="p-2 rounded-lg text-white/40 hover:text-white hover:bg-[#252525] transition-colors"
            title="Voice input"
          >
            <Mic size={18} />
          </button>
          
          {isLoading ? (
            <button
              onClick={onStop}
              className="p-2.5 rounded-xl bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors"
              title="Stop generating"
            >
              <StopCircle size={18} />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={(!message.trim() && files.length === 0) || disabled}
              className={`p-2.5 rounded-xl transition-all ${
                message.trim() || files.length > 0
                  ? 'bg-white text-black hover:bg-white/90'
                  : 'bg-[#252525] text-white/40 cursor-not-allowed'
              }`}
              title="Send message"
            >
              {isLoading ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <Send size={18} />
              )}
            </button>
          )}
        </div>
      </div>

      {/* Helper Text */}
      <p className="text-center text-xs text-white/30 mt-3">
        OpenWebUI can make mistakes. Consider checking important information.
      </p>
    </div>
  );
}