import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Security — CallexAI",
  description:
    "CallexAI security overview for call data, access controls, retention, audit logs, integrations, and human fallback.",
};

const sections = [
  {
    title: "Data protection",
    body: "Call recordings, transcripts, summaries, and caller details are protected with encryption in transit and at rest, plus account-level access controls.",
  },
  {
    title: "Access controls",
    body: "Team access should be limited by role. Operational actions such as configuration changes, data exports, and deletion requests can be reviewed through audit logs where available.",
  },
  {
    title: "Retention controls",
    body: "Retention periods should match your business and compliance needs. CallexAI supports retention planning for recordings, transcripts, summaries, and exported data.",
  },
  {
    title: "Safe AI operations",
    body: "Agents should be tested before launch and configured with fallback rules for low-confidence answers, sensitive topics, angry callers, and human escalation.",
  },
  {
    title: "Integration security",
    body: "Connected CRMs, calendars, WhatsApp, and webhooks should use least-privilege credentials and scoped permissions wherever possible.",
  },
];

export default function SecurityPage() {
  return (
    <div className="pt-20">
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 hero-glow" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-green-400/25 bg-green-400/10 text-green-400 text-xs font-semibold uppercase tracking-wider mb-6">
            Security
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Security Overview
          </h1>
          <p className="text-lg text-[#64748b] leading-relaxed">
            CallexAI is designed for business call workflows where privacy,
            reliability, and human fallback matter. Final controls depend on
            your plan, integrations, and deployment requirements.
          </p>
        </div>
      </section>

      <section className="pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          {sections.map((section) => (
            <div key={section.title} className="glass-card rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-white mb-2">{section.title}</h2>
              <p className="text-sm text-[#64748b] leading-relaxed">{section.body}</p>
            </div>
          ))}
          <div className="text-sm text-[#64748b]">
            Security questions? Email{" "}
            <Link href="mailto:suhailasahal73@gmail.com" className="text-[#4f8ef7] hover:text-white">
              suhailasahal73@gmail.com
            </Link>
            .
          </div>
        </div>
      </section>
    </div>
  );
}
