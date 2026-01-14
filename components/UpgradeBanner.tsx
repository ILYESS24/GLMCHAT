"use client";
import { X } from "lucide-react";

interface UpgradeBannerProps {
  onDismiss: () => void;
}

export function UpgradeBanner({ onDismiss }: UpgradeBannerProps) {
  return (
    <div className="w-full mb-4 animate-in fade-in duration-300">
      <div className="flex items-center justify-between p-2 rounded-[24px] bg-[#1A1A1A] border border-[#252525] hover:bg-[#202020] transition-colors cursor-pointer group">
        <div className="flex items-center gap-3 pl-2">
          {/* Pro Icon */}
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center border border-blue-500/20">
            <span className="text-xs font-bold text-blue-400">Pro</span>
          </div>
          
          <div className="flex flex-col">
            <h3 className="text-[14px] font-medium text-[#E5E5E5] group-hover:text-white transition-colors">
              Unlock the full Kortix experience
            </h3>
            <p className="text-[12px] text-[#A0A0A0]">
              Kortix Advanced mode, 100+ Integrations, Triggers, Custom AI Workers & more
            </p>
          </div>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onDismiss();
          }}
          className="p-2 mr-1 rounded-full hover:bg-[#333333] text-[#666666] hover:text-[#E5E5E5] transition-colors"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}