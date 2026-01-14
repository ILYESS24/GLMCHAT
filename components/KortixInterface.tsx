"use client";
import { useState } from "react";
import { ChatInput } from "./ChatInput";
import { ModeSelector, Mode } from "./ModeSelector";
import { ChatView } from "./ChatView";
import { UpgradeBanner } from "./UpgradeBanner";

type View = "home" | "chat";

export function KortixInterface() {
  const [selectedMode, setSelectedMode] = useState<Mode>("slides");
  const [inputMessage, setInputMessage] = useState("");
  const [currentView, setCurrentView] = useState<View>("home");
  const [chatInitialMessage, setChatInitialMessage] = useState("");
  const [showUpgradeBanner, setShowUpgradeBanner] = useState(true);

  const handleSubmit = (message: string) => {
    if (message.trim()) {
      setChatInitialMessage(message);
      setCurrentView("chat");
    }
  };

  const handleBackToHome = () => {
    setCurrentView("home");
    setInputMessage("");
    setChatInitialMessage("");
  };

  if (currentView === "chat") {
    return (
      <div className="min-h-screen bg-[#0A0A0A] text-[#E5E5E5] font-sans">
        <ChatView
          initialMessage={chatInitialMessage}
          initialMode={selectedMode}
          onBack={handleBackToHome}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col items-center justify-center p-4 font-sans text-[#E5E5E5]">
      <div className="w-full max-w-[800px] flex flex-col items-center gap-8">
        
        {/* Hero Title */}
        <h1 className="text-[42px] font-normal tracking-tight text-[#E5E5E5] mb-4">
          Quel défi relève-t-on ?
        </h1>

        {/* Input Container */}
        <div className="w-full flex flex-col gap-2">
          {showUpgradeBanner && (
            <UpgradeBanner onDismiss={() => setShowUpgradeBanner(false)} />
          )}
          
          <ChatInput
            onSubmit={handleSubmit}
            value={inputMessage}
            onChange={setInputMessage}
          />
        </div>

        {/* Mode Selector */}
        <ModeSelector
          selectedMode={selectedMode}
          onModeChange={setSelectedMode}
        />

      </div>
    </div>
  );
}