import {
  Presentation,
  BarChart3,
  FileText,
  Layers,
  Video,
  Search,
  Image,
} from "lucide-react";

export type Mode =
  | "slides"
  | "data"
  | "docs"
  | "canvas"
  | "video"
  | "research"
  | "image";

interface ModeSelectorProps {
  selectedMode: Mode;
  onModeChange: (mode: Mode) => void;
}

const modes: { id: Mode; icon: React.ElementType; label: string }[] = [
  { id: "slides", icon: Presentation, label: "Slides" },
  { id: "data", icon: BarChart3, label: "Data" },
  { id: "docs", icon: FileText, label: "Docs" },
  { id: "canvas", icon: Layers, label: "Canvas" },
  { id: "video", icon: Video, label: "Video" },
  { id: "research", icon: Search, label: "Research" },
  { id: "image", icon: Image, label: "Image" },
];

export function ModeSelector({ selectedMode, onModeChange }: ModeSelectorProps) {
  return (
    <div className="w-full flex items-center justify-center gap-2 mt-8">
      {modes.map((mode) => (
        <button
          key={mode.id}
          onClick={() => onModeChange(mode.id)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-[14px] font-medium transition-all duration-200 border ${
            selectedMode === mode.id
              ? "bg-[#252525] border-[#333333] text-[#E5E5E5]"
              : "bg-transparent border-transparent text-[#A0A0A0] hover:bg-[#1A1A1A] hover:text-[#E5E5E5]"
          }`}
        >
          <mode.icon size={18} />
          <span>{mode.label}</span>
        </button>
      ))}
    </div>
  );
}