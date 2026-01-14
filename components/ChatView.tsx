"use client";
import { useState, useEffect, useRef } from "react";
import { ChevronDown, ArrowUpRight, CheckCircle, Monitor, X, Smartphone, Monitor as MonitorIcon } from "lucide-react";
import { Mode } from "./ModeSelector";
import { ChatInput } from "./ChatInput";
import { UpgradeBanner } from "./UpgradeBanner";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  mode?: Mode;
}

interface ChatViewProps {
  initialMessage: string;
  initialMode: Mode;
  onBack: () => void;
}

export function ChatView({ initialMessage, initialMode, onBack }: ChatViewProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [showUpgradeBanner, setShowUpgradeBanner] = useState(true);
  const [inputMessage, setInputMessage] = useState("");
  
  // Initialize with the first message and AI response
  useEffect(() => {
    if (initialMessage) {
      const userMsg: Message = {
        id: "1",
        role: "user",
        content: initialMessage,
        mode: initialMode,
      };
      
      const assistantMsg: Message = {
        id: "2",
        role: "assistant",
        content: `Parfait ! L'outil de présentation est maintenant activé. Commençons par la Phase 1 : Confirmation du sujet.

Avant de créer votre présentation de lancement de produit, j'ai besoin de quelques informations pour la personnaliser au maximum :

🎯 Présentation de Lancement de Produit

Pour créer une présentation impactante, j'ai besoin de précisions :

1. Quel est le produit/service que vous lancez ? (nom, domaine, type)
2. Qui est votre audience cible ? (investisseurs, clients, partenaires, équipe interne, etc.)
3. Quels sont vos objectifs principaux ? (générer de l'intérêt, conclure des ventes, attirer des investisseurs, etc.)
4. Avez-vous des spécifications particulières ? (nombre de slides, durée, style, éléments spécifiques à inclure)

Donnez-moi autant de détails que possible pour que je crée une présentation vraiment adaptée à votre produit ! 🚀

🕒 Kortix continuera à travailler de manière autonome après ta réponse.`
      };
      
      setMessages([userMsg, assistantMsg]);
    }
  }, []);

  const handleSendMessage = (text: string) => {
    const newMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text,
    };
    setMessages(prev => [...prev, newMsg]);
    setInputMessage("");
  };

  const suggestions = [
    "Je vais vous donner les détails",
    "Créez une présentation générique de lancement",
    "J'ai un produit tech spécifique",
    "C'est pour un produit SaaS"
  ];

  return (
    <div className="flex h-screen w-full bg-[#0A0A0A] overflow-hidden">
      
      {/* Left Panel: Chat History */}
      <div className="flex-1 flex flex-col min-w-[50%] border-r border-[#252525] relative">
        <div className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-hide pb-40">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.role === 'user' ? (
                <div className="bg-[#252525] text-[#E5E5E5] px-4 py-2.5 rounded-[20px] rounded-br-sm max-w-[80%] text-[15px]">
                  {msg.content}
                </div>
              ) : (
                <div className="flex gap-4 max-w-[90%]">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center shrink-0 border border-white/10">
                    <span className="text-[10px]">✨</span>
                  </div>
                  <div className="space-y-4 text-[#E5E5E5] text-[15px] leading-relaxed whitespace-pre-wrap">
                    {msg.content}
                    
                    {/* Suggestions Grid */}
                    <div className="grid grid-cols-1 gap-2 pt-2">
                      <p className="text-xs text-[#666666] mb-1">Exemples de réponses</p>
                      {suggestions.map((suggestion, idx) => (
                        <button 
                          key={idx}
                          className="flex items-center justify-between w-full p-3 rounded-xl bg-[#1A1A1A] border border-[#252525] hover:bg-[#252525] hover:border-[#404040] text-left text-sm text-[#A0A0A0] hover:text-[#E5E5E5] transition-all group"
                        >
                          {suggestion}
                          <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Input Area (Fixed Bottom Left) */}
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A] to-transparent">
          <div className="max-w-[800px] mx-auto space-y-2">
            {showUpgradeBanner && (
              <UpgradeBanner onDismiss={() => setShowUpgradeBanner(false)} />
            )}
            <ChatInput 
              onSubmit={handleSendMessage} 
              value={inputMessage}
              onChange={setInputMessage}
            />
          </div>
        </div>
      </div>

      {/* Right Panel: Preview/Workspace */}
      <div className="flex-1 bg-black flex flex-col relative">
        {/* Header */}
        <div className="h-14 border-b border-[#252525] flex items-center px-4 gap-3">
          <div className="p-1.5 rounded-lg bg-[#1A1A1A] border border-[#252525]">
            <Monitor size={16} className="text-[#A0A0A0]" />
          </div>
          <span className="text-sm font-medium text-[#E5E5E5]">Presentation Mode Activated</span>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col items-center justify-center gap-6">
          <div className="w-16 h-16 rounded-full border-2 border-[#252525] flex items-center justify-center">
            <CheckCircle size={24} className="text-[#E5E5E5]" />
          </div>
          
          <div className="text-center space-y-2">
            <h2 className="text-xl font-medium text-[#E5E5E5]">Presentation Mode Ready</h2>
            <p className="text-sm text-[#666666]">1 tool activated</p>
          </div>

          <button className="px-4 py-2 rounded-lg bg-[#1A1A1A] border border-[#252525] text-sm text-[#A0A0A0] flex items-center gap-2">
            <ChevronDown size={14} />
            Presentation Tool
          </button>
        </div>

        {/* Footer Badges */}
        <div className="absolute bottom-6 left-6">
          <div className="px-3 py-1.5 rounded-lg bg-[#1A1A1A] border border-[#252525] text-[11px] font-medium text-[#666666] tracking-wider">
            READY
          </div>
        </div>

        <div className="absolute bottom-6 right-6 flex items-center gap-2 px-4 py-2 bg-[#1A1A1A] border border-[#252525] rounded-full shadow-xl">
          <Smartphone size={16} className="text-[#E5E5E5]" />
          <MonitorIcon size={16} className="text-[#E5E5E5]" />
          <div className="flex flex-col mx-2">
            <span className="text-[11px] font-medium text-[#E5E5E5] leading-tight">Get Kortix Apps</span>
            <span className="text-[9px] text-[#666666] leading-tight">Mobile & Desktop</span>
          </div>
          <button className="p-1 rounded-full bg-[#E5E5E5] text-black">
            <X size={12} />
          </button>
        </div>
      </div>

    </div>
  );
}