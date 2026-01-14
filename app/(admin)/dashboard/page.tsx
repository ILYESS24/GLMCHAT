"use client";
import { useState, useEffect } from "react";
import { 
  Users, 
  CreditCard, 
  MessageSquare, 
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  Zap,
  Clock
} from "lucide-react";

interface Metric {
  label: string;
  value: string;
  change: number;
  changeLabel: string;
  icon: React.ElementType;
  color: string;
}

interface RecentActivity {
  id: string;
  type: "signup" | "subscription" | "message" | "error";
  description: string;
  timestamp: string;
}

export default function AdminDashboard() {
  const [timeRange, setTimeRange] = useState<"24h" | "7d" | "30d">("7d");

  // Mock metrics - in production, fetch from API
  const metrics: Metric[] = [
    {
      label: "Total Users",
      value: "31,547",
      change: 12.5,
      changeLabel: "vs last period",
      icon: Users,
      color: "blue",
    },
    {
      label: "Monthly Revenue",
      value: "$45,231",
      change: 8.2,
      changeLabel: "vs last month",
      icon: CreditCard,
      color: "green",
    },
    {
      label: "Messages Sent",
      value: "1.2M",
      change: 23.1,
      changeLabel: "vs last period",
      icon: MessageSquare,
      color: "purple",
    },
    {
      label: "Active Sessions",
      value: "2,847",
      change: -3.2,
      changeLabel: "vs yesterday",
      icon: Activity,
      color: "orange",
    },
  ];

  const recentActivity: RecentActivity[] = [
    { id: "1", type: "signup", description: "New user: john@example.com", timestamp: "2 min ago" },
    { id: "2", type: "subscription", description: "Pro upgrade: sarah@company.io", timestamp: "15 min ago" },
    { id: "3", type: "message", description: "1,000 messages milestone: demo@test.com", timestamp: "1 hour ago" },
    { id: "4", type: "error", description: "Payment failed: user@domain.com", timestamp: "2 hours ago" },
    { id: "5", type: "signup", description: "New user: alice@startup.co", timestamp: "3 hours ago" },
  ];

  const topModels = [
    { name: "GPT-4", usage: 45, tokens: "2.3M" },
    { name: "Claude 3 Opus", usage: 28, tokens: "1.4M" },
    { name: "GPT-3.5", usage: 18, tokens: "890K" },
    { name: "GLM-4.7", usage: 9, tokens: "450K" },
  ];

  return (
    <div className="h-full overflow-y-auto scrollbar-hide">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
            <p className="text-white/60">Welcome back! Here&apos;s what&apos;s happening.</p>
          </div>

          {/* Time Range Selector */}
          <div className="flex items-center gap-2 bg-white/5 p-1 rounded-lg">
            {(["24h", "7d", "30d"] as const).map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  timeRange === range
                    ? "bg-white text-black"
                    : "text-white/60 hover:text-white"
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.map((metric) => (
            <div key={metric.label} className="card">
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-xl bg-${metric.color}-500/10`}>
                  <metric.icon className={`text-${metric.color}-400`} size={24} />
                </div>
                <div className={`flex items-center gap-1 text-sm ${metric.change >= 0 ? "text-green-400" : "text-red-400"}`}>
                  {metric.change >= 0 ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                  {Math.abs(metric.change)}%
                </div>
              </div>
              <h3 className="text-3xl font-bold text-white mb-1">{metric.value}</h3>
              <p className="text-sm text-white/60">{metric.label}</p>
            </div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Revenue Chart Placeholder */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">Revenue Overview</h3>
              <TrendingUp size={20} className="text-green-400" />
            </div>
            
            {/* Placeholder Chart */}
            <div className="h-64 flex items-end gap-2">
              {[40, 65, 45, 80, 55, 70, 90, 75, 85, 95, 88, 92].map((height, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                  <div
                    className="w-full bg-gradient-to-t from-blue-600 to-blue-400 rounded-t"
                    style={{ height: `${height}%` }}
                  />
                  <span className="text-xs text-white/40">
                    {["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"][idx]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Model Usage */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">Model Usage</h3>
              <Zap size={20} className="text-yellow-400" />
            </div>

            <div className="space-y-4">
              {topModels.map((model) => (
                <div key={model.name}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white">{model.name}</span>
                    <span className="text-white/60 text-sm">{model.tokens} tokens</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                      style={{ width: `${model.usage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Activity */}
          <div className="card lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">Recent Activity</h3>
              <Clock size={20} className="text-white/40" />
            </div>

            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-center gap-4 p-3 rounded-lg hover:bg-white/5 transition-colors"
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    activity.type === "signup" ? "bg-green-500/10" :
                    activity.type === "subscription" ? "bg-blue-500/10" :
                    activity.type === "message" ? "bg-purple-500/10" :
                    "bg-red-500/10"
                  }`}>
                    {activity.type === "signup" && <Users size={18} className="text-green-400" />}
                    {activity.type === "subscription" && <CreditCard size={18} className="text-blue-400" />}
                    {activity.type === "message" && <MessageSquare size={18} className="text-purple-400" />}
                    {activity.type === "error" && <Activity size={18} className="text-red-400" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-white">{activity.description}</p>
                    <p className="text-sm text-white/40">{activity.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="card">
            <h3 className="text-lg font-semibold text-white mb-6">Quick Stats</h3>

            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white/60">Pro Users</span>
                  <span className="text-white font-semibold">4,231</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: "67%" }} />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white/60">Enterprise Users</span>
                  <span className="text-white font-semibold">234</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-purple-500 rounded-full" style={{ width: "12%" }} />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white/60">API Usage</span>
                  <span className="text-white font-semibold">78%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-green-500 rounded-full" style={{ width: "78%" }} />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white/60">Server Load</span>
                  <span className="text-white font-semibold">45%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-yellow-500 rounded-full" style={{ width: "45%" }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}