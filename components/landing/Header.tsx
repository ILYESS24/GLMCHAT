"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, Sparkles } from "lucide-react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <nav className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center">
            <Sparkles size={18} className="text-black" />
          </div>
          <span className="text-xl font-semibold text-white">OpenWebUI</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1">
          <NavItem href="/features" label="Features" />
          <NavItem href="/pricing" label="Pricing" />
          <NavItem href="/docs" label="Documentation" />
          <NavItem href="/community" label="Community" />
          <NavItem href="/blog" label="Blog" />
        </div>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-3">
          <Link 
            href="/login"
            className="px-4 py-2 text-white/80 hover:text-white font-medium transition-colors"
          >
            Sign in
          </Link>
          <Link
            href="/register"
            className="px-5 py-2.5 bg-white text-black font-medium rounded-full hover:bg-white/90 transition-all hover:shadow-lg hover:shadow-white/10"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-white"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-black/95 backdrop-blur-xl border-t border-white/10 p-6 animate-slide-down">
          <div className="flex flex-col gap-4">
            <MobileNavItem href="/features" label="Features" />
            <MobileNavItem href="/pricing" label="Pricing" />
            <MobileNavItem href="/docs" label="Documentation" />
            <MobileNavItem href="/community" label="Community" />
            <MobileNavItem href="/blog" label="Blog" />
            <hr className="border-white/10 my-2" />
            <Link href="/login" className="text-white/80 py-2">Sign in</Link>
            <Link href="/register" className="btn-primary text-center">Get Started</Link>
          </div>
        </div>
      )}
    </header>
  );
}

function NavItem({ href, label }: { href: string; label: string }) {
  return (
    <Link 
      href={href}
      className="px-4 py-2 text-white/70 hover:text-white font-medium transition-colors rounded-lg hover:bg-white/5"
    >
      {label}
    </Link>
  );
}

function MobileNavItem({ href, label }: { href: string; label: string }) {
  return (
    <Link 
      href={href}
      className="text-white/80 hover:text-white py-2 transition-colors"
    >
      {label}
    </Link>
  );
}