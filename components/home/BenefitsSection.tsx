import { TrendingUp, Clock, DollarSign, Shield, Zap, Globe } from "lucide-react";

const benefits = [
  {
    icon: TrendingUp,
    title: "More revenue, fewer missed opportunities",
    description:
      "Every call is answered. Every lead is captured. Every appointment is confirmed. Stop losing business to unanswered phones.",
    metric: "3x",
    metricLabel: "more leads captured",
  },
  {
    icon: Clock,
    title: "Save 20+ hours per week",
    description:
      "Stop your team from spending hours on phone tag, data entry, and follow-up calls. Let your AI handle the repetitive work.",
    metric: "20h",
    metricLabel: "saved per week",
  },
  {
    icon: DollarSign,
    title: "Cut receptionist costs by 80%",
    description:
      "A CallexAI agent costs a fraction of a full-time employee — and never calls in sick, takes a break, or goes home at 5 PM.",
    metric: "80%",
    metricLabel: "cost reduction",
  },
  {
    icon: Zap,
    title: "Instant, consistent responses",
    description:
      "Your AI agent responds in under 1 second, every time. No hold music. No 'let me check'. Just fast, accurate answers.",
    metric: "< 1s",
    metricLabel: "response time",
  },
  {
    icon: Globe,
    title: "Serve customers in their language",
    description:
      "Arabic-first support for your GCC customers. Automatically detect the caller's language and respond accordingly.",
    metric: "10+",
    metricLabel: "languages supported",
  },
  {
    icon: Shield,
    title: "Enterprise-grade security",
    description:
      "All calls encrypted at rest and in transit. GDPR-ready data handling. Role-based access control for your team.",
    metric: "256-bit",
    metricLabel: "AES encryption",
  },
];

export function BenefitsSection() {
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 section-glow" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#4f8ef7]/25 bg-[#4f8ef7]/10 text-[#4f8ef7] text-xs font-semibold uppercase tracking-wider mb-4">
            Benefits
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Real results for{" "}
            <span className="gradient-text">real businesses</span>
          </h2>
          <p className="text-lg text-[#64748b] max-w-2xl mx-auto">
            CallexAI isn't just an automation tool — it's a revenue engine that works around the clock.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="glass-card rounded-2xl p-6 hover:border-[#4f8ef7]/25 transition-all duration-300 group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#2563eb]/20 to-[#7c3aed]/20 border border-[#4f8ef7]/15 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <benefit.icon className="w-6 h-6 text-[#4f8ef7]" />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold gradient-text">{benefit.metric}</div>
                  <div className="text-xs text-[#475569]">{benefit.metricLabel}</div>
                </div>
              </div>
              <h3 className="text-base font-semibold text-white mb-2">{benefit.title}</h3>
              <p className="text-sm text-[#64748b] leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
