"use client";
import { useState } from "react";
import { 
  Plus, MessageSquare, Search, Settings, 
  ChevronDown, Trash2, Edit2, Folder,
  MoreHorizontal, Star, Archive, Moon, Sun,
  LogOut, User, CreditCard, Sparkles
} from "lucide-react";
import Link from "next/link";

interface Conversation {
  id: string;
  title: string;
  lastMessage: string;
  timestamp: Date;
  starred?: boolean;
}

interface SidebarProps {
  conversations: Conversation[];
  activeConversationId?: string;
  onNewChat: () => void;
  onSelectConversation: (id: string) => void;
  onDeleteConversation: (id: string) => void;
}

export function Sidebar({ 
  conversations, 
  activeConversationId,
  onNewChat, 
  onSelectConversation,
  onDeleteConversation 
}: SidebarProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  const filteredConversations = conversations.filter(conv =>
    conv.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const groupedConversations = groupByDate(filteredConversations);

  return (
    <div className="w-72 h-screen bg-[#0f0f0f] border-r border-[#1a1a1a] flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-[#1a1a1a]">
        <Link href="/" className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center">
            <Sparkles size={16} className="text-black" />
          </div>
          <span className="font-semibold text-white">OpenWebUI</span>
        </Link>

        {/* New Chat Button */}
        <button 
          onClick={onNewChat}
          className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-white text-black font-medium rounded-xl hover:bg-white/90 transition-all"
        >
          <Plus size={18} />
          New Chat
        </button>
      </div>

      {/* Search */}
      <div className="p-3">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
          <input
            type="text"
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-[#1a1a1a] border border-[#252525] rounded-xl text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#333]"
          />
        </div>
      </div>

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto scrollbar-hide px-2">
        {Object.entries(groupedConversations).map(([dateGroup, convs]) => (
          <div key={dateGroup} className="mb-4">
            <p className="px-3 py-2 text-xs font-medium text-white/40 uppercase tracking-wider">
              {dateGroup}
            </p>
            {convs.map((conv) => (
              <ConversationItem
                key={conv.id}
                conversation={conv}
                isActive={conv.id === activeConversationId}
                onSelect={() => onSelectConversation(conv.id)}
                onDelete={() => onDeleteConversation(conv.id)}
              />
            ))}
          </div>
        ))}

        {filteredConversations.length === 0 && (
          <div className="text-center py-8 text-white/40 text-sm">
            {searchQuery ? "No conversations found" : "No conversations yet"}
          </div>
        )}
      </div>

      {/* Bottom Section */}
      <div className="p-3 border-t border-[#1a1a1a] space-y-1">
        {/* Theme Toggle */}
        <button 
          onClick={() => setDarkMode(!darkMode)}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-white/60 hover:text-white hover:bg-[#1a1a1a] transition-colors"
        >
          {darkMode ? <Moon size={18} /> : <Sun size={18} />}
          <span className="text-sm">{darkMode ? 'Dark Mode' : 'Light Mode'}</span>
        </button>

        {/* Settings */}
        <Link 
          href="/settings"
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-white/60 hover:text-white hover:bg-[#1a1a1a] transition-colors"
        >
          <Settings size={18} />
          <span className="text-sm">Settings</span>
        </Link>

        {/* User Profile */}
        <div className="relative">
          <button 
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-[#1a1a1a] transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
              <span className="text-xs font-medium text-white">JD</span>
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm font-medium text-white">John Doe</p>
              <p className="text-xs text-white/40">Pro Plan</p>
            </div>
            <ChevronDown size={16} className="text-white/40" />
          </button>

          {showUserMenu && (
            <div className="absolute bottom-full left-0 right-0 mb-2 bg-[#1a1a1a] border border-[#252525] rounded-xl shadow-xl overflow-hidden">
              <Link href="/profile" className="flex items-center gap-3 px-4 py-3 text-sm text-white/80 hover:bg-[#252525] transition-colors">
                <User size={16} />
                Profile
              </Link>
              <Link href="/billing" className="flex items-center gap-3 px-4 py-3 text-sm text-white/80 hover:bg-[#252525] transition-colors">
                <CreditCard size={16} />
                Billing
              </Link>
              <hr className="border-[#252525]" />
              <button className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-400 hover:bg-[#252525] transition-colors">
                <LogOut size={16} />
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ConversationItem({ 
  conversation, 
  isActive, 
  onSelect, 
  onDelete 
}: { 
  conversation: Conversation;
  isActive: boolean;
  onSelect: () => void;
  onDelete: () => void;
}) {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div 
      className={`group relative flex items-center gap-2 px-3 py-2.5 rounded-lg cursor-pointer transition-colors ${
        isActive ? 'bg-[#1a1a1a] text-white' : 'text-white/70 hover:bg-[#1a1a1a]/50 hover:text-white'
      }`}
      onClick={onSelect}
    >
      <MessageSquare size={16} className="shrink-0" />
      <span className="flex-1 text-sm truncate">{conversation.title}</span>
      
      {conversation.starred && (
        <Star size={14} className="text-yellow-500 fill-yellow-500 shrink-0" />
      )}

      <button 
        onClick={(e) => { e.stopPropagation(); setShowMenu(!showMenu); }}
        className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-[#252525] transition-all"
      >
        <MoreHorizontal size={14} />
      </button>

      {showMenu && (
        <div 
          className="absolute right-0 top-full mt-1 w-40 bg-[#1a1a1a] border border-[#252525] rounded-lg shadow-xl z-10 overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-white/80 hover:bg-[#252525]">
            <Edit2 size={14} />
            Rename
          </button>
          <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-white/80 hover:bg-[#252525]">
            <Star size={14} />
            Star
          </button>
          <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-white/80 hover:bg-[#252525]">
            <Archive size={14} />
            Archive
          </button>
          <hr className="border-[#252525]" />
          <button 
            onClick={onDelete}
            className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-400 hover:bg-[#252525]"
          >
            <Trash2 size={14} />
            Delete
          </button>
        </div>
      )}
    </div>
  );
}

function groupByDate(conversations: Conversation[]): Record<string, Conversation[]> {
  const groups: Record<string, Conversation[]> = {};
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterday = new Date(today.getTime() - 24 * 60 * 60 * 1000);
  const lastWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);

  conversations.forEach(conv => {
    const convDate = new Date(conv.timestamp);
    let group: string;

    if (convDate >= today) {
      group = "Today";
    } else if (convDate >= yesterday) {
      group = "Yesterday";
    } else if (convDate >= lastWeek) {
      group = "Last 7 days";
    } else {
      group = "Older";
    }

    if (!groups[group]) groups[group] = [];
    groups[group].push(conv);
  });

  return groups;
}