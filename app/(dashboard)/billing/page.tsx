"use client";
import { useState } from "react";
import { 
  Check, 
  X, 
  CreditCard, 
  Zap, 
  Star, 
  Building,
  ArrowUpRight,
  Download,
  Loader2,
  AlertCircle
} from "lucide-react";

interface Plan {
  id: string;
  name: string;
  price: number;
  interval: "month" | "year";
  description: string;
  features: string[];
  limits: {
    messages: number | "unlimited";
    models: string[];
    support: string;
  };
  popular?: boolean;
}

interface Invoice {
  id: string;
  date: string;
  amount: number;
  status: "paid" | "pending" | "failed";
}

const PLANS: Plan[] = [
  {
    id: "free",
    name: "Free",
    price: 0,
    interval: "month",
    description: "Perfect for trying out",
    features: [
      "50 messages per day",
      "GPT-3.5 access",
      "Basic support",
      "7-day history",
    ],
    limits: {
      messages: 50,
      models: ["gpt-3.5-turbo"],
      support: "Community",
    },
  },
  {
    id: "pro",
    name: "Pro",
    price: 19,
    interval: "month",
    description: "For power users",
    features: [
      "1,000 messages per day",
      "All models access",
      "Priority support",
      "Unlimited history",
      "API access",
      "Custom instructions",
    ],
    limits: {
      messages: 1000,
      models: ["gpt-4", "gpt-3.5-turbo", "claude-3", "glm-4"],
      support: "Priority email",
    },
    popular: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: 99,
    interval: "month",
    description: "For teams and businesses",
    features: [
      "Unlimited messages",
      "All models + custom",
      "24/7 dedicated support",
      "SSO & SAML",
      "Admin dashboard",
      "Custom integrations",
      "SLA guarantee",
    ],
    limits: {
      messages: "unlimited",
      models: ["all", "custom"],
      support: "24/7 dedicated",
    },
  },
];

const INVOICES: Invoice[] = [
  { id: "INV-001", date: "2025-01-01", amount: 19, status: "paid" },
  { id: "INV-002", date: "2024-12-01", amount: 19, status: "paid" },
  { id: "INV-003", date: "2024-11-01", amount: 19, status: "paid" },
];

export default function BillingPage() {
  const [currentPlan] = useState("pro");
  const [loading, setLoading] = useState<string | null>(null);
  const [billingInterval, setBillingInterval] = useState<"month" | "year">("month");

  // Usage stats
  const usage = {
    messages: { used: 456, limit: 1000 },
    tokens: { used: 125000, limit: 500000 },
  };

  const handleUpgrade = async (planId: string) => {
    setLoading(planId);
    try {
      const res = await fetch("/api/billing/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ planId, interval: billingInterval }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (error) {
      console.error("Checkout error:", error);
    } finally {
      setLoading(null);
    }
  };

  const handleManageSubscription = async () => {
    setLoading("manage");
    try {
      const res = await fetch("/api/billing/portal", { method: "POST" });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (error) {
      console.error("Portal error:", error);
    } finally {
      setLoading(null);
    }
  };

  const usagePercentage = (usage.messages.used / usage.messages.limit) * 100;

  return (
    <div className="h-full overflow-y-auto scrollbar-hide">
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Billing & Plans</h1>
          <p className="text-white/60">Manage your subscription and usage</p>
        </div>

        {/* Current Plan & Usage */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          {/* Current Plan */}
          <div className="card">
            <div className="flex items-start justify-between mb-6">
              <div>
                <p className="text-white/60 text-sm mb-1">Current Plan</p>
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                  <Star className="text-yellow-400" size={24} />
                  Pro Plan
                </h2>
              </div>
              <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm font-medium">
                Active
              </span>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-white/60">Next billing date</span>
                <span className="text-white">February 1, 2025</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/60">Amount</span>
                <span className="text-white">$19.00 / month</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/60">Payment method</span>
                <span className="text-white flex items-center gap-2">
                  <CreditCard size={16} />
                  •••• 4242
                </span>
              </div>
            </div>

            <button
              onClick={handleManageSubscription}
              disabled={loading === "manage"}
              className="w-full btn-secondary flex items-center justify-center gap-2"
            >
              {loading === "manage" ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <>
                  Manage Subscription
                  <ArrowUpRight size={16} />
                </>
              )}
            </button>
          </div>

          {/* Usage */}
          <div className="card">
            <h3 className="text-lg font-semibold text-white mb-6">Usage This Month</h3>

            <div className="space-y-6">
              {/* Messages */}
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-white/60">Messages</span>
                  <span className="text-white">
                    {usage.messages.used.toLocaleString()} / {usage.messages.limit.toLocaleString()}
                  </span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      usagePercentage > 80 ? "bg-red-500" : usagePercentage > 50 ? "bg-yellow-500" : "bg-green-500"
                    }`}
                    style={{ width: `${Math.min(usagePercentage, 100)}%` }}
                  />
                </div>
                {usagePercentage > 80 && (
                  <div className="flex items-center gap-2 mt-2 text-yellow-400 text-sm">
                    <AlertCircle size={14} />
                    <span>Approaching limit</span>
                  </div>
                )}
              </div>

              {/* Tokens */}
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-white/60">API Tokens</span>
                  <span className="text-white">
                    {(usage.tokens.used / 1000).toFixed(0)}K / {(usage.tokens.limit / 1000).toFixed(0)}K
                  </span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-500 rounded-full transition-all"
                    style={{ width: `${(usage.tokens.used / usage.tokens.limit) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-white/5 rounded-lg">
              <p className="text-sm text-white/60">
                Usage resets on <span className="text-white">February 1, 2025</span>
              </p>
            </div>
          </div>
        </div>

        {/* Plans */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-white">Available Plans</h2>

            {/* Billing Toggle */}
            <div className="flex items-center gap-4 bg-white/5 p-1 rounded-lg">
              <button
                onClick={() => setBillingInterval("month")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  billingInterval === "month" ? "bg-white text-black" : "text-white/60 hover:text-white"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingInterval("year")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                  billingInterval === "year" ? "bg-white text-black" : "text-white/60 hover:text-white"
                }`}
              >
                Yearly
                <span className="px-2 py-0.5 bg-green-500 text-white text-xs rounded-full">-20%</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PLANS.map((plan) => {
              const isCurrentPlan = plan.id === currentPlan;
              const price = billingInterval === "year" ? Math.round(plan.price * 12 * 0.8) : plan.price;

              return (
                <div
                  key={plan.id}
                  className={`card relative ${plan.popular ? "border-blue-500/50" : ""}`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-blue-500 text-white text-xs font-medium rounded-full">
                      Most Popular
                    </div>
                  )}

                  <div className="mb-6">
                    <div className="flex items-center gap-2 mb-2">
                      {plan.id === "free" && <Zap size={20} className="text-gray-400" />}
                      {plan.id === "pro" && <Star size={20} className="text-yellow-400" />}
                      {plan.id === "enterprise" && <Building size={20} className="text-purple-400" />}
                      <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                    </div>
                    <p className="text-white/60 text-sm">{plan.description}</p>
                  </div>

                  <div className="mb-6">
                    <span className="text-4xl font-bold text-white">${price}</span>
                    <span className="text-white/60">/{billingInterval === "year" ? "year" : "month"}</span>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm">
                        <Check size={16} className="text-green-400 mt-0.5 flex-shrink-0" />
                        <span className="text-white/80">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => !isCurrentPlan && handleUpgrade(plan.id)}
                    disabled={isCurrentPlan || loading === plan.id}
                    className={`w-full py-3 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
                      isCurrentPlan
                        ? "bg-white/10 text-white/60 cursor-not-allowed"
                        : plan.popular
                        ? "bg-blue-600 text-white hover:bg-blue-500"
                        : "bg-white/10 text-white hover:bg-white/20"
                    }`}
                  >
                    {loading === plan.id ? (
                      <Loader2 size={18} className="animate-spin" />
                    ) : isCurrentPlan ? (
                      "Current Plan"
                    ) : (
                      <>
                        {plan.price === 0 ? "Get Started" : "Upgrade"}
                        <ArrowUpRight size={16} />
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Invoices */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-6">Invoice History</h2>

          <div className="card overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-4 px-4 text-sm font-medium text-white/60">Invoice</th>
                  <th className="text-left py-4 px-4 text-sm font-medium text-white/60">Date</th>
                  <th className="text-left py-4 px-4 text-sm font-medium text-white/60">Amount</th>
                  <th className="text-left py-4 px-4 text-sm font-medium text-white/60">Status</th>
                  <th className="text-right py-4 px-4 text-sm font-medium text-white/60">Action</th>
                </tr>
              </thead>
              <tbody>
                {INVOICES.map((invoice) => (
                  <tr key={invoice.id} className="border-b border-white/5 hover:bg-white/5">
                    <td className="py-4 px-4 text-white font-mono text-sm">{invoice.id}</td>
                    <td className="py-4 px-4 text-white/80">{invoice.date}</td>
                    <td className="py-4 px-4 text-white">${invoice.amount.toFixed(2)}</td>
                    <td className="py-4 px-4">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          invoice.status === "paid"
                            ? "bg-green-500/20 text-green-400"
                            : invoice.status === "pending"
                            ? "bg-yellow-500/20 text-yellow-400"
                            : "bg-red-500/20 text-red-400"
                        }`}
                      >
                        {invoice.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <button className="p-2 rounded-lg hover:bg-white/10 text-white/60 hover:text-white transition-colors">
                        <Download size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}