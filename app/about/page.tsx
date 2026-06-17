import type { Metadata } from "next";
import Link from "next/link";
import { Target, Eye, Heart, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "About CallexAI — AI Voice Agent Company for UAE & GCC",
  description:
    "Learn about CallexAI — a UAE-based AI voice automation company helping businesses answer every call, qualify every lead, and book every appointment 24/7.",
};

const values = [
  {
    icon: Target,
    title: "Business-first thinking",
    description:
      "We don't build AI for its own sake. Every feature we ship exists because a real business needed it to close more deals, serve more customers, or save more time.",
  },
  {
    icon: Eye,
    title: "Radical transparency",
    description:
      "No black boxes. You can see every call, read every transcript, and understand exactly how your AI agent is performing. We believe visibility builds trust.",
  },
  {
    icon: Heart,
    title: "Customer success is our success",
    description:
      "We only grow if you grow. Our onboarding, support, and team are designed to make sure your AI agent delivers real results — not just goes live and gets forgotten.",
  },
  {
    icon: Users,
    title: "Built for the region",
    description:
      "We're a UAE-focused company. We understand Gulf business culture, Arabic language nuances, local regulations, and the way business relationships work here.",
  },
];

const stats = [
  { value: "UAE", label: "Built for local phone workflows" },
  { value: "AR/EN", label: "Arabic and English first" },
  { value: "9", label: "Primary use cases covered" },
  { value: "24/7", label: "Monitoring-ready call flows" },
];

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 hero-glow" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#4f8ef7]/25 bg-[#4f8ef7]/10 text-[#4f8ef7] text-xs font-semibold uppercase tracking-wider mb-6">
              About CallexAI
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              We built the AI voice agent{" "}
              <span className="gradient-text">UAE businesses actually need</span>
            </h1>
            <p className="text-xl text-[#64748b] leading-relaxed">
              CallexAI was founded in Dubai with one mission: help UAE and GCC businesses
              stop missing calls and start converting every conversation into revenue.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">Our story</h2>
              <div className="space-y-4 text-[#64748b] leading-relaxed">
                <p>
                  It started with a simple frustration. A business owner in Dubai was losing clients because
                  his receptionist couldn&apos;t answer calls fast enough. Leads called, got voicemail, and
                  called a competitor instead. The solution seemed obvious — but every tool on the market
                  was either too complex, too expensive, or not built for Arabic-speaking customers.
                </p>
                <p>
                  So we built CallexAI.
                </p>
                <p>
                  We started with a single use case: AI receptionists for clinics. The results were
                  clear. Clinics needed faster intake, better after-hours coverage, and clean summaries
                  that their teams could trust the next morning.
                </p>
                <p>
                  We expanded from there — adding sales agents, support agents, lead qualification,
                  and outbound calling. Today, CallexAI is focused on the workflows that matter most
                  for businesses across the UAE, Saudi Arabia, and the wider GCC.
                </p>
                <p>
                  Our platform is built on the same technology that powers the world&apos;s leading AI
                  companies — but configured, trained, and deployed specifically for the way
                  UAE and GCC businesses operate.
                </p>
              </div>
            </div>

            <div className="space-y-5">
              {/* Stats */}
              <div className="grid grid-cols-2 gap-4">
                {stats.map((s) => (
                  <div key={s.label} className="glass-card rounded-2xl p-5 text-center">
                    <div className="text-3xl font-bold gradient-text mb-1">{s.value}</div>
                    <div className="text-sm text-[#64748b]">{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Mission */}
              <div className="glass-card rounded-2xl p-6 border-l-4 border-[#4f8ef7]">
                <div className="text-xs text-[#4f8ef7] font-semibold uppercase tracking-wider mb-3">Our Mission</div>
                <p className="text-white font-medium leading-relaxed">
                  To help every UAE and GCC business answer every call, capture every lead,
                  and serve every customer — automatically, intelligently, and affordably.
                </p>
              </div>

              {/* Vision */}
              <div className="glass-card rounded-2xl p-6 border-l-4 border-[#8b5cf6]">
                <div className="text-xs text-[#8b5cf6] font-semibold uppercase tracking-wider mb-3">Our Vision</div>
                <p className="text-white font-medium leading-relaxed">
                  A future where every business in the region — from a clinic in Al Ain to a
                  sales team in Riyadh — has access to enterprise-grade AI voice automation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 relative">
        <div className="absolute inset-0 section-glow" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-3">
              What we <span className="gradient-text">believe in</span>
            </h2>
            <p className="text-[#64748b]">The principles that guide every decision we make.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((val) => (
              <div key={val.title} className="glass-card rounded-2xl p-6 hover:border-[#4f8ef7]/25 transition-all duration-300 flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#2563eb]/20 to-[#7c3aed]/20 border border-[#4f8ef7]/15 flex items-center justify-center flex-shrink-0">
                  <val.icon className="w-6 h-6 text-[#4f8ef7]" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white mb-2">{val.title}</h3>
                  <p className="text-sm text-[#64748b] leading-relaxed">{val.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why UAE/GCC */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card rounded-3xl p-8 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-white mb-6">
                  Why we focus on{" "}
                  <span className="gradient-text">UAE & GCC</span>
                </h2>
                <div className="space-y-4 text-[#64748b] leading-relaxed">
                  <p>
                    Most AI voice tools are built for the US or European market. They don&apos;t support Arabic.
                    They don&apos;t understand Gulf business culture. They charge in USD and don&apos;t offer local phone numbers.
                  </p>
                  <p>
                    CallexAI is different. We built this specifically for businesses in the UAE, Saudi Arabia, Qatar,
                    Kuwait, Bahrain, and Oman — with Gulf Arabic as a first-class citizen, not an afterthought.
                  </p>
                  <p>
                    We understand that business here moves at a different pace. Phone relationships matter.
                    Trust matters. Being available — in the right language, at the right time — matters.
                  </p>
                </div>
              </div>
              <div className="space-y-4">
                {[
                  { flag: "🇦🇪", country: "UAE", focus: "Primary market, HQ in Dubai" },
                  { flag: "🇸🇦", country: "Saudi Arabia", focus: "Growing rapidly, full Arabic support" },
                  { flag: "🇶🇦", country: "Qatar", focus: "Active clients in Doha" },
                  { flag: "🇰🇼", country: "Kuwait", focus: "Supported market" },
                  { flag: "🇧🇭", country: "Bahrain", focus: "Supported market" },
                  { flag: "🇴🇲", country: "Oman", focus: "Supported market" },
                ].map((c) => (
                  <div key={c.country} className="flex items-center gap-4 p-3 bg-[#0d1340] rounded-xl border border-[#1e40af]/15">
                    <span className="text-2xl">{c.flag}</span>
                    <div>
                      <div className="text-sm font-semibold text-white">{c.country}</div>
                      <div className="text-xs text-[#475569]">{c.focus}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to work <span className="gradient-text">with us?</span>
          </h2>
          <p className="text-lg text-[#64748b] mb-8">
            Book a free demo and see exactly how CallexAI can transform your business communications.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/demo"
              className="inline-flex items-center justify-center gap-2 px-10 py-5 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#7c3aed] text-white font-bold text-lg shadow-xl shadow-blue-500/25 hover:opacity-90 transition-all"
            >
              Book a Demo
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-10 py-5 rounded-xl border border-[#1e40af]/30 text-white font-semibold text-lg hover:border-[#4f8ef7]/40 hover:bg-[#0d1340] transition-all"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
