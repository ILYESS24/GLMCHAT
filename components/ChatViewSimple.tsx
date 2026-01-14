"use client";
import { useState, useRef, useEffect } from "react";
import { ArrowUp, CheckCircle, Presentation, FileText, BarChart3, Layers, Video, Search, Image, X, Sparkles, ChevronDown, Zap, Library } from "lucide-react";
import { Mode } from "./ModeSelector";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  mode?: Mode;
  isTyping?: boolean;
  showReasoning?: boolean;
  reasoning?: string;
}

interface ChatViewProps {
  initialMessage: string;
  initialMode: Mode;
  onBack: () => void;
}

const modeIcons: Record<Mode, React.ElementType> = {
  slides: Presentation,
  data: BarChart3,
  docs: FileText,
  canvas: Layers,
  video: Video,
  research: Search,
  image: Image,
};

const modeLabels: Record<Mode, string> = {
  slides: "slides",
  data: "data",
  docs: "docs",
  canvas: "canvas",
  video: "video",
  research: "research",
  image: "image",
};

export function ChatView({ initialMessage, initialMode, onBack }: ChatViewProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [selectedMode, setSelectedMode] = useState<Mode>(initialMode);
  const [isGenerating, setIsGenerating] = useState(false);
  const [previewTab, setPreviewTab] = useState<"action" | "files">("action");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (initialMessage) {
      const userMsg: Message = {
        id: Date.now().toString(),
        role: "user",
        content: initialMessage,
        mode: initialMode,
      };
      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Hey there! Looks like something got typed accidentally.\n\nIs there something I can help you with today? I can assist with:\n\n• Research & Analysis - Company, market, and topic research\n• Content Creation - Presentations, documents, spreadsheets\n• Web Development - Creating pages and dashboards\n• Design - Social media graphics, presentations, marketing materials\n• Data & Automation - Scraping, data processing, workflows\n\nJust let me know what you'd like to work on! 🚀",
        showReasoning: true,
        reasoning: "Hey there! Looks like something got typed accidentally.\n\nIs there something I can help you with today? I can assist with:\n\n• Research & Analysis - Company, market, and topic research\n• Content Creation - Presentations, documents, spreadsheets\n• Web Development - Creating pages and dashboards\n• Design - Social media graphics, presentations, marketing materials\n• Data & Automation - Scraping, data processing, workflows\n\nJust let me know what you'd like to work on! 🚀"
      };
      setMessages([userMsg, assistantMsg]);
    }
  }, []);

  const handleModeChange = (newMode: Mode) => {
    setSelectedMode(newMode);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex">
      <div className="flex-1 flex flex-col relative">
        <header className="flex-shrink-0 grid grid-cols-3 items-center h-14 px-3.5 pt-1 border-b border-[#252525]">
          <div className="flex items-center justify-start">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-[#A0A0A0] hover:text-[#E5E5E5] hover:bg-background hover:shadow-sm transition-colors duration-150 p-1 rounded-full bg-muted"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="flex items-center justify-center cursor-pointer select-none hover:opacity-80 transition-opacity">
            <img alt="GLM Computer" width="140" height="16" decoding="async" className="hidden dark:block" src="/kortix-computer-white.svg" />
            <img alt="GLM Computer" width="140" height="16" decoding="async" className="block dark:hidden" src="/kortix-computer-black.svg" />
          </div>
          <div className="flex items-center justify-end gap-2">
            <div className="relative flex items-center bg-muted rounded-2xl p-1">
              <div className={`absolute top-1 bg-white dark:bg-zinc-700 rounded-xl shadow-sm h-8 transition-all duration-200 ${
                previewTab === 'action' ? 'left-1 w-[calc(50%-4px)]' : 'right-1 left-[calc(50%+4px)] w-[calc(50%-4px)]'
              }`} />
              <button
                onClick={() => setPreviewTab('action')}
                className={`relative z-10 flex items-center justify-center rounded-xl font-medium transition-colors duration-150 flex-1 px-4 py-2 text-xs gap-2 ${
                  previewTab === 'action'
                    ? 'text-zinc-900 dark:text-white'
                    : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-300'
                }`}
              >
                <Zap className="h-3.5 w-3.5 fill-current" />
                <span>Action</span>
              </button>
              <button
                onClick={() => setPreviewTab('files')}
                className={`relative z-10 flex items-center justify-center rounded-xl font-medium transition-colors duration-150 flex-1 px-4 py-2 text-xs gap-2 ${
                  previewTab === 'files'
                    ? 'text-zinc-900 dark:text-white'
                    : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-300'
                }`}
              >
                <Library className="h-3.5 w-3.5" />
                <span>Files</span>
              </button>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto scrollbar-hide px-4 py-2 pb-0 bg-[#0A0A0A] min-h-0 flex flex-col-reverse justify-end min-h-full">
          <div className="mx-auto max-w-3xl min-w-0 w-full pl-6 pr-6">
            <div className="space-y-6 min-w-0">
              {messages.map((message) => (
                <div key={message.id} style={{ contentVisibility: 'auto', containIntrinsicSize: '100px' }}>
                  {message.role === "user" ? (
                    <div className="flex justify-end">
                      <div className="flex max-w-[90%] rounded-3xl rounded-br-lg bg-[#252525] border border-[#333333] px-4 py-3 break-words overflow-hidden">
                        <div className="space-y-2 min-w-0 flex-1">
                          <div className="kortix-markdown" data-streaming="false">
                            <div className="space-y-4 whitespace-normal">
                              <p className="text-sm text-[#E5E5E5] leading-relaxed my-4 first:mt-0 last:mb-0">{message.content}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center">
                          <img alt="GLM" className="dark:invert-0 invert flex-shrink-0" src="/kortix-logomark-white.svg" style={{ height: '12px', width: 'auto' }} />
                        </div>
                        <div className="flex w-full break-words">
                          <div className="space-y-1.5 min-w-0 flex-1">
                            {message.showReasoning && (
                              <div className="mb-2">
                                <div className="w-full">
                                  <button className="flex items-center gap-2 text-sm text-[#A0A0A0] hover:text-[#E5E5E5] transition-all duration-200 w-full text-left py-1.5 group">
                                    <ChevronDown className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180" />
                                    <span className="font-medium">Show Reasoning</span>
                                  </button>
                                </div>
                              </div>
                            )}
                            <div className="">
                              <div className="break-words overflow-hidden">
                                <div className="my-1.5">
                                  <div className="kortix-markdown" data-streaming="false">
                                    <div className="space-y-4 whitespace-normal">
                                      <p className="text-sm text-[#E5E5E5] leading-relaxed my-4 first:mt-0 last:mb-0">{message.content}</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
              <div className="!h-4" />
            </div>
          </div>
        </div>

        <div className="flex-shrink-0 relative bg-[#0A0A0A] px-4 pt-2 pb-4">
          <div className="mx-auto max-w-3xl">
            <div className="mx-auto w-full max-w-4xl relative">
              <div className="relative">
                <div className="bg-[#1A1A1A] border border-[#252525] rounded-3xl p-2 w-full transition-all duration-200 cursor-pointer hover:shadow-md" tabIndex={0}>
                  <div className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center relative ml-2">
                      <div className="absolute" style={{ opacity: 1, transform: 'translateY(-0.134665px)' }}>
                        <div className="flex items-center">
                          <img alt="Pro" className="object-contain" src="/plan-icons/pro.svg" style={{ height: '14px', width: 'auto' }} />
                        </div>
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <h4 className="text-sm font-medium text-[#E5E5E5] truncate">Unlock the full GLM experience</h4>
                      </div>
                      <span className="text-xs text-[#A0A0A0] truncate block">GLM Advanced mode, 100+ Integrations, Triggers, Custom AI Workers &amp; more</span>
                    </div>
                    <button className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-2xl text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive hover:text-accent-foreground dark:hover:bg-accent/50 size-9 h-8 w-8 flex-shrink-0 hover:bg-muted/50">
                      <X className="h-4 w-4 text-[#A0A0A0] hover:text-[#E5E5E5] transition-colors" />
                    </button>
                  </div>
                </div>
              </div>
              <div data-slot="card" className="flex flex-col gap-4 border text-card-foreground shadow-none w-full max-w-4xl mx-auto bg-transparent border-none overflow-visible py-0 pb-3 mt-3 rounded-3xl relative z-10">
                <div className="w-full text-sm flex flex-col justify-between items-start rounded-lg">
                  <div data-slot="card-content" className="w-full p-1.5 pb-2 bg-[#1A1A1A] border rounded-[24px]">
                    <div className="relative flex flex-col w-full h-full gap-2 justify-between">
                      <div className="flex flex-col gap-1 px-2">
                        <textarea
                          data-slot="textarea"
                          className="border-input placeholder:text-[#A0A0A0] focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive flex field-sizing-content border py-2 text-base transition-[color,box-shadow] outline-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm w-full bg-transparent dark:bg-transparent border-none shadow-none focus-visible:ring-0 px-0.5 pb-6 pt-4 min-h-[100px] sm:min-h-[72px] max-h-[200px] overflow-y-auto resize-none rounded-[24px] !text-[16px] sm:!text-[15px]"
                          placeholder="Décris ce dont tu as besoin d'aide..."
                          rows={1}
                          style={{ height: '72px', maxHeight: '200px', overflowY: 'hidden' }}
                        />
                      </div>
                      <div className="flex items-center justify-between mt-0 mb-1 px-2 gap-1.5">
                        <div className="flex items-center gap-1.5 min-w-0 flex-shrink overflow-visible">
                          <span className="inline-block" data-state="closed">
                            <button
                              data-slot="button"
                              className="whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-[#1A1A1A] dark:hover:bg-[#1A1A1A]/50 gap-1.5 has-[&>svg]:px-2.5 h-10 w-10 p-0 bg-transparent border-[1.5px] border-[#252525] rounded-2xl text-[#A0A0A0] hover:text-[#E5E5E5] hover:bg-accent/50 flex items-center justify-center cursor-pointer"
                              type="button"
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-paperclip h-4 w-4">
                                <path d="M13.234 20.252 21 12.3"></path>
                                <path d="M12 6v14"></path>
                                <path d="M8 8v12"></path>
                                <path d="M4 4v16"></path>
                              </svg>
                            </button>
                          </span>
                          <div className="relative" data-state="closed">
                            <button
                              data-slot="button"
                              className="whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-[#1A1A1A] dark:hover:bg-[#1A1A1A]/50 gap-1.5 has-[&>svg]:px-2.5 h-10 w-10 p-0 bg-transparent border-[1.5px] border-[#252525] rounded-2xl text-[#A0A0A0] hover:text-[#E5E5E5] hover:bg-accent/50 flex items-center justify-center cursor-pointer"
                            >
                              <div className="relative h-3 w-3 overflow-hidden">
                                <img alt="asana" className="absolute inset-0 h-3 w-3 object-contain transition-opacity duration-500 ease-in-out opacity-0" src="https://logos.composio.dev/api/asana" style={{ willChange: 'opacity', backfaceVisibility: 'hidden', transform: 'translateZ(0px)' }} />
                                <img alt="trello" className="absolute inset-0 h-3 w-3 object-contain transition-opacity duration-500 ease-in-out opacity-100" src="https://logos.composio.dev/api/trello" style={{ willChange: 'opacity', backfaceVisibility: 'hidden', transform: 'translateZ(0px)' }} />
                              </div>
                            </button>
                            <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#252525] rounded-full flex items-center justify-center z-10 pointer-events-none">
                              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-lock h-2.5 w-2.5 text-[#E5E5E5]">
                                <rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect>
                                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                              </svg>
                            </div>
                          </div>
                          <div className="hidden sm:block"></div>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <button data-slot="tooltip-trigger" className="cursor-pointer justify-center whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:hover:bg-accent/50 has-[&>svg]:px-2.5 h-10 px-2 bg-transparent border-[1.5px] border-[#252525] rounded-2xl text-[#A0A0A0] hover:text-[#E5E5E5] hover:bg-accent/50 flex items-center gap-1.5" aria-label="Config menu" type="button">
                            <div className="flex items-center gap-2 min-w-0 max-w-[180px]">
                              <img alt="GLM" className="invert dark:invert-0 flex-shrink-0" src="/logomark-white.svg" style={{ height: '14px', width: 'auto' }} />
                              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-chevron-down opacity-60 flex-shrink-0">
                                <path d="m6 9 6 6 6-6"></path>
                              </svg>
                            </div>
                          </button>
                          <button data-slot="tooltip-trigger" className="cursor-pointer justify-center whitespace-nowrap text-sm font-medium disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:hover:bg-accent/50 has-[&>svg]:px-2.5 h-10 px-2 py-2 bg-transparent border-[1.5px] border-[#252525] rounded-2xl text-[#A0A0A0] hover:text-[#E5E5E5] hover:bg-accent/50 flex items-center gap-2 transition-colors" type="button">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-mic h-5 w-5">
                              <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"></path>
                              <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
                              <line x1="12" x2="12" y1="19" y2="22"></line>
                            </svg>
                          </button>
                          <div className="relative">
                            <button data-slot="tooltip-trigger" className="inline-flex cursor-pointer items-center justify-center whitespace-nowrap text-sm font-medium disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive bg-[#252525] text-[#E5E5E5] hover:bg-[#333333] gap-1.5 px-3 has-[&>svg]:px-2.5 flex-shrink-0 self-end border-[1.5px] border-[#252525] rounded-2xl relative z-10 transition-all duration-200 w-10 h-10" type="submit">
                              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-corner-down-left h-5 w-5">
                                <polyline points="9 10 4 15 9 20"></polyline>
                                <path d="M20 4v7a4 4 0 0 1-4 4H4"></path>
                              </svg>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute inset-0 px-6 pt-4 space-y-3 flex flex-col items-center transition-opacity duration-150 ease-out transform-gpu opacity-100 pointer-events-auto delay-100">
        <div className="w-full flex flex-col items-center space-y-3">
          <a
            data-slot="button"
            className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-2xl text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive border-[1.5px] bg-[#1A1A1A] hover:bg-[#252525] hover:text-[#E5E5E5] dark:bg-[#1A1A1A] dark:hover:bg-[#252525] size-9 h-10 w-10 p-0 shadow-none text-[#A0A0A0]"
            href="/dashboard"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-plus h-4 w-4">
              <path d="M5 12h14"></path>
              <path d="M12 5v14"></path>
            </svg>
          </a>
        </div>
        <div className="w-full flex flex-col items-center space-y-3">
          <button
            data-slot="button"
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive hover:text-[#E5E5E5] dark:hover:bg-[#252525] size-9 h-10 w-10 p-0 cursor-pointer hover:bg-[#252525] hover:border-[1.5px] hover:border-[#333333] bg-[#1A1A1A] border-[1.5px] border-[#252525] text-[#A0A0A0]"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-message-circle !h-4 !w-4">
              <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"></path>
            </svg>
          </button>
          <button
            data-slot="button"
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive hover:text-[#E5E5E5] dark:hover:bg-[#252525] size-9 h-10 w-10 p-0 cursor-pointer hover:bg-[#252525] hover:border-[1.5px] hover:border-[#333333]"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-users !h-4 !w-4">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
          </button>
          <button
            data-slot="button"
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive hover:text-[#E5E5E5] dark:hover:bg-[#252525] size-9 h-10 w-10 p-0 cursor-pointer hover:bg-[#252525] hover:border-[1.5px] hover:border-[#333333]"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-zap !h-4 !w-4">
              <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"></path>
            </svg>
          </button>
        </div>
      </div>

      <div data-slot="resizable-panel" className="relative bg-transparent pr-4 pb-5 pt-4" id="_r_2t_" data-panel-group-id="_r_1u_" data-panel="" data-panel-collapsible="true" data-panel-id="_r_2t_" data-panel-size="50.0" style={{ flex: '50 1 0px', overflow: 'hidden' }}>
        <div className="h-full w-full max-w-full max-h-full flex flex-col border rounded-3xl bg-[#1A1A1A] overflow-hidden min-w-0 min-h-0" style={{ contain: 'strict', opacity: 1 }}>
          <div className="flex flex-col h-full max-h-full max-w-full overflow-hidden min-w-0 min-h-0" style={{ contain: 'strict' }}>
            <div className="flex flex-col h-full max-h-full max-w-full overflow-hidden min-w-0" style={{ contain: 'strict' }}>
              <div className="flex-1 overflow-hidden max-w-full max-h-full min-w-0 min-h-0" style={{ contain: 'strict' }}>
                <div className="flex flex-col items-center justify-center h-full w-full">
                  <div className="flex flex-col items-center space-y-6">
                    <div className="relative">
                      <div className="absolute inset-0 blur-3xl opacity-15 dark:opacity-5 bg-gradient-to-b from-zinc-400 to-transparent scale-150"></div>
                      <img alt="GLM Computer" width="240" height="27" decoding="async" className="hidden dark:block relative z-10" src="/kortix-computer-white.svg" />
                      <img alt="GLM Computer" width="240" height="27" decoding="async" className="block dark:hidden relative z-10" src="/kortix-computer-black.svg" />
                    </div>
                    <div className="flex flex-col items-center space-y-2 max-w-xs text-center">
                      <p className="text-sm text-zinc-400 dark:text-zinc-500 font-light">Les actions du Worker apparaîtront ici</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
