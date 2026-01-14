"use client";
import { useState } from "react";
import { ChevronDown, Check, Zap, Sparkles, Brain, Bot, Lock } from "lucide-react";

export interface Model {
  id: string;
  name: string;
  provider: string;
  description: string;
  icon: React.ElementType;
  contextLength: number;
  speed: "fast" | "medium" | "slow";
  isPro?: boolean;
}

const models: Model[] = [
  {
    id: "gpt-4o",
    name: "GPT-4o",
    provider: "OpenAI",
    description: "Most capable model, best for complex tasks",
    icon: Sparkles,
    contextLength: 128000,
    speed: "medium",
    isPro: true
  },
  {
    id: "gpt-4o-mini",
    name: "GPT-4o Mini",
    provider: "OpenAI",
    description: "Fast and efficient for everyday tasks",
    icon: Zap,
    contextLength: 128000,
    speed: "fast"
  },
  {
    id: "claude-3-5-sonnet",
    name: "Claude 3.5 Sonnet",
    provider: "Anthropic",
    description: "Excellent for analysis and writing",
    icon: Brain,
    contextLength: 200000,
    speed: "medium",
    isPro: true
  },
  {
    id: "claude-3-haiku",
    name: "Claude 3 Haiku",
    provider: "Anthropic",
    description: "Fast responses for simple queries",
    icon: Zap,
    contextLength: 200000,
    speed: "fast"
  },
  {
    id: "glm-4",
    name: "GLM-4",
    provider: "Zhipu AI",
    description: "Powerful multilingual model",
    icon: Bot,
    contextLength: 128000,
    speed: "medium"
  }
];

interface ModelSelectorProps {
  selectedModel: string;
  onModelChange: (modelId: string) => void;
  userPlan?: "free" | "pro" | "business";
}

export function ModelSelector({ selectedModel, onModelChange, userPlan = "free" }: ModelSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  
  const currentModel = models.find(m => m.id === selectedModel) || models[0];

  const canUseModel = (model: Model) => {
    if (!model.isPro) return true;
    return userPlan === "pro" || userPlan === "business";
  };

  return (
    <div className="relative">
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 bg-[#1a1a1a] border border-[#252525] rounded-xl hover:border-[#333] transition-colors"
      >
        <currentModel.icon size={16} className="text-white/80" />
        <span className="text-sm font-medium text-white">{currentModel.name}</span>
        <ChevronDown size={14} className={`text-white/40 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Dropdown */}
      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute top-full left-0 mt-2 w-80 bg-[#141414] border border-[#252525] rounded-xl shadow-2xl z-50 overflow-hidden">
            <div className="p-2">
              <p className="px-3 py-2 text-xs font-medium text-white/40 uppercase tracking-wider">
                Select Model
              </p>
              
              {models.map((model) => {
                const isLocked = !canUseModel(model);
                const isSelected = model.id === selectedModel;

                return (
                  <button
                    key={model.id}
                    onClick={() => {
                      if (!isLocked) {
                        onModelChange(model.id);
                        setIsOpen(false);
                      }
                    }}
                    disabled={isLocked}
                    className={`w-full flex items-start gap-3 p-3 rounded-lg transition-colors text-left ${
                      isLocked 
                        ? 'opacity-50 cursor-not-allowed' 
                        : isSelected 
                          ? 'bg-[#252525]' 
                          : 'hover:bg-[#1a1a1a]'
                    }`}
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#252525] flex items-center justify-center shrink-0">
                      <model.icon size={16} className="text-white/80" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-white">{model.name}</span>
                        {model.isPro && (
                          <span className="px-1.5 py-0.5 text-[10px] font-medium bg-gradient-to-r from-purple-500/20 to-blue-500/20 text-purple-400 rounded">
                            PRO
                          </span>
                        )}
                        {isLocked && <Lock size={12} className="text-white/40" />}
                      </div>
                      <p className="text-xs text-white/50 truncate">{model.description}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] text-white/30">{model.provider}</span>
                        <span className="text-[10px] text-white/30">•</span>
                        <span className="text-[10px] text-white/30">{(model.contextLength / 1000).toFixed(0)}K context</span>
                        <span className="text-[10px] text-white/30">•</span>
                        <span className={`text-[10px] ${
                          model.speed === 'fast' ? 'text-green-400' : 
                          model.speed === 'medium' ? 'text-yellow-400' : 'text-red-400'
                        }`}>
                          {model.speed}
                        </span>
                      </div>
                    </div>
                    {isSelected && <Check size={16} className="text-white shrink-0 mt-1" />}
                  </button>
                );
              })}
            </div>

            {userPlan === "free" && (
              <div className="p-3 border-t border-[#252525] bg-[#0f0f0f]">
                <p className="text-xs text-white/50 text-center">
                  <a href="/pricing" className="text-purple-400 hover:underline">Upgrade to Pro</a> to unlock all models
                </p>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}