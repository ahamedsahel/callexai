import type { Metadata } from "next";
import Link from "next/link";
import {
  Mic, Globe, ArrowRightLeft, Voicemail, FileText, Brain,
  Database, Calendar, Bell, BarChart3, Webhook, Shield,
  Clock, Languages, Phone, Zap, CheckCircle2, Star, ClipboardCheck,
  Settings2, AlertTriangle, LockKeyhole,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Features — CallexAI | Complete AI Voice Agent Platform",
  description:
    "Explore all CallexAI features: inbound & outbound calling, Arabic & English support, CRM integration, calendar booking, call transcripts, AI summaries, analytics, and more.",
};

const featureGroups = [
  {
    category: "Core Calling",
    icon: Phone,
    color: "from-[#2563eb] to-[#1d4ed8]",
    features: [
      {
        icon: Mic,
        title: "Inbound Call Handling",
        description:
          "Your AI agent answers inbound calls quickly, understands caller intent, follows your approved flow, and routes each conversation to the right next step.",
        highlights: ["High-volume call handling", "Low-latency responses", "Custom greeting scripts", "Smart call routing"],
      },
      {
        icon: Phone,
        title: "Outbound Calling",
        description:
          "Launch outbound call campaigns for lead follow-up, appointment reminders, sales outreach, and more. Configure call schedules and retry logic.",
        highlights: ["Bulk outbound campaigns", "Retry & scheduling logic", "Compliance-ready DNC handling", "Campaign analytics"],
      },
      {
        icon: ArrowRightLeft,
        title: "Human Call Transfer",
        description:
          "When a caller needs a human, your AI transfers to the right team member, department, or phone number with the call reason and captured details.",
        highlights: ["Warm & cold transfers", "Context summary for agents", "Transfer to specific extensions", "Fallback routing"],
      },
      {
        icon: Clock,
        title: "Business Hours & After-Hours Routing",
        description:
          "Configure different behaviors for business hours, after hours, weekends, and UAE public holidays. Never leave a caller without a response.",
        highlights: ["UAE holiday awareness", "Custom time zone support", "After-hours AI handling", "Voicemail fallback option"],
      },
    ],
  },
  {
    category: "AI & Language",
    icon: Brain,
    color: "from-[#7c3aed] to-[#6d28d9]",
    features: [
      {
        icon: Languages,
        title: "Arabic & Multi-Language Support",
        description:
          "Your AI agent speaks fluent Arabic (Gulf dialect) and English. Automatically detects the caller's preferred language and responds accordingly.",
        highlights: ["Gulf Arabic dialect", "10+ languages available", "Auto-language detection", "Mixed-language conversations"],
      },
      {
        icon: Globe,
        title: "Voice Selection",
        description:
          "Choose a natural AI voice that fits your brand — male or female, Arabic or English. Custom voice options are available on approved plans.",
        highlights: ["Arabic & English voices", "Custom voice options", "Pitch & speed control", "Gender & accent selection"],
      },
      {
        icon: Brain,
        title: "Knowledge Base",
        description:
          "Upload your FAQs, product documents, service lists, policies, and price lists. Your AI will reference this knowledge to give accurate answers on every call.",
        highlights: ["PDF & document upload", "Website crawl support", "Real-time knowledge updates", "Contextual retrieval"],
      },
      {
        icon: Zap,
        title: "AI Model Selection",
        description:
          "Choose the underlying AI model powering your agent — optimized for different use cases like sales, support, or scheduling.",
        highlights: ["Multiple model options", "Use-case optimization", "Latency vs accuracy tradeoffs", "Model version control"],
      },
    ],
  },
  {
    category: "Operations & Controls",
    icon: Settings2,
    color: "from-[#0f766e] to-[#115e59]",
    features: [
      {
        icon: ClipboardCheck,
        title: "Agent Testing & Approval",
        description:
          "Test your agent before it goes live. Review greetings, answers, escalation rules, and booking flows so your team knows exactly what callers will experience.",
        highlights: ["Sandbox testing", "Call flow review", "Approval checklist", "Go-live readiness"],
      },
      {
        icon: AlertTriangle,
        title: "Fallbacks & Guardrails",
        description:
          "Define what the AI should do when confidence is low, a caller is upset, a topic is sensitive, or a request is outside your approved scope.",
        highlights: ["Low-confidence fallback", "Sensitive-topic routing", "Human escalation", "Blocked-topic rules"],
      },
      {
        icon: LockKeyhole,
        title: "Consent & Disclosure Controls",
        description:
          "Configure recording notices, AI disclosure language, opt-out behavior, and retention rules to match your business policy and local requirements.",
        highlights: ["Recording notice", "AI disclosure script", "Opt-out handling", "Retention settings"],
      },
      {
        icon: Database,
        title: "Field Mapping & Data Quality",
        description:
          "Map caller details, lead scores, appointment data, and outcomes into your CRM fields so your team receives clean records instead of messy notes.",
        highlights: ["CRM field mapping", "Required fields", "Lead scoring", "Duplicate checks"],
      },
    ],
  },
  {
    category: "Analytics & Insights",
    icon: BarChart3,
    color: "from-[#0891b2] to-[#0e7490]",
    features: [
      {
        icon: Voicemail,
        title: "Call Recording",
        description:
          "Every call is recorded securely. Playback any call directly from your dashboard, download recordings, or share them with your team.",
        highlights: ["Automatic recording", "Secure cloud storage", "Playback in dashboard", "Download & share"],
      },
      {
        icon: FileText,
        title: "Call Transcripts",
        description:
          "Every conversation is transcribed word-for-word in real time. Search across all transcripts to find specific calls, questions, or keywords.",
        highlights: ["Real-time transcription", "Speaker identification", "Full-text search", "Export to CSV/PDF"],
      },
      {
        icon: Star,
        title: "AI Call Summaries",
        description:
          "After each call, your AI generates a concise summary: what was discussed, what action was taken, and what the outcome was.",
        highlights: ["3-5 bullet summaries", "Outcome classification", "Action items flagged", "Sent to CRM automatically"],
      },
      {
        icon: BarChart3,
        title: "Analytics Dashboard",
        description:
          "Track call volumes, conversion rates, agent performance, and business outcomes. Filter by agent, date range, outcome, and more.",
        highlights: ["Real-time dashboards", "Conversion funnel views", "Custom date ranges", "Team performance metrics"],
      },
    ],
  },
  {
    category: "Integrations",
    icon: Webhook,
    color: "from-[#059669] to-[#047857]",
    features: [
      {
        icon: Database,
        title: "CRM Integration",
        description:
          "Automatically push call data, leads, and outcomes to your CRM. Supported: HubSpot, Zoho, Salesforce, Pipedrive, and custom systems via API.",
        highlights: ["HubSpot & Zoho native", "Salesforce connector", "Custom CRM via API", "Auto-contact creation"],
      },
      {
        icon: Calendar,
        title: "Calendar Integration",
        description:
          "Book appointments live on calls using real-time availability from Google Calendar or Microsoft Outlook. Confirmations and reminders sent automatically.",
        highlights: ["Google Calendar sync", "Outlook / Office 365", "Real-time availability", "Auto confirmations & reminders"],
      },
      {
        icon: Bell,
        title: "WhatsApp & Email Notifications",
        description:
          "Get instant alerts when a lead qualifies, an appointment is booked, or a call needs attention. Send automated confirmations to callers too.",
        highlights: ["WhatsApp Business API", "Email notifications", "Caller confirmation messages", "Custom notification rules"],
      },
      {
        icon: Webhook,
        title: "API & Webhooks",
        description:
          "Connect CallexAI to any tool in your stack. Our REST API lets you trigger calls, retrieve data, and build custom workflows. Webhooks fire on every event.",
        highlights: ["Full REST API", "Real-time webhooks", "Zapier integration", "Custom workflow triggers"],
      },
    ],
  },
  {
    category: "Security",
    icon: Shield,
    color: "from-[#dc2626] to-[#b91c1c]",
    features: [
      {
        icon: Shield,
        title: "Data Encryption",
        description:
          "Call recordings, transcripts, and customer data are encrypted at rest and in transit, with access controls for your team.",
        highlights: ["Encryption at rest", "Encryption in transit", "Encrypted backups", "Isolated customer data"],
      },
      {
        icon: FileText,
        title: "Compliance & Audit Trails",
        description:
          "Support compliance reviews with audit trails, retention controls, export options, and data deletion workflows.",
        highlights: ["GDPR-ready workflows", "Full audit logs", "Data retention controls", "Export on request"],
      },
    ],
  },
];

export default function FeaturesPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 hero-glow" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#4f8ef7]/25 bg-[#4f8ef7]/10 text-[#4f8ef7] text-xs font-semibold uppercase tracking-wider mb-6">
            Platform Features
          </div>
          <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Every feature your business needs{" "}
            <span className="gradient-text">to automate calls</span>
          </h1>
          <p className="text-xl text-[#64748b] max-w-3xl mx-auto leading-relaxed mb-10">
            CallexAI is a complete AI voice platform — not just a chatbot with a phone number.
            Every feature is designed for real business results.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/demo"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#7c3aed] text-white font-semibold text-lg shadow-xl shadow-blue-500/20 hover:opacity-90 transition-all"
            >
              Book a Demo
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-[#1e40af]/30 text-white font-semibold text-lg hover:border-[#4f8ef7]/40 hover:bg-[#0d1340] transition-all"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* Feature groups */}
      {featureGroups.map((group) => (
        <section key={group.category} className="py-20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-12">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${group.color} flex items-center justify-center`}>
                <group.icon className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white">{group.category}</h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {group.features.map((feature) => (
                <div
                  key={feature.title}
                  className="glass-card rounded-2xl p-6 hover:border-[#4f8ef7]/25 transition-all duration-300"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#2563eb]/20 to-[#7c3aed]/20 border border-[#4f8ef7]/15 flex items-center justify-center flex-shrink-0">
                      <feature.icon className="w-5 h-5 text-[#4f8ef7]" />
                    </div>
                    <h3 className="text-lg font-semibold text-white mt-1">{feature.title}</h3>
                  </div>
                  <p className="text-[#64748b] text-sm leading-relaxed mb-4">{feature.description}</p>
                  <div className="grid grid-cols-2 gap-2">
                    {feature.highlights.map((h) => (
                      <div key={h} className="flex items-center gap-2 text-xs text-[#94a3b8]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#4f8ef7] flex-shrink-0" />
                        {h}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Bottom CTA */}
      <section className="py-24 relative">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            See all features <span className="gradient-text">in action</span>
          </h2>
          <p className="text-lg text-[#64748b] mb-8">
            Book a live demo and we&apos;ll walk you through every feature that matters for your business.
          </p>
          <Link
            href="/demo"
            className="inline-flex items-center gap-2 px-10 py-5 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#7c3aed] text-white font-bold text-lg shadow-xl shadow-blue-500/25 hover:opacity-90 transition-all"
          >
            Book a Free Demo →
          </Link>
        </div>
      </section>
    </div>
  );
}
