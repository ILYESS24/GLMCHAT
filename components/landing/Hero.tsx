"use client";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center art-background overflow-hidden">
      {/* Decorative Frame Edges */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Left ornate border */}
        <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[#3d3424]/40 to-transparent" />
        {/* Right ornate border */}
        <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#3d3424]/40 to-transparent" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl mx-auto">
        {/* Hero Title */}
        <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-normal text-white leading-tight tracking-tight mb-6 animate-slide-up">
          <span className="italic">Ignite curiosity</span>
          <br />
          <span>wherever you are</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-white/80 max-w-2xl mb-10 animate-slide-up font-light" style={{ animationDelay: '0.15s' }}>
          Open WebUI is an extensible, self-hosted AI interface that adapts to your
          workflow, all while operating entirely offline.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 animate-slide-up" style={{ animationDelay: '0.3s' }}>
          {/* Primary Button */}
          <Link 
            href="/register"
            className="group flex items-center gap-2 px-8 py-4 bg-white/95 text-black font-medium rounded-full transition-all duration-300 hover:bg-white hover:shadow-xl hover:shadow-white/20 hover:scale-105"
          >
            Get Open WebUI
            <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          {/* Secondary Button */}
          <Link
            href="/community"
            className="flex flex-col items-start px-6 py-3 text-left group"
          >
            <span className="flex items-center gap-1 text-white font-medium group-hover:text-white/90 transition-colors">
              Join our community - it&apos;s free!
              <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
            <span className="text-sm text-white/60">
              31.5K+ users unlocked already
            </span>
          </Link>
        </div>

        {/* Enterprise Link */}
        <p className="mt-8 text-sm text-white/70 animate-slide-up" style={{ animationDelay: '0.45s' }}>
          Looking for an Enterprise Plan?{' '}
          <Link href="/enterprise" className="underline hover:text-white transition-colors font-medium">
            Speak with Our Sales Team
          </Link>
        </p>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0a0a] to-transparent pointer-events-none" />
    </section>
  );
}