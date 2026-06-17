import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service — CallexAI",
  description:
    "CallexAI terms covering acceptable use, customer responsibilities, AI voice agent setup, billing, and service limitations.",
};

const sections = [
  {
    title: "Service scope",
    body: "CallexAI provides AI voice-agent software, call automation workflows, integrations, transcripts, summaries, and related onboarding or support services based on the selected plan.",
  },
  {
    title: "Customer responsibilities",
    body: "Customers are responsible for providing accurate business information, reviewing agent responses before launch, configuring consent notices, and ensuring their call campaigns comply with applicable laws.",
  },
  {
    title: "Acceptable use",
    body: "The service may not be used for spam, fraud, harassment, illegal robocalling, deceptive impersonation, emergency-only workflows, or collecting sensitive data without a lawful basis.",
  },
  {
    title: "AI limitations",
    body: "AI responses can be incorrect or incomplete. Customers should use guardrails, fallback rules, testing, and human escalation for high-risk or regulated conversations.",
  },
  {
    title: "Billing and plan changes",
    body: "Published plan pricing covers the listed agents, minutes, support, and features. Custom integrations, high-volume telephony, or enterprise reviews may require a separate quote.",
  },
];

export default function TermsPage() {
  return (
    <div className="pt-20">
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 hero-glow" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#4f8ef7]/25 bg-[#4f8ef7]/10 text-[#4f8ef7] text-xs font-semibold uppercase tracking-wider mb-6">
            Legal
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Terms of Service
          </h1>
          <p className="text-lg text-[#64748b] leading-relaxed">
            These terms summarize how CallexAI should be used. A signed order
            form or service agreement may include additional terms for custom
            deployments.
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
            For commercial terms, contact{" "}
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
