import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, X, HelpCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Pricing — CallexAI | Transparent AI Voice Agent Pricing for UAE Businesses",
  description:
    "CallexAI pricing plans starting from AED 499/month. Starter, Growth, Pro, and Enterprise plans for AI voice agents, call minutes, integrations, and support.",
};

const plans = [
  {
    name: "Starter",
    price: "499",
    annualPrice: "399",
    period: "AED/month",
    description: "For small businesses ready to automate their first phone line.",
    cta: "Request Trial Access",
    href: "/demo",
    featured: false,
    badge: null,
    features: {
      agents: "1 AI agent",
      minutes: "500 minutes/month",
      languages: "Arabic & English",
      inbound: true,
      outbound: false,
      humanTransfer: true,
      recording: true,
      transcripts: "Basic transcripts",
      aiSummary: false,
      knowledgeBase: "Up to 5 documents",
      crmIntegration: false,
      calendarIntegration: false,
      whatsapp: false,
      emailNotifications: true,
      analytics: "Basic analytics",
      api: false,
      voiceSelection: "Standard voices",
      support: "Email support",
      sla: "99.5% uptime",
    },
  },
  {
    name: "Growth",
    price: "1,299",
    annualPrice: "1,049",
    period: "AED/month",
    description: "For growing businesses that need more capacity and integrations.",
    cta: "Request Trial Access",
    href: "/demo",
    featured: true,
    badge: "Most Popular",
    features: {
      agents: "3 AI agents",
      minutes: "2,000 minutes/month",
      languages: "Arabic, English + 8 languages",
      inbound: true,
      outbound: true,
      humanTransfer: true,
      recording: true,
      transcripts: "Full transcripts",
      aiSummary: true,
      knowledgeBase: "Up to 25 documents",
      crmIntegration: "HubSpot & Zoho",
      calendarIntegration: "Google & Outlook",
      whatsapp: true,
      emailNotifications: true,
      analytics: "Advanced analytics",
      api: false,
      voiceSelection: "Premium voices",
      support: "Priority email + chat",
      sla: "Priority monitoring",
    },
  },
  {
    name: "Pro",
    price: "2,999",
    annualPrice: "2,399",
    period: "AED/month",
    description: "For high-volume businesses that need full automation and custom integrations.",
    cta: "Get Started",
    href: "/demo",
    featured: false,
    badge: null,
    features: {
      agents: "10 AI agents",
      minutes: "10,000 minutes/month",
      languages: "10+ languages",
      inbound: true,
      outbound: true,
      humanTransfer: true,
      recording: true,
      transcripts: "Full transcripts + search",
      aiSummary: true,
      knowledgeBase: "Unlimited documents",
      crmIntegration: "All major CRMs",
      calendarIntegration: "Google, Outlook + custom",
      whatsapp: true,
      emailNotifications: true,
      analytics: "Full analytics + exports",
      api: "REST API + webhooks",
      voiceSelection: "Custom voice cloning",
      support: "Dedicated account manager",
      sla: "Priority monitoring",
    },
  },
  {
    name: "Enterprise",
    price: "Custom",
    annualPrice: "Custom",
    period: "",
    description: "For enterprises with high volume, custom infrastructure, and compliance requirements.",
    cta: "Contact Sales",
    href: "/contact",
    featured: false,
    badge: null,
    features: {
      agents: "Unlimited agents",
      minutes: "Custom call volume",
      languages: "All languages",
      inbound: true,
      outbound: true,
      humanTransfer: true,
      recording: true,
      transcripts: "Advanced transcripts",
      aiSummary: true,
      knowledgeBase: "Unlimited + custom training",
      crmIntegration: "Any CRM via custom API",
      calendarIntegration: "Any calendar system",
      whatsapp: true,
      emailNotifications: true,
      analytics: "Custom dashboards & BI",
      api: "Full API + SLA-backed",
      voiceSelection: "White-label & custom voices",
      support: "24/7 dedicated support",
      sla: "Custom SLA",
    },
  },
];

const comparisonRows = [
  { label: "AI Agents", key: "agents" },
  { label: "Monthly Minutes", key: "minutes" },
  { label: "Languages", key: "languages" },
  { label: "Inbound Calls", key: "inbound", isBoolean: true },
  { label: "Outbound Campaigns", key: "outbound", isBoolean: true },
  { label: "Human Call Transfer", key: "humanTransfer", isBoolean: true },
  { label: "Call Recording", key: "recording", isBoolean: true },
  { label: "Transcripts", key: "transcripts" },
  { label: "AI Call Summaries", key: "aiSummary", isBoolean: true },
  { label: "Knowledge Base", key: "knowledgeBase" },
  { label: "CRM Integration", key: "crmIntegration" },
  { label: "Calendar Integration", key: "calendarIntegration" },
  { label: "WhatsApp Notifications", key: "whatsapp", isBoolean: true },
  { label: "Email Notifications", key: "emailNotifications", isBoolean: true },
  { label: "Analytics", key: "analytics" },
  { label: "API & Webhooks", key: "api" },
  { label: "Voice Selection", key: "voiceSelection" },
  { label: "Support", key: "support" },
  { label: "SLA", key: "sla" },
];

const addOns = [
  { name: "Extra Minutes", price: "AED 0.75", unit: "per minute", description: "Additional call minutes beyond your plan quota." },
  { name: "Extra AI Agent", price: "AED 299", unit: "per agent/month", description: "Add individual agents without upgrading your plan." },
  { name: "Voice Cloning", price: "AED 499", unit: "one-time", description: "Clone your brand voice for consistent AI identity." },
  { name: "Custom CRM Integration", price: "AED 999", unit: "one-time", description: "Custom connector for your specific CRM system." },
  { name: "Dedicated UAE Number", price: "AED 99", unit: "per number/month", description: "Additional +971 phone numbers for your agents." },
  { name: "WhatsApp Business Setup", price: "AED 199", unit: "one-time", description: "White-label WhatsApp number for notifications." },
];

const faqs = [
  {
    q: "Is there a free trial?",
    a: "Trial access is available for qualified businesses so you can validate voice quality, workflows, and integrations before committing.",
  },
  {
    q: "What happens if I exceed my monthly minutes?",
    a: "Calls continue — you're billed at AED 0.75 per additional minute. We'll notify you before you exceed your limit.",
  },
  {
    q: "Can I change plans at any time?",
    a: "Yes. Upgrade or downgrade at any time. Changes take effect on your next billing cycle.",
  },
  {
    q: "Are prices in AED?",
    a: "Yes. All prices are in UAE Dirhams (AED) and include VAT where applicable.",
  },
  {
    q: "Do you offer annual billing discounts?",
    a: "Yes. Annual billing saves you up to 20% compared to monthly billing.",
  },
  {
    q: "Can I get a custom plan for my business?",
    a: "Absolutely. Contact our sales team for a custom quote tailored to your specific requirements.",
  },
];

type FeatureValue = string | boolean;

function renderValue(value: FeatureValue) {
  if (value === true) return <CheckCircle2 className="w-5 h-5 text-[#4f8ef7] mx-auto" />;
  if (value === false) return <X className="w-4 h-4 text-[#334155] mx-auto" />;
  return <span className="text-xs text-[#94a3b8] text-center block">{value}</span>;
}

export default function PricingPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 hero-glow" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#4f8ef7]/25 bg-[#4f8ef7]/10 text-[#4f8ef7] text-xs font-semibold uppercase tracking-wider mb-6">
            Pricing
          </div>
          <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Simple pricing,{" "}
            <span className="gradient-text">no surprises</span>
          </h1>
          <p className="text-xl text-[#64748b] max-w-2xl mx-auto leading-relaxed mb-6">
            Choose the plan that matches your call volume, integrations, and support needs. Trial access is available for qualified businesses.
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0d1340] border border-[#1e40af]/20 text-sm text-[#94a3b8]">
            💡 Save up to 20% with annual billing
          </div>
        </div>
      </section>

      {/* Pricing cards */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-2xl p-6 border transition-all duration-300 ${
                  plan.featured
                    ? "bg-gradient-to-b from-[#0d1340] to-[#111a52] border-[#4f8ef7]/40 shadow-2xl shadow-blue-500/15"
                    : "glass-card"
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="text-xs font-semibold px-4 py-1.5 rounded-full bg-gradient-to-r from-[#2563eb] to-[#7c3aed] text-white shadow-lg whitespace-nowrap">
                      {plan.badge}
                    </span>
                  </div>
                )}

                <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
                <p className="text-sm text-[#64748b] mb-4 min-h-[3rem]">{plan.description}</p>

                <div className="mb-5">
                  {plan.price === "Custom" ? (
                    <div className="text-3xl font-bold text-white">Custom</div>
                  ) : (
                    <>
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-bold text-white">AED {plan.price}</span>
                        <span className="text-[#64748b] text-sm">/month</span>
                      </div>
                      <div className="text-xs text-[#4f8ef7] mt-1">
                        AED {plan.annualPrice}/mo billed annually
                      </div>
                    </>
                  )}
                </div>

                <Link
                  href={plan.href}
                  className={`block w-full text-center px-6 py-3 rounded-xl font-semibold text-sm transition-all mb-5 ${
                    plan.featured
                      ? "bg-gradient-to-r from-[#2563eb] to-[#7c3aed] text-white shadow-lg shadow-blue-500/25 hover:opacity-90"
                      : "border border-[#1e40af]/30 text-white hover:bg-[#0d1340] hover:border-[#4f8ef7]/30"
                  }`}
                >
                  {plan.cta}
                </Link>

                <div className="space-y-2 text-sm border-t border-[#1e40af]/15 pt-4">
                  {[
                    plan.features.agents,
                    plan.features.minutes,
                    plan.features.languages,
                  ].map((f) => (
                    <div key={f} className="flex items-center gap-2 text-[#94a3b8]">
                      <CheckCircle2 className="w-4 h-4 text-[#4f8ef7] flex-shrink-0" />
                      {f}
                    </div>
                  ))}
                  <div className="flex items-center gap-2 text-[#94a3b8]">
                    <CheckCircle2 className="w-4 h-4 text-[#4f8ef7] flex-shrink-0" />
                    {plan.features.inbound ? "Inbound calls" : "—"}
                  </div>
                  <div className="flex items-center gap-2 text-[#94a3b8]">
                    {plan.features.outbound ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-[#4f8ef7] flex-shrink-0" />
                        Outbound campaigns
                      </>
                    ) : (
                      <>
                        <X className="w-4 h-4 text-[#334155] flex-shrink-0" />
                        <span className="text-[#475569]">Outbound campaigns</span>
                      </>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-[#94a3b8]">
                    {plan.features.crmIntegration ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-[#4f8ef7] flex-shrink-0" />
                        {plan.features.crmIntegration}
                      </>
                    ) : (
                      <>
                        <X className="w-4 h-4 text-[#334155] flex-shrink-0" />
                        <span className="text-[#475569]">CRM integration</span>
                      </>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-[#94a3b8]">
                    {plan.features.api ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-[#4f8ef7] flex-shrink-0" />
                        {plan.features.api}
                      </>
                    ) : (
                      <>
                        <X className="w-4 h-4 text-[#334155] flex-shrink-0" />
                        <span className="text-[#475569]">API access</span>
                      </>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-[#94a3b8]">
                    <CheckCircle2 className="w-4 h-4 text-[#4f8ef7] flex-shrink-0" />
                    {plan.features.support}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full comparison table */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white text-center mb-10">
            Full feature <span className="gradient-text">comparison</span>
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#1e40af]/20">
                  <th className="text-left py-4 px-4 text-sm font-semibold text-[#64748b] w-1/3">Feature</th>
                  {plans.map((p) => (
                    <th key={p.name} className={`py-4 px-4 text-center text-sm font-semibold ${p.featured ? "text-[#4f8ef7]" : "text-white"}`}>
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <tr key={row.key} className={`border-b border-[#1e40af]/10 ${i % 2 === 0 ? "bg-[#0d1340]/20" : ""}`}>
                    <td className="py-3 px-4 text-sm text-[#64748b]">{row.label}</td>
                    {plans.map((p) => {
                      const val = p.features[row.key as keyof typeof p.features];
                      return (
                        <td key={p.name} className="py-3 px-4 text-center">
                          {renderValue(val as FeatureValue)}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-white mb-3">
              Add-ons & <span className="gradient-text">extras</span>
            </h2>
            <p className="text-[#64748b]">Customize your plan with add-ons. Pay only for what you need.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {addOns.map((addon) => (
              <div key={addon.name} className="glass-card rounded-2xl p-5">
                <h3 className="text-base font-semibold text-white mb-1">{addon.name}</h3>
                <p className="text-sm text-[#64748b] mb-3">{addon.description}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-bold gradient-text">{addon.price}</span>
                  <span className="text-xs text-[#475569]">{addon.unit}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white text-center mb-10">
            Pricing <span className="gradient-text">FAQs</span>
          </h2>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <div key={faq.q} className="glass-card rounded-2xl p-5">
                <div className="flex items-start gap-3">
                  <HelpCircle className="w-5 h-5 text-[#4f8ef7] flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-semibold text-white mb-1.5">{faq.q}</h3>
                    <p className="text-sm text-[#64748b] leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Test your <span className="gradient-text">real call flow</span>
          </h2>
          <p className="text-lg text-[#64748b] mb-8">
            Validate voice quality, handoff rules, transcripts, summaries, and integrations before rollout.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/demo"
              className="inline-flex items-center justify-center gap-2 px-10 py-5 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#7c3aed] text-white font-bold text-lg shadow-xl shadow-blue-500/25 hover:opacity-90 transition-all"
            >
              Request Trial Access
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-10 py-5 rounded-xl border border-[#1e40af]/30 text-white font-semibold text-lg hover:border-[#4f8ef7]/40 hover:bg-[#0d1340] transition-all"
            >
              Talk to Sales
            </Link>
          </div>
          <p className="text-sm text-[#475569] mt-6">
            Trial scope depends on your use case, call volume, and integration requirements
          </p>
        </div>
      </section>
    </div>
  );
}
