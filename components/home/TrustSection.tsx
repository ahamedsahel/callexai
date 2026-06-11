import { Lock, Shield, EyeOff, Server, FileCheck, UserCheck } from "lucide-react";

const trustItems = [
  {
    icon: Lock,
    title: "End-to-End Encryption",
    description: "All call recordings, transcripts, and data are encrypted at rest and in transit using AES-256.",
  },
  {
    icon: Shield,
    title: "GDPR-Ready",
    description: "Compliant data handling, clear retention policies, and the ability to delete data on request.",
  },
  {
    icon: EyeOff,
    title: "No Data Selling",
    description: "Your call data belongs to you. We never sell, share, or train models on your data without consent.",
  },
  {
    icon: Server,
    title: "99.9% Uptime SLA",
    description: "Redundant infrastructure ensures your AI agent is always available, even during peak hours.",
  },
  {
    icon: FileCheck,
    title: "Full Audit Trails",
    description: "Every action, call, and data change is logged. Full transparency for compliance and review.",
  },
  {
    icon: UserCheck,
    title: "Human Fallback Always Available",
    description: "Your AI never leaves a caller stranded. Human transfer is always one step away.",
  },
];

export function TrustSection() {
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#080c2a]/50 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-green-400/25 bg-green-400/10 text-green-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Security & Trust
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Your data is{" "}
            <span className="gradient-text">safe with us</span>
          </h2>
          <p className="text-lg text-[#64748b] max-w-2xl mx-auto">
            Built for businesses that take security seriously. Enterprise-grade protection for every call and every conversation.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {trustItems.map((item) => (
            <div
              key={item.title}
              className="glass-card rounded-2xl p-5 hover:border-green-400/20 transition-all duration-300 flex items-start gap-4"
            >
              <div className="w-11 h-11 rounded-xl bg-green-400/10 border border-green-400/20 flex items-center justify-center flex-shrink-0">
                <item.icon className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white mb-1.5">{item.title}</h3>
                <p className="text-xs text-[#64748b] leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
