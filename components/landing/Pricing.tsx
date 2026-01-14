"use client";
import { Check, Zap, Crown, Building2 } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    name: "Free",
    price: "0",
    description: "Perfect for trying out the platform",
    icon: Zap,
    features: [
      "50 messages per day",
      "GPT-3.5 access",
      "Basic chat history",
      "Community support",
      "Single user"
    ],
    cta: "Get Started",
    href: "/register",
    popular: false
  },
  {
    name: "Pro",
    price: "19",
    description: "For power users and professionals",
    icon: Crown,
    features: [
      "500 messages per day",
      "GPT-4 & Claude access",
      "Unlimited history",
      "Priority support",
      "Custom system prompts",
      "RAG with 10GB storage",
      "API access"
    ],
    cta: "Start Pro Trial",
    href: "/register?plan=pro",
    popular: true
  },
  {
    name: "Business",
    price: "49",
    description: "For teams and organizations",
    icon: Building2,
    features: [
      "Unlimited messages",
      "All models access",
      "Team collaboration",
      "Admin dashboard",
      "SSO integration",
      "RAG with 100GB storage",
      "Custom integrations",
      "Priority support"
    ],
    cta: "Contact Sales",
    href: "/contact",
    popular: false
  }
];

export function Pricing() {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-[#0a0a0a] to-[#0f0f0f]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-white mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Start free and scale as you grow. No hidden fees.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`relative p-8 rounded-3xl transition-all duration-300 ${
                plan.popular 
                  ? 'bg-white text-black scale-105 shadow-2xl shadow-white/10' 
                  : 'bg-[#111] border border-[#222] hover:border-[#333]'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-black text-white text-sm font-medium rounded-full">
                  Most Popular
                </div>
              )}

              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                plan.popular ? 'bg-black/10' : 'bg-[#1a1a1a] border border-[#333]'
              }`}>
                <plan.icon size={24} className={plan.popular ? 'text-black' : 'text-white/80'} />
              </div>

              <h3 className={`text-2xl font-bold mb-1 ${plan.popular ? 'text-black' : 'text-white'}`}>
                {plan.name}
              </h3>
              
              <p className={`text-sm mb-4 ${plan.popular ? 'text-black/60' : 'text-white/60'}`}>
                {plan.description}
              </p>

              <div className="flex items-baseline gap-1 mb-6">
                <span className={`text-4xl font-bold ${plan.popular ? 'text-black' : 'text-white'}`}>
                  ${plan.price}
                </span>
                <span className={plan.popular ? 'text-black/60' : 'text-white/60'}>
                  /month
                </span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-center gap-3 text-sm">
                    <Check size={16} className={plan.popular ? 'text-black' : 'text-green-500'} />
                    <span className={plan.popular ? 'text-black/80' : 'text-white/80'}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href={plan.href}
                className={`block w-full py-3 text-center font-medium rounded-full transition-all ${
                  plan.popular
                    ? 'bg-black text-white hover:bg-black/90'
                    : 'bg-white text-black hover:bg-white/90'
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>

        {/* Enterprise CTA */}
        <div className="mt-16 text-center">
          <p className="text-white/60 mb-4">
            Need a custom solution for your enterprise?
          </p>
          <Link
            href="/enterprise"
            className="inline-flex items-center gap-2 text-white font-medium hover:underline"
          >
            Talk to our sales team →
          </Link>
        </div>
      </div>
    </section>
  );
}