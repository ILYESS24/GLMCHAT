"use client";
import Link from "next/link";
import { Github, Twitter, MessageCircle, Sparkles } from "lucide-react";

const footerLinks = {
  product: [
    { label: "Features", href: "/features" },
    { label: "Pricing", href: "/pricing" },
    { label: "Documentation", href: "/docs" },
    { label: "API Reference", href: "/api-docs" },
    { label: "Changelog", href: "/changelog" }
  ],
  company: [
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" }
  ],
  resources: [
    { label: "Community", href: "/community" },
    { label: "Discord", href: "https://discord.gg/openwebui" },
    { label: "GitHub", href: "https://github.com/open-webui" },
    { label: "Support", href: "/support" }
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Cookie Policy", href: "/cookies" }
  ]
};

export function Footer() {
  return (
    <footer className="py-16 px-6 bg-[#0a0a0a] border-t border-[#1a1a1a]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center">
                <Sparkles size={18} className="text-black" />
              </div>
              <span className="text-lg font-semibold text-white">OpenWebUI</span>
            </Link>
            <p className="text-sm text-white/60 mb-4">
              The extensible, self-hosted AI interface for everyone.
            </p>
            <div className="flex items-center gap-3">
              <a href="https://github.com/open-webui" className="p-2 rounded-lg bg-[#1a1a1a] hover:bg-[#252525] text-white/60 hover:text-white transition-colors">
                <Github size={18} />
              </a>
              <a href="https://twitter.com/openwebui" className="p-2 rounded-lg bg-[#1a1a1a] hover:bg-[#252525] text-white/60 hover:text-white transition-colors">
                <Twitter size={18} />
              </a>
              <a href="https://discord.gg/openwebui" className="p-2 rounded-lg bg-[#1a1a1a] hover:bg-[#252525] text-white/60 hover:text-white transition-colors">
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Product</h4>
            <ul className="space-y-2">
              {footerLinks.product.map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="text-sm text-white/60 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="text-sm text-white/60 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Resources</h4>
            <ul className="space-y-2">
              {footerLinks.resources.map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="text-sm text-white/60 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-2">
              {footerLinks.legal.map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="text-sm text-white/60 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#1a1a1a] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/40">
            © {new Date().getFullYear()} OpenWebUI. All rights reserved.
          </p>
          <p className="text-sm text-white/40">
            Made with ❤️ by the community
          </p>
        </div>
      </div>
    </footer>
  );
}