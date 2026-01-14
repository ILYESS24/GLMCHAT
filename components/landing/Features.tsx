"use client";
import { 
  Zap, Shield, Globe, Cpu, MessageSquare, 
  Palette, Lock, Cloud, Code, Users, 
  Sparkles, Settings
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Optimized for speed with streaming responses and intelligent caching."
  },
  {
    icon: Shield,
    title: "Privacy First",
    description: "Self-hosted solution keeps your data under your control, always."
  },
  {
    icon: Globe,
    title: "Works Offline",
    description: "Run local models without internet connection for maximum privacy."
  },
  {
    icon: Cpu,
    title: "Multi-Model Support",
    description: "Connect to OpenAI, Anthropic, Ollama, and any OpenAI-compatible API."
  },
  {
    icon: MessageSquare,
    title: "Conversation Management",
    description: "Organize chats with folders, tags, and powerful search capabilities."
  },
  {
    icon: Palette,
    title: "Customizable UI",
    description: "Dark/light themes, custom CSS, and personalized layouts."
  },
  {
    icon: Lock,
    title: "Role-Based Access",
    description: "Fine-grained permissions for teams and enterprise deployments."
  },
  {
    icon: Cloud,
    title: "Easy Deployment",
    description: "One-click Docker deployment with automatic updates."
  },
  {
    icon: Code,
    title: "API Access",
    description: "Full REST API for integrations and automation workflows."
  },
  {
    icon: Users,
    title: "Multi-User Ready",
    description: "Built for teams with shared conversations and collaboration."
  },
  {
    icon: Sparkles,
    title: "RAG Support",
    description: "Upload documents and chat with your own knowledge base."
  },
  {
    icon: Settings,
    title: "Extensible",
    description: "Plugin system for custom tools, functions, and integrations."
  }
];

export function Features() {
  return (
    <section className="py-24 px-6 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-white mb-4">
            Everything you need
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            A complete AI interface packed with features for individuals, teams, and enterprises.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group p-6 rounded-2xl bg-[#111] border border-[#222] hover:border-[#333] transition-all duration-300 hover:bg-[#141414]"
            >
              <div className="w-12 h-12 rounded-xl bg-[#1a1a1a] border border-[#333] flex items-center justify-center mb-4 group-hover:border-[#444] transition-colors">
                <feature.icon size={24} className="text-white/80" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-white/60 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}