import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

const footerLinks = {
  Product: [
    { href: "/features", label: "Features" },
    { href: "/pricing", label: "Pricing" },
    { href: "/solutions", label: "Solutions" },
    { href: "/industries", label: "Industries" },
  ],
  Company: [
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
    { href: "/demo", label: "Book a Demo" },
    { href: "/faq", label: "FAQ" },
  ],
  Solutions: [
    { href: "/solutions#receptionist", label: "AI Receptionist" },
    { href: "/solutions#sales", label: "Sales Agent" },
    { href: "/solutions#support", label: "Customer Support" },
    { href: "/solutions#booking", label: "Appointment Booking" },
  ],
  Legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
    { href: "/security", label: "Security" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-[#080c2a] border-t border-[#1e40af]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#4f8ef7] to-[#8b5cf6] flex items-center justify-center">
                <Phone className="w-4 h-4 text-white fill-white" />
              </div>
              <span className="text-xl font-bold text-white">
                Callex<span className="gradient-text">AI</span>
              </span>
            </Link>
            <p className="text-[#64748b] text-sm leading-relaxed mb-6 max-w-xs">
              AI voice agents that answer calls, qualify leads, book appointments, and support customers 24/7.
            </p>
            <div className="space-y-2">
              <a
                href="mailto:suhailasahal73@gmail.com"
                className="flex items-center gap-2 text-sm text-[#64748b] hover:text-[#4f8ef7] transition-colors"
              >
                <Mail className="w-4 h-4" />
                suhailasahal73@gmail.com
              </a>
              <div className="flex items-center gap-2 text-sm text-[#64748b]">
                <MapPin className="w-4 h-4" />
                Dubai, United Arab Emirates
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <a
                href="https://linkedin.com"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-lg bg-[#0d1340] border border-[#1e40af]/20 flex items-center justify-center text-[#64748b] hover:text-white hover:border-[#4f8ef7]/40 transition-all text-xs font-bold"
              >
                in
              </a>
              <a
                href="https://x.com"
                aria-label="X (Twitter)"
                className="w-9 h-9 rounded-lg bg-[#0d1340] border border-[#1e40af]/20 flex items-center justify-center text-[#64748b] hover:text-white hover:border-[#4f8ef7]/40 transition-all text-xs font-bold"
              >
                𝕏
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-sm font-semibold text-white mb-4">{section}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#64748b] hover:text-[#94a3b8] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-[#1e40af]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#475569]">
            © 2025 CallexAI. All rights reserved.
          </p>
          <p className="text-xs text-[#475569]">
            Built for UAE & GCC businesses. Secure. Reliable. Always on.
          </p>
        </div>
      </div>
    </footer>
  );
}
