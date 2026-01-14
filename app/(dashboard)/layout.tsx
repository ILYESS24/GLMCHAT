"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  MessageSquare, 
  CreditCard, 
  Settings, 
  LogOut, 
  Menu, 
  X,
  Plus,
  Search,
  Sun,
  Moon,
  ChevronDown,
  Layers,
  User
} from "lucide-react";

interface Conversation {
  id: string;
  title: string;
  updatedAt: string;
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  // Mock conversations - would come from API
  const conversations: Conversation[] = [
    { id: "1", title: "Comment créer une API REST", updatedAt: "2h ago" },
    { id: "2", title: "Explique-moi React Hooks", updatedAt: "5h ago" },
    { id: "3", title: "Architecture microservices", updatedAt: "1d ago" },
    { id: "4", title: "Docker et Kubernetes", updatedAt: "2d ago" },
    { id: "5", title: "Machine Learning basics", updatedAt: "3d ago" },
  ];

  const navItems = [
    { href: "/chat", icon: MessageSquare, label: "Chat" },
    { href: "/billing", icon: CreditCard, label: "Billing" },
    { href: "/settings", icon: Settings, label: "Settings" },
  ];

  const filteredConversations = conversations.filter(conv =>
    conv.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex h-screen bg-black overflow-hidden">
      {/* Sidebar */}
      <aside 
        className={`${
          sidebarOpen ? "w-72" : "w-0"
        } flex-shrink-0 bg-[#0a0a0a] border-r border-white/10 flex flex-col transition-all duration-300 overflow-hidden`}
      >
        {/* Sidebar Header */}
        <div className="p-4 border-b border-white/10">
          <div className="flex items-center justify-between mb-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Layers size={18} className="text-white" />
              </div>
              <span className="font-semibold text-white">Open WebUI</span>
            </Link>
          </div>

          {/* New Chat Button */}
          <Link
            href="/chat"
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-colors text-white"
          >
            <Plus size={18} />
            <span>New Chat</span>
          </Link>
        </div>

        {/* Search */}
        <div className="p-4">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              type="text"
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder-white/40 focus:outline-none focus:border-white/20"
            />
          </div>
        </div>

        {/* Conversations List */}
        <div className="flex-1 overflow-y-auto scrollbar-hide px-2">
          <div className="space-y-1">
            {filteredConversations.map((conv) => (
              <Link
                key={conv.id}
                href={`/chat?id=${conv.id}`}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/5 transition-colors group"
              >
                <MessageSquare size={16} className="text-white/40 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white/80 truncate group-hover:text-white">
                    {conv.title}
                  </p>
                  <p className="text-xs text-white/30">{conv.updatedAt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-white/10 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                pathname === item.href
                  ? "bg-white/10 text-white"
                  : "text-white/60 hover:text-white hover:bg-white/5"
              }`}
            >
              <item.icon size={18} />
              <span className="text-sm">{item.label}</span>
            </Link>
          ))}

          {/* User Menu */}
          <div className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 cursor-pointer group">
            <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center">
              <User size={14} className="text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-white truncate">John Doe</p>
              <p className="text-xs text-white/40">Pro Plan</p>
            </div>
            <ChevronDown size={16} className="text-white/40" />
          </div>

          {/* Theme Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-white/60 hover:text-white hover:bg-white/5 transition-colors"
          >
            {darkMode ? <Moon size={16} /> : <Sun size={16} />}
            <span className="text-sm">{darkMode ? "Dark Mode" : "Light Mode"}</span>
          </button>

          {/* Logout */}
          <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-red-400/60 hover:text-red-400 hover:bg-red-500/10 transition-colors">
            <LogOut size={18} />
            <span className="text-sm">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar (Mobile) */}
        <header className="lg:hidden flex items-center justify-between p-4 border-b border-white/10">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-lg hover:bg-white/10 text-white"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <span className="font-semibold text-white">Open WebUI</span>
          <div className="w-10" />
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-hidden">
          {children}
        </div>
      </main>
    </div>
  );
}