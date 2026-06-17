import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — CallexAI",
  description:
    "CallexAI privacy policy covering call recordings, transcripts, customer data, retention, and data requests.",
};

const sections = [
  {
    title: "Information we collect",
    body: "CallexAI may process contact details, business information, call recordings, call transcripts, AI summaries, appointment details, lead qualification answers, and integration data required to provide the service.",
  },
  {
    title: "How we use data",
    body: "We use data to operate AI voice agents, route calls, generate transcripts and summaries, sync records to connected tools, provide support, improve reliability, and maintain security logs.",
  },
  {
    title: "Recordings and consent",
    body: "Businesses using CallexAI are responsible for configuring recording notices, AI disclosure language, and caller consent flows that match their industry and local requirements.",
  },
  {
    title: "Retention and deletion",
    body: "Retention settings can be configured based on the plan and setup. Customers may request exports or deletion of account data, subject to legal, billing, and security obligations.",
  },
  {
    title: "Data sharing",
    body: "We do not sell customer data. Data may be shared with approved subprocessors, telephony providers, hosting providers, and connected integrations only as needed to provide the service.",
  },
];

export default function PrivacyPage() {
  return (
    <div className="pt-20">
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 hero-glow" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#4f8ef7]/25 bg-[#4f8ef7]/10 text-[#4f8ef7] text-xs font-semibold uppercase tracking-wider mb-6">
            Legal
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Privacy Policy
          </h1>
          <p className="text-lg text-[#64748b] leading-relaxed">
            This page explains how CallexAI handles business, caller, and call
            data. It is a practical summary for customers evaluating the
            platform and should be reviewed with your legal advisor for
            regulated use cases.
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
            Questions? Contact us at{" "}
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
