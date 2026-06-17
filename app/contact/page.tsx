import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, MessageSquare, Clock, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact CallexAI — Get in Touch | UAE AI Voice Agent Platform",
  description:
    "Contact CallexAI for sales, support, or partnerships. Based in Dubai, UAE. Available 9AM–6PM GST. Book a demo or send us a message.",
};

const contactOptions = [
  {
    icon: MessageSquare,
    title: "Book a Demo",
    description: "See CallexAI in action with a personalized demo for your business.",
    action: "Book Now",
    href: "/demo",
    highlight: true,
  },
  {
    icon: Mail,
    title: "Email Sales",
    description: "Send us your questions and we'll respond within 1 business day.",
    action: "suhailasahal73@gmail.com",
    href: "mailto:suhailasahal73@gmail.com",
    highlight: false,
  },
  {
    icon: Phone,
    title: "WhatsApp Us",
    description: "Message us on WhatsApp for a quick response.",
    action: "Message on WhatsApp",
    href: "https://wa.me/971569370264",
    highlight: false,
  },
];

export default function ContactPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 hero-glow" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#4f8ef7]/25 bg-[#4f8ef7]/10 text-[#4f8ef7] text-xs font-semibold uppercase tracking-wider mb-6">
            Contact Us
          </div>
          <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Let&apos;s talk about your{" "}
            <span className="gradient-text">AI voice strategy</span>
          </h1>
          <p className="text-xl text-[#64748b] max-w-2xl mx-auto">
            Our team is based in Dubai and ready to help you deploy the right AI voice agent for your business.
          </p>
        </div>
      </section>

      {/* Contact options */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {contactOptions.map((opt) => (
              <div
                key={opt.title}
                className={`rounded-2xl p-6 transition-all duration-300 ${
                  opt.highlight
                    ? "bg-gradient-to-b from-[#0d1340] to-[#111a52] border border-[#4f8ef7]/40 shadow-xl shadow-blue-500/10"
                    : "glass-card hover:border-[#4f8ef7]/25"
                }`}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#2563eb]/20 to-[#7c3aed]/20 border border-[#4f8ef7]/15 flex items-center justify-center mb-4">
                  <opt.icon className="w-6 h-6 text-[#4f8ef7]" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{opt.title}</h3>
                <p className="text-sm text-[#64748b] leading-relaxed mb-4">{opt.description}</p>
                <Link
                  href={opt.href}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    opt.highlight
                      ? "bg-gradient-to-r from-[#2563eb] to-[#7c3aed] text-white shadow-lg hover:opacity-90"
                      : "border border-[#1e40af]/30 text-[#4f8ef7] hover:bg-[#0d1340]"
                  }`}
                >
                  {opt.action}
                </Link>
              </div>
            ))}
          </div>

          {/* Main contact section */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Form */}
            <div className="lg:col-span-3">
              <div className="glass-card rounded-3xl p-8">
                <h2 className="text-2xl font-bold text-white mb-2">Send us a message</h2>
                <p className="text-[#64748b] text-sm mb-6">We respond within 1 business day.</p>

                <form
                  action="mailto:suhailasahal73@gmail.com"
                  method="post"
                  encType="text/plain"
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#94a3b8] mb-1.5">First Name</label>
                      <input
                        type="text"
                        name="firstName"
                        placeholder="Ahmed"
                        className="w-full px-4 py-3 rounded-xl bg-[#0d1340] border border-[#1e40af]/20 text-white placeholder-[#334155] focus:outline-none focus:border-[#4f8ef7]/50 focus:ring-1 focus:ring-[#4f8ef7]/20 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#94a3b8] mb-1.5">Last Name</label>
                      <input
                        type="text"
                        name="lastName"
                        placeholder="Al Mansouri"
                        className="w-full px-4 py-3 rounded-xl bg-[#0d1340] border border-[#1e40af]/20 text-white placeholder-[#334155] focus:outline-none focus:border-[#4f8ef7]/50 focus:ring-1 focus:ring-[#4f8ef7]/20 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#94a3b8] mb-1.5">Business Email</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="ahmed@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#0d1340] border border-[#1e40af]/20 text-white placeholder-[#334155] focus:outline-none focus:border-[#4f8ef7]/50 focus:ring-1 focus:ring-[#4f8ef7]/20 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#94a3b8] mb-1.5">Company Name</label>
                    <input
                      type="text"
                      name="company"
                      placeholder="Your company name"
                      className="w-full px-4 py-3 rounded-xl bg-[#0d1340] border border-[#1e40af]/20 text-white placeholder-[#334155] focus:outline-none focus:border-[#4f8ef7]/50 focus:ring-1 focus:ring-[#4f8ef7]/20 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#94a3b8] mb-1.5">Industry</label>
                    <select name="industry" className="w-full px-4 py-3 rounded-xl bg-[#0d1340] border border-[#1e40af]/20 text-white focus:outline-none focus:border-[#4f8ef7]/50 text-sm">
                      <option value="">Select your industry</option>
                      <option>Clinics & Healthcare</option>
                      <option>Real Estate</option>
                      <option>HR & Recruitment</option>
                      <option>Legal</option>
                      <option>Training Institute</option>
                      <option>Professional Services</option>
                      <option>Maintenance Services</option>
                      <option>E-commerce</option>
                      <option>Sales Team</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#94a3b8] mb-1.5">What are you looking for?</label>
                    <select name="topic" className="w-full px-4 py-3 rounded-xl bg-[#0d1340] border border-[#1e40af]/20 text-white focus:outline-none focus:border-[#4f8ef7]/50 text-sm">
                      <option value="">Select a topic</option>
                      <option>Book a product demo</option>
                      <option>Pricing information</option>
                      <option>Technical question</option>
                      <option>Integration support</option>
                      <option>Partnership inquiry</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#94a3b8] mb-1.5">Message</label>
                    <textarea
                      rows={4}
                      name="message"
                      placeholder="Tell us about your business and what you need..."
                      className="w-full px-4 py-3 rounded-xl bg-[#0d1340] border border-[#1e40af]/20 text-white placeholder-[#334155] focus:outline-none focus:border-[#4f8ef7]/50 focus:ring-1 focus:ring-[#4f8ef7]/20 text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full px-6 py-4 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#7c3aed] text-white font-semibold text-sm shadow-lg shadow-blue-500/20 hover:opacity-90 transition-all"
                  >
                    Send Message
                  </button>

                  <p className="text-xs text-[#475569] text-center">
                    We&apos;ll respond within 1 business day. Your data is protected and never shared.
                  </p>
                </form>
              </div>
            </div>

            {/* Sidebar info */}
            <div className="lg:col-span-2 space-y-5">
              <div className="glass-card rounded-2xl p-5">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#4f8ef7]/10 border border-[#4f8ef7]/20 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-[#4f8ef7]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white mb-1">Our Location</h3>
                    <p className="text-sm text-[#64748b]">Dubai, United Arab Emirates</p>
                  </div>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-5">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#4f8ef7]/10 border border-[#4f8ef7]/20 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-[#4f8ef7]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white mb-1">Support Hours</h3>
                    <p className="text-sm text-[#64748b]">Sunday – Thursday: 9AM – 6PM GST</p>
                    <p className="text-sm text-[#64748b]">Emergency: 24/7 for Pro & Enterprise</p>
                  </div>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-5">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#4f8ef7]/10 border border-[#4f8ef7]/20 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-[#4f8ef7]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white mb-2">Email Contacts</h3>
                    <div className="space-y-1 text-sm text-[#64748b]">
                      <p><span className="text-[#94a3b8]">Sales:</span> suhailasahal73@gmail.com</p>
                      <p><span className="text-[#94a3b8]">Support:</span> suhailasahal73@gmail.com</p>
                      <p><span className="text-[#94a3b8]">Partnerships:</span> suhailasahal73@gmail.com</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-5 border-[#4f8ef7]/20">
                <h3 className="text-sm font-semibold text-white mb-3">
                  💬 Quick response via WhatsApp
                </h3>
                <p className="text-xs text-[#64748b] mb-3">
                  Message us on WhatsApp for the fastest response. We typically reply within 30 minutes during business hours.
                </p>
                <Link
                  href="https://wa.me/971569370264"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-green-500/10 border border-green-500/25 text-green-400 text-sm font-medium hover:bg-green-500/20 transition-all"
                >
                  Open WhatsApp Chat
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
