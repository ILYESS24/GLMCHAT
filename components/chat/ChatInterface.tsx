"use client";
import { useState, useRef, useEffect } from "react";
import { Sidebar } from "./Sidebar";
import { MessageBubble } from "./MessageBubble";
import { ModelSelector } from "./ModelSelector";
import { ChatInput } from "./ChatInput";
import { Menu, X, Settings, Share } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  model?: string;
}

interface Conversation {
  id: string;
  title: string;
  lastMessage: string;
  timestamp: Date;
  starred?: boolean;
  messages: Message[];
}

export function ChatInterface() {
  const [conversations, setConversations] = useState<Conversation[]>([
    {
      id: "1",
      title: "How to build a startup",
      lastMessage: "Here are some tips for building...",
      timestamp: new Date(),
      messages: []
    },
    {
      id: "2",
      title: "React best practices",
      lastMessage: "When building React apps...",
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
      messages: []
    }
  ]);
  const [activeConversationId, setActiveConversationId] = useState<string | undefined>();
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedModel, setSelectedModel] = useState("gpt-4o-mini");
  const [isLoading, setIsLoading] = useState(false);
  const [showMobileSidebar, setShowMobileSidebar] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleNewChat = () => {
    setActiveConversationId(undefined);
    setMessages([]);
    setShowMobileSidebar(false);
  };

  const handleSelectConversation = (id: string) => {
    const conv = conversations.find(c => c.id === id);
    if (conv) {
      setActiveConversationId(id);
      setMessages(conv.messages);
    }
    setShowMobileSidebar(false);
  };

  const handleDeleteConversation = (id: string) => {
    setConversations(prev => prev.filter(c => c.id !== id));
    if (activeConversationId === id) {
      handleNewChat();
    }
  };

  const handleSendMessage = async (content: string, files?: File[]) => {
    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    // Simulate AI response (replace with actual API call)
    try {
      // Add streaming message placeholder
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "",
        timestamp: new Date(),
        model: selectedModel
      };
      setMessages(prev => [...prev, assistantMessage]);

      // Simulate streaming response
      const response = await simulateStreamingResponse(content);
      
      setMessages(prev => 
        prev.map(msg => 
          msg.id === assistantMessage.id 
            ? { ...msg, content: response }
            : msg
        )
      );

      // Update or create conversation
      if (!activeConversationId) {
        const newConv: Conversation = {
          id: Date.now().toString(),
          title: content.slice(0, 30) + (content.length > 30 ? "..." : ""),
          lastMessage: response.slice(0, 50),
          timestamp: new Date(),
          messages: [userMessage, { ...assistantMessage, content: response }]
        };
        setConversations(prev => [newConv, ...prev]);
        setActiveConversationId(newConv.id);
      }
    } catch (error) {
      console.error("Error sending message:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStopGeneration = () => {
    setIsLoading(false);
    // In real implementation, abort the API request
  };

  return (
    <div className="flex h-screen bg-[#0a0a0a] overflow-hidden">
      {/* Desktop Sidebar */}
      <div className="hidden md:block">
        <Sidebar
          conversations={conversations}
          activeConversationId={activeConversationId}
          onNewChat={handleNewChat}
          onSelectConversation={handleSelectConversation}
          onDeleteConversation={handleDeleteConversation}
        />
      </div>

      {/* Mobile Sidebar Overlay */}
      {showMobileSidebar && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div 
            className="absolute inset-0 bg-black/60"
            onClick={() => setShowMobileSidebar(false)}
          />
          <div className="absolute left-0 top-0 bottom-0 w-72">
            <Sidebar
              conversations={conversations}
              activeConversationId={activeConversationId}
              onNewChat={handleNewChat}
              onSelectConversation={handleSelectConversation}
              onDeleteConversation={handleDeleteConversation}
            />
          </div>
        </div>
      )}

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="flex items-center justify-between px-4 py-3 border-b border-[#1a1a1a]">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowMobileSidebar(true)}
              className="md:hidden p-2 rounded-lg hover:bg-[#1a1a1a] text-white/60"
            >
              <Menu size={20} />
            </button>
            <ModelSelector 
              selectedModel={selectedModel}
              onModelChange={setSelectedModel}
              userPlan="pro"
            />
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-lg hover:bg-[#1a1a1a] text-white/60 hover:text-white transition-colors">
              <Share size={18} />
            </button>
            <button className="p-2 rounded-lg hover:bg-[#1a1a1a] text-white/60 hover:text-white transition-colors">
              <Settings size={18} />
            </button>
          </div>
        </header>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto scrollbar-hide">
          <div className="max-w-3xl mx-auto px-4 py-6 space-y-6">
            {messages.length === 0 ? (
              <WelcomeScreen onExampleClick={handleSendMessage} />
            ) : (
              messages.map((msg) => (
                <MessageBubble
                  key={msg.id}
                  id={msg.id}
                  role={msg.role}
                  content={msg.content}
                  timestamp={msg.timestamp}
                  model={msg.model}
                  isStreaming={isLoading && msg.role === "assistant" && msg.content === ""}
                />
              ))
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-[#1a1a1a]">
          <div className="max-w-3xl mx-auto">
            <ChatInput
              onSubmit={handleSendMessage}
              isLoading={isLoading}
              onStop={handleStopGeneration}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// Welcome Screen Component
function WelcomeScreen({ onExampleClick }: { onExampleClick: (message: string) => void }) {
  const examples = [
    "Explain quantum computing in simple terms",
    "Write a Python script to analyze CSV data",
    "Help me debug this React component",
    "Create a business plan for a tech startup"
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-white/10 flex items-center justify-center mb-6">
        <span className="text-3xl">✨</span>
      </div>
      <h1 className="text-2xl font-semibold text-white mb-2">
        How can I help you today?
      </h1>
      <p className="text-white/50 mb-8 max-w-md">
        Start a conversation or try one of these examples
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-2xl">
        {examples.map((example, index) => (
          <button
            key={index}
            onClick={() => onExampleClick(example)}
            className="p-4 text-left text-sm text-white/70 bg-[#141414] border border-[#262626] rounded-xl hover:border-[#404040] hover:text-white transition-all"
          >
            {example}
          </button>
        ))}
      </div>
    </div>
  );
}

// Simulate streaming response (replace with actual API)
async function simulateStreamingResponse(prompt: string): Promise<string> {
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  const responses: Record<string, string> = {
    default: `I understand you're asking about "${prompt.slice(0, 50)}..."\n\nHere's a helpful response:\n\n1. First, let me analyze your question\n2. Based on my understanding, here are the key points\n3. I recommend considering these aspects\n\nWould you like me to elaborate on any of these points?`
  };
  
  return responses.default;
}