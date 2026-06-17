import { CheckCircle2, Phone, Bot, Calendar, Users } from "lucide-react";
import Link from "next/link";

const solutions = [
  {
    icon: Phone,
    title: "Answer Every Call",
    description: "Your AI agent answers quickly, captures caller intent, and routes each conversation based on your rules.",
  },
  {
    icon: Bot,
    title: "Qualify Every Lead",
    description: "Ask the right questions, capture key information, and route hot leads straight to your sales team.",
  },
  {
    icon: Calendar,
    title: "Book Appointments",
    description: "Connect to Google Calendar or Outlook and schedule meetings in real time, right on the call.",
  },
  {
    icon: Users,
    title: "Transfer to Humans",
    description: "When a conversation needs a human touch, your AI hands off with the caller context and next step.",
  },
];

export function SolutionSection() {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#4f8ef7]/25 bg-[#4f8ef7]/10 text-[#4f8ef7] text-xs font-semibold uppercase tracking-wider mb-6">
              The Solution
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
              One AI agent handles{" "}
              <span className="gradient-text">everything your receptionist does</span>{" "}
              — and more
            </h2>
            <p className="text-lg text-[#64748b] leading-relaxed mb-8">
              CallexAI deploys intelligent voice agents that answer calls in seconds,
              speak naturally in Arabic and English, understand your business,
              and take action — 24 hours a day, 7 days a week.
            </p>

            <div className="space-y-4 mb-8">
              {[
                "Works 24/7 including weekends and public holidays",
                "Handles multiple simultaneous calls based on your plan",
                "Speaks Arabic and English, with other languages available",
                "Integrates with your existing CRM and calendar",
                "Keeps recordings, summaries, and outcomes in one dashboard",
              ].map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#4f8ef7] mt-0.5 flex-shrink-0" />
                  <span className="text-[#94a3b8]">{point}</span>
                </div>
              ))}
            </div>

            <Link
              href="/demo"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#7c3aed] text-white font-semibold text-lg shadow-lg shadow-blue-500/20 hover:opacity-90 transition-all"
            >
              See It In Action
            </Link>
          </div>

          {/* Right: Solution cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {solutions.map((s) => (
              <div
                key={s.title}
                className="glass-card rounded-2xl p-5 hover:border-[#4f8ef7]/30 transition-all duration-300 group"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#2563eb]/20 to-[#7c3aed]/20 border border-[#4f8ef7]/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <s.icon className="w-5 h-5 text-[#4f8ef7]" />
                </div>
                <h3 className="text-base font-semibold text-white mb-2">{s.title}</h3>
                <p className="text-sm text-[#64748b] leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
