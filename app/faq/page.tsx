import type { Metadata } from "next";
import Link from "next/link";
import { HelpCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "FAQ — CallexAI | Frequently Asked Questions About AI Voice Agents",
  description:
    "Find answers to common questions about CallexAI: setup, Arabic support, integrations, pricing, security, human transfer, and more. All you need to know before getting started.",
};

const faqCategories = [
  {
    category: "Getting Started",
    questions: [
      {
        q: "Do I need technical knowledge to set up CallexAI?",
        a: "No technical knowledge is required. Our step-by-step setup wizard guides you through the entire process — from creating your agent to going live with a phone number. Most businesses are fully live within 30 minutes. If you need help, our team provides free onboarding support.",
      },
      {
        q: "How quickly can I go live?",
        a: "A simple AI Receptionist can usually be configured the same day. Before going live, we recommend testing the greeting, FAQs, transfer rules, and fallback behavior. More complex setups such as custom CRM integration, multiple agents, and advanced routing typically take 1–3 business days.",
      },
      {
        q: "Do I get a UAE phone number?",
        a: "Yes. We provide UAE (+971) local phone numbers for your AI agents. You can have a Dubai landline number, a mobile number, or port your existing business phone number to CallexAI. Numbers from other GCC countries are also available.",
      },
      {
        q: "Is there a free trial?",
        a: "Yes. Trial access is available for qualified businesses so you can test call flows, voice quality, transcripts, summaries, and integrations before committing to a paid plan.",
      },
      {
        q: "Can I use CallexAI with my existing phone number?",
        a: "Yes. If you'd like to keep your existing business phone number, we can port it to CallexAI. This process typically takes 3–7 business days. You can also add a second number and forward calls to it.",
      },
    ],
  },
  {
    category: "AI & Language",
    questions: [
      {
        q: "Can the AI speak in Arabic?",
        a: "Yes. Arabic is a first-class language on CallexAI — not an afterthought. Our agents speak Gulf Arabic fluently, including natural idioms and regional expressions. We also support Modern Standard Arabic (Fusha) if preferred. The agent can detect the caller's language automatically and switch seamlessly.",
      },
      {
        q: "How natural does the AI voice sound?",
        a: "The voice is designed to sound natural and professional, with multiple male and female options for Arabic and English. We still recommend transparent disclosure where appropriate, because trust matters more than pretending the caller is speaking to a human.",
      },
      {
        q: "Can I upload my own knowledge base?",
        a: "Yes. You can upload PDFs, Word documents, and text files containing your FAQs, product information, service lists, pricing, and policies. Your AI agent will reference this knowledge to give accurate, specific answers to caller questions. You can update the knowledge base at any time.",
      },
      {
        q: "How does the AI handle questions it doesn't know the answer to?",
        a: "Your AI is configured with fallback behavior for unknown questions. By default, it politely tells the caller it doesn't have that specific information and offers to transfer them to a human, take a message, or schedule a callback. You can fully customize this behavior.",
      },
      {
        q: "Can the AI handle different dialects of Arabic?",
        a: "Yes. Our system is trained on Gulf Arabic (UAE, Saudi Arabia, Qatar, Kuwait, Bahrain, Oman) as the primary dialect. It also understands Egyptian, Levantine, and other Arabic dialects to varying degrees. For businesses targeting a specific region, we can tune the model accordingly.",
      },
    ],
  },
  {
    category: "Call Handling",
    questions: [
      {
        q: "What happens if a caller needs to speak to a human?",
        a: "Your AI can transfer calls to a human at any time during the conversation. You configure specific transfer conditions (e.g., caller asks for a manager, specific keywords, certain call types) and target numbers or extensions. The AI can provide a brief summary to the receiving agent before the transfer completes. Human fallback is always available.",
      },
      {
        q: "Can CallexAI handle multiple calls at the same time?",
        a: "Yes. CallexAI can handle multiple concurrent calls, unlike a single receptionist. Exact capacity depends on your plan, phone setup, and fair-use limits, and we size this during onboarding for high-volume teams.",
      },
      {
        q: "Can I set different behaviors for business hours vs. after hours?",
        a: "Yes. You can configure different greeting scripts, routing rules, and fallback behaviors for business hours, after hours, weekends, and UAE public holidays. For example, during business hours the AI qualifies leads and transfers hot ones to sales; after hours it captures details and schedules a callback.",
      },
      {
        q: "Can CallexAI make outbound calls?",
        a: "Yes. CallexAI supports outbound calling on the Growth and Pro plans. You can upload a list of contacts and launch an outbound campaign for lead follow-up, appointment reminders, survey calls, or sales outreach. You can set call schedules, retry logic, and campaign analytics.",
      },
      {
        q: "Will callers know they're speaking to an AI?",
        a: "You can configure your agent to introduce itself however you like. Some businesses prefer transparency ('Hi, I'm Layla, your AI assistant') while others prefer a branded persona without specifying AI. In many regions, disclosure is a best practice and we recommend being transparent with callers.",
      },
    ],
  },
  {
    category: "Integrations",
    questions: [
      {
        q: "Which CRM systems does CallexAI integrate with?",
        a: "We support integrations with HubSpot, Zoho CRM, Salesforce, Pipedrive, Freshsales, and custom systems through API and webhooks. During setup, we map fields such as caller name, phone number, lead score, appointment time, transcript link, and call outcome into your CRM.",
      },
      {
        q: "Can CallexAI book appointments directly into my calendar?",
        a: "Yes. Our calendar integration connects to Google Calendar and Microsoft Outlook (Office 365). During a call, your AI checks real-time availability, offers open slots, confirms bookings, and sends calendar invites and confirmation messages to both parties.",
      },
      {
        q: "Does CallexAI send WhatsApp notifications?",
        a: "Yes. You can configure WhatsApp notifications for lead captures, appointment bookings, call summaries, and escalations. We use the official WhatsApp Business API. You can also configure automated WhatsApp messages to callers after a call (e.g., booking confirmation, follow-up link).",
      },
      {
        q: "Does CallexAI have an API?",
        a: "Yes. Our REST API is available on the Pro and Enterprise plans. You can use it to trigger outbound calls, retrieve call data, access transcripts, and build custom workflows. We also provide real-time webhooks that fire on every call event.",
      },
    ],
  },
  {
    category: "Pricing & Billing",
    questions: [
      {
        q: "What happens if I exceed my monthly minutes?",
        a: "Your AI agent continues operating without interruption. Additional minutes beyond your plan quota are billed at AED 0.75 per minute. We send you a notification email before you reach your limit so there are no surprises.",
      },
      {
        q: "Can I upgrade or downgrade my plan?",
        a: "Yes. You can change your plan at any time from your account settings. Upgrades take effect immediately. Downgrades take effect at the start of your next billing cycle. There are no penalties for changing plans.",
      },
      {
        q: "Is annual billing available?",
        a: "Yes. Annual billing saves you up to 20% compared to monthly billing. You pay for 12 months upfront at a discounted rate. Annual plans can be cancelled for a prorated refund of the unused months.",
      },
      {
        q: "Are there any setup fees?",
        a: "Standard onboarding is included for published plans. Some custom projects, such as complex CRM work, dedicated telephony configuration, or enterprise security reviews, may require a scoped implementation fee that is agreed before work starts.",
      },
    ],
  },
  {
    category: "Security & Privacy",
    questions: [
      {
        q: "How is my call data stored and protected?",
        a: "Call recordings, transcripts, and customer data are encrypted at rest and in transit. Access is controlled by account permissions, important actions are logged, and retention settings can be configured around your business policy.",
      },
      {
        q: "Do you sell or share my data?",
        a: "Never. Your call data, customer information, and business data belong to you. We do not sell, rent, or share your data with third parties. We do not train our AI models on your data without explicit written consent.",
      },
      {
        q: "Is CallexAI GDPR compliant?",
        a: "CallexAI is designed with GDPR-ready workflows such as retention controls, export support, deletion requests, and data processing agreements. Compliance obligations can vary by industry and country, so regulated teams should review their final setup with their legal or compliance advisor.",
      },
      {
        q: "Can I delete my data?",
        a: "Yes. You can delete individual call recordings, transcripts, and contact data from your dashboard at any time. If you cancel your account, you can request a full data export before deletion, and all your data is permanently deleted within 30 days.",
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 hero-glow" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#4f8ef7]/25 bg-[#4f8ef7]/10 text-[#4f8ef7] text-xs font-semibold uppercase tracking-wider mb-6">
            FAQ
          </div>
          <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Frequently asked{" "}
            <span className="gradient-text">questions</span>
          </h1>
          <p className="text-xl text-[#64748b] max-w-2xl mx-auto">
            Everything you need to know about CallexAI, AI voice agents, and getting started.
          </p>
        </div>
      </section>

      {/* Quick nav */}
      <section className="py-6 sticky top-16 z-30 bg-[#05071a]/95 backdrop-blur-xl border-b border-[#1e40af]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {faqCategories.map((cat) => (
              <a
                key={cat.category}
                href={`#${cat.category.toLowerCase().replace(/ /g, "-")}`}
                className="px-3 py-1.5 rounded-lg text-xs font-medium text-[#94a3b8] hover:text-white hover:bg-[#0d1340] border border-[#1e40af]/20 transition-all"
              >
                {cat.category}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ categories */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {faqCategories.map((cat) => (
            <div key={cat.category} id={cat.category.toLowerCase().replace(/ /g, "-")}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#2563eb] to-[#7c3aed] flex items-center justify-center">
                  <HelpCircle className="w-4 h-4 text-white" />
                </div>
                <h2 className="text-xl font-bold text-white">{cat.category}</h2>
              </div>

              <div className="space-y-3">
                {cat.questions.map((item) => (
                  <details
                    key={item.q}
                    className="glass-card rounded-2xl group open:border-[#4f8ef7]/25"
                  >
                    <summary className="px-5 py-4 cursor-pointer flex items-center justify-between gap-4 list-none">
                      <span className="text-sm font-semibold text-white">{item.q}</span>
                      <span className="w-5 h-5 rounded-full border border-[#1e40af]/30 flex items-center justify-center text-[#64748b] group-open:text-[#4f8ef7] group-open:border-[#4f8ef7]/40 flex-shrink-0 text-xs font-bold transition-colors">
                        +
                      </span>
                    </summary>
                    <div className="px-5 pb-4">
                      <p className="text-sm text-[#64748b] leading-relaxed">{item.a}</p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Still have questions */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="glass-card rounded-3xl p-10">
            <h2 className="text-3xl font-bold text-white mb-4">
              Still have a question?
            </h2>
            <p className="text-[#64748b] mb-8">
              Our team is here to help. Get in touch and we&apos;ll answer your question within 1 business day.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/demo"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#7c3aed] text-white font-bold text-base shadow-xl shadow-blue-500/25 hover:opacity-90 transition-all"
              >
                Book a Demo
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border border-[#1e40af]/30 text-white font-semibold text-base hover:border-[#4f8ef7]/40 hover:bg-[#0d1340] transition-all"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
