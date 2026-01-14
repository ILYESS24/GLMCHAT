"use client";
import { useState } from "react";
import { 
  User, 
  Key, 
  Bell, 
  Shield, 
  Palette, 
  Globe,
  Save,
  Loader2,
  Check,
  Eye,
  EyeOff
} from "lucide-react";

interface TabConfig {
  id: string;
  label: string;
  icon: React.ElementType;
}

const TABS: TabConfig[] = [
  { id: "profile", label: "Profile", icon: User },
  { id: "api-keys", label: "API Keys", icon: Key },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "language", label: "Language", icon: Globe },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  // Profile state
  const [name, setName] = useState("John Doe");
  const [email, setEmail] = useState("john@example.com");
  const [bio, setBio] = useState("AI enthusiast and developer");

  // API Keys state
  const [showApiKey, setShowApiKey] = useState(false);
  const [apiKey] = useState("sk-xxxx-xxxx-xxxx-xxxx");

  // Notification settings
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    marketing: false,
    updates: true,
  });

  // Appearance settings
  const [theme, setTheme] = useState<"dark" | "light" | "system">("dark");
  const [fontSize, setFontSize] = useState<"small" | "medium" | "large">("medium");

  const handleSave = async () => {
    setSaving(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "profile":
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-white/70 mb-2">Profile Picture</label>
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center text-2xl font-bold text-white">
                  JD
                </div>
                <button className="btn-secondary">Change Photo</button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-white/70 mb-2">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-white/70 mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-white/70 mb-2">Bio</label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="input-field min-h-[100px] resize-none"
                placeholder="Tell us about yourself..."
              />
            </div>
          </div>
        );

      case "api-keys":
        return (
          <div className="space-y-6">
            <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
              <p className="text-yellow-400 text-sm">
                ⚠️ Never share your API keys. Anyone with your key can access your account.
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-white/70 mb-2">Your API Key</label>
              <div className="flex items-center gap-3">
                <div className="flex-1 relative">
                  <input
                    type={showApiKey ? "text" : "password"}
                    value={apiKey}
                    readOnly
                    className="input-field pr-12 font-mono"
                  />
                  <button
                    onClick={() => setShowApiKey(!showApiKey)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
                  >
                    {showApiKey ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                <button className="btn-secondary">Regenerate</button>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-white mb-4">External API Keys</h3>
              
              {[
                { name: "OpenAI", configured: true },
                { name: "Anthropic", configured: false },
                { name: "Google AI", configured: false },
              ].map((provider) => (
                <div key={provider.name} className="flex items-center justify-between p-4 bg-white/5 rounded-lg mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${provider.configured ? "bg-green-400" : "bg-white/20"}`} />
                    <span className="text-white">{provider.name}</span>
                  </div>
                  <button className="btn-ghost text-sm">
                    {provider.configured ? "Edit" : "Configure"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      case "notifications":
        return (
          <div className="space-y-6">
            {[
              { key: "email", label: "Email Notifications", description: "Receive notifications via email" },
              { key: "push", label: "Push Notifications", description: "Receive push notifications in browser" },
              { key: "marketing", label: "Marketing Emails", description: "Receive news and promotional content" },
              { key: "updates", label: "Product Updates", description: "Be notified about new features" },
            ].map(({ key, label, description }) => (
              <div key={key} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                <div>
                  <p className="text-white font-medium">{label}</p>
                  <p className="text-sm text-white/60">{description}</p>
                </div>
                <button
                  onClick={() => setNotifications((prev) => ({ ...prev, [key]: !prev[key as keyof typeof notifications] }))}
                  className={`w-12 h-6 rounded-full transition-colors relative ${
                    notifications[key as keyof typeof notifications] ? "bg-blue-500" : "bg-white/20"
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-transform ${
                      notifications[key as keyof typeof notifications] ? "translate-x-6" : "translate-x-0.5"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        );

      case "appearance":
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-white/70 mb-4">Theme</label>
              <div className="grid grid-cols-3 gap-4">
                {(["dark", "light", "system"] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTheme(t)}
                    className={`p-4 rounded-lg border transition-all ${
                      theme === t
                        ? "border-blue-500 bg-blue-500/10"
                        : "border-white/10 hover:border-white/30"
                    }`}
                  >
                    <div className={`w-full aspect-video rounded mb-3 ${
                      t === "dark" ? "bg-[#0a0a0a]" : t === "light" ? "bg-white" : "bg-gradient-to-r from-[#0a0a0a] to-white"
                    }`} />
                    <span className="text-white capitalize">{t}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-white/70 mb-4">Font Size</label>
              <div className="flex items-center gap-4">
                {(["small", "medium", "large"] as const).map((size) => (
                  <button
                    key={size}
                    onClick={() => setFontSize(size)}
                    className={`px-6 py-3 rounded-lg border transition-all ${
                      fontSize === size
                        ? "border-blue-500 bg-blue-500/10 text-white"
                        : "border-white/10 text-white/60 hover:text-white"
                    }`}
                  >
                    <span className={size === "small" ? "text-sm" : size === "large" ? "text-lg" : ""}>
                      {size.charAt(0).toUpperCase() + size.slice(1)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="flex items-center justify-center h-64 text-white/40">
            Coming soon...
          </div>
        );
    }
  };

  return (
    <div className="h-full overflow-y-auto scrollbar-hide">
      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
          <p className="text-white/60">Manage your account preferences</p>
        </div>

        <div className="flex gap-8">
          {/* Tabs */}
          <div className="w-48 flex-shrink-0">
            <nav className="space-y-1">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                    activeTab === tab.id
                      ? "bg-white/10 text-white"
                      : "text-white/60 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <tab.icon size={18} />
                  <span className="text-sm">{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Content */}
          <div className="flex-1">
            <div className="card">
              {renderTabContent()}

              {/* Save Button */}
              <div className="mt-8 pt-6 border-t border-white/10 flex justify-end">
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="btn-primary flex items-center gap-2"
                >
                  {saving ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Saving...
                    </>
                  ) : saved ? (
                    <>
                      <Check size={18} />
                      Saved!
                    </>
                  ) : (
                    <>
                      <Save size={18} />
                      Save Changes
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}