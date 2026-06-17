import type { Metadata } from "next";
import Link from "next/link";
import {
  Phone, TrendingUp, HeadphonesIcon, Star, CalendarCheck,
  Users, RotateCcw, Moon, CheckCircle2, ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Solutions — CallexAI | AI Receptionist, Sales Agent, Support & More",
  description:
    "Discover CallexAI solutions: AI receptionist, outbound sales agent, customer support agent, lead qualification, appointment booking, candidate screening, and after-hours support.",
};

const solutions = [
  {
    id: "receptionist",
    icon: Phone,
    title: "AI Receptionist",
    badge: "Most Popular",
    tagline: "Your business is always open",
    description:
      "Deploy an AI receptionist that greets every caller professionally, answers frequently asked questions, captures caller details, and routes calls to the right person or team — 24 hours a day, 7 days a week.",
    usedBy: "Clinics, law firms, real estate agencies, professional services",
    outcomes: [
      "Reduced missed calls during business hours and after hours",
      "Consistent, professional greeting on every call",
      "Instant answers to common questions (hours, prices, directions)",
      "Caller details captured and synced to your CRM",
      "Seamless human transfer when needed",
    ],
    setup: "Configure your greeting, FAQs, and routing rules. Go live in 15 minutes.",
    color: "from-[#2563eb] to-[#1d4ed8]",
  },
  {
    id: "sales",
    icon: TrendingUp,
    title: "Sales Call Agent",
    badge: null,
    tagline: "Scale your outreach without scaling your team",
    description:
      "Launch outbound sales campaigns with an AI agent that calls your prospects, delivers personalized pitches, handles objections, and passes warm leads directly to your closers.",
    usedBy: "Sales teams, real estate companies, training institutes, financial services",
    outcomes: [
      "Increase outbound reach without adding manual calling work",
      "Consistent pitch delivery on every call",
      "Objection handling scripts that convert",
      "Warm lead handoff with full call context",
      "Campaign analytics and conversion tracking",
    ],
    setup: "Upload your lead list, set your script, and launch your campaign.",
    color: "from-[#7c3aed] to-[#6d28d9]",
  },
  {
    id: "support",
    icon: HeadphonesIcon,
    title: "Customer Support Agent",
    badge: null,
    tagline: "Resolve more issues, faster",
    description:
      "Handle common support requests automatically. Your AI answers product questions, checks order status, processes basic requests, and escalates complex cases to your human team.",
    usedBy: "E-commerce, telecom, utilities, retail, SaaS companies",
    outcomes: [
      "Deflect repetitive support calls with knowledge-base answers",
      "24/7 support without staffing costs",
      "Consistent answers from your knowledge base",
      "Smart escalation for complex cases",
      "CSAT tracking and call outcome analytics",
    ],
    setup: "Connect your product knowledge base and configure escalation rules.",
    color: "from-[#0891b2] to-[#0e7490]",
  },
  {
    id: "leads",
    icon: Star,
    title: "Lead Qualification Agent",
    badge: null,
    tagline: "Only talk to leads worth your time",
    description:
      "Your AI agent asks the right discovery questions, scores leads based on your criteria, and routes only qualified prospects to your sales team — so your team spends time closing, not qualifying.",
    usedBy: "Real estate, financial services, recruitment agencies, high-ticket B2B",
    outcomes: [
      "Qualification at scale for inbound and outbound lead lists",
      "Customizable scoring criteria per your sales process",
      "Hot leads routed to sales with call context",
      "Cold leads nurtured with automated follow-up",
      "Full call recordings and summaries for review",
    ],
    setup: "Define your qualification criteria and let your AI do the rest.",
    color: "from-[#d97706] to-[#b45309]",
  },
  {
    id: "booking",
    icon: CalendarCheck,
    title: "Appointment Booking Agent",
    badge: null,
    tagline: "Fill your calendar automatically",
    description:
      "Your AI checks real-time availability, offers time slots, confirms bookings, and sends reminders — all during the call. Reduce no-shows and manual scheduling work.",
    usedBy: "Clinics, consultants, beauty salons, legal firms, training institutes",
    outcomes: [
      "Book appointments 24/7 without staff involvement",
      "Real-time availability from Google Calendar or Outlook",
      "Automated confirmation and reminder messages",
      "Rescheduling and cancellation handling",
      "No-show reduction with SMS/WhatsApp reminders",
    ],
    setup: "Connect your calendar and define your booking rules. Done.",
    color: "from-[#059669] to-[#047857]",
  },
  {
    id: "hr",
    icon: Users,
    title: "Candidate Screening Agent",
    badge: "Popular for HR",
    tagline: "Screen more candidates, hire faster",
    description:
      "Your AI conducts structured phone screenings, assesses qualifications, and shortlists candidates — so your HR team spends time with people who actually fit the role.",
    usedBy: "HR consulting firms, recruitment agencies, corporate HR departments",
    outcomes: [
      "Screen more candidates with a consistent first-round process",
      "Consistent screening questions across all candidates",
      "Automatic shortlisting based on your criteria",
      "Full transcripts and AI summaries for every screening",
      "Candidates scheduled for interviews automatically",
    ],
    setup: "Define your screening questions and qualification criteria.",
    color: "from-[#7c3aed] to-[#4f46e5]",
  },
  {
    id: "followup",
    icon: RotateCcw,
    title: "Follow-Up Call Agent",
    badge: null,
    tagline: "Turn cold leads into warm conversations",
    description:
      "Automatically follow up with prospects who didn't respond, customers who went quiet, or leads who showed interest but didn't convert. Re-engage at scale.",
    usedBy: "Sales teams, real estate, financial services, subscription businesses",
    outcomes: [
      "Re-engage leads who went cold automatically",
      "Scheduled follow-up at optimal times",
      "Multiple touchpoints without manual effort",
      "Re-engaged leads routed to your team with clear next steps",
      "Full analytics on re-engagement rates",
    ],
    setup: "Configure follow-up sequences and connect your lead list.",
    color: "from-[#2563eb] to-[#7c3aed]",
  },
  {
    id: "afterhours",
    icon: Moon,
    title: "After-Hours Support Agent",
    badge: null,
    tagline: "Never miss a late-night opportunity",
    description:
      "When your office is closed, your AI keeps working. It answers calls, captures inquiries, books callbacks for the next business day, and sends your team a full summary in the morning.",
    usedBy: "All businesses that receive calls outside 9–6 hours",
    outcomes: [
      "Reduced missed calls after business hours",
      "Callbacks scheduled for the next day automatically",
      "Morning summary of all overnight inquiries",
      "Emergency escalation for urgent calls",
      "Caller expectations managed professionally",
    ],
    setup: "Set your after-hours message, escalation rules, and callback schedule.",
    color: "from-[#1e293b] to-[#0f172a]",
  },
];

export default function SolutionsPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 hero-glow" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#4f8ef7]/25 bg-[#4f8ef7]/10 text-[#4f8ef7] text-xs font-semibold uppercase tracking-wider mb-6">
            Solutions
          </div>
          <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            AI voice agents for{" "}
            <span className="gradient-text">every business need</span>
          </h1>
          <p className="text-xl text-[#64748b] max-w-3xl mx-auto leading-relaxed">
            One platform. Eight specialized AI agents. Deploy the right agent for every stage of your customer journey.
          </p>
        </div>
      </section>

      {/* Solutions list */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {solutions.map((solution, i) => (
            <div
              key={solution.id}
              id={solution.id}
              className={`glass-card rounded-3xl p-8 hover:border-[#4f8ef7]/25 transition-all duration-300 ${
                i % 2 === 0 ? "" : "lg:flex-row-reverse"
              }`}
            >
              <div className="flex flex-col lg:flex-row gap-8">
                {/* Left */}
                <div className="lg:w-5/12">
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${solution.color} flex items-center justify-center`}>
                      <solution.icon className="w-6 h-6 text-white" />
                    </div>
                    {solution.badge && (
                      <span className="text-xs font-semibold px-3 py-1 rounded-full bg-gradient-to-r from-[#2563eb] to-[#7c3aed] text-white">
                        {solution.badge}
                      </span>
                    )}
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-2">{solution.title}</h2>
                  <p className="text-[#4f8ef7] font-medium text-sm mb-4">{solution.tagline}</p>
                  <p className="text-[#64748b] leading-relaxed mb-4">{solution.description}</p>
                  <p className="text-xs text-[#475569] mb-5">
                    <span className="text-[#64748b] font-medium">Used by: </span>{solution.usedBy}
                  </p>
                  <div className="p-3 rounded-xl bg-[#0d1340] border border-[#1e40af]/20 mb-5">
                    <p className="text-xs text-[#4f8ef7] font-medium mb-1">Setup:</p>
                    <p className="text-xs text-[#64748b]">{solution.setup}</p>
                  </div>
                  <Link
                    href="/demo"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#7c3aed] text-white font-semibold text-sm shadow-lg shadow-blue-500/20 hover:opacity-90 transition-all"
                  >
                    See {solution.title} Demo
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Right: outcomes */}
                <div className="lg:w-7/12">
                  <h3 className="text-sm font-semibold text-[#94a3b8] uppercase tracking-wider mb-4">
                    What you get
                  </h3>
                  <div className="space-y-3">
                    {solution.outcomes.map((outcome) => (
                      <div key={outcome} className="flex items-start gap-3 p-4 bg-[#0d1340] rounded-xl border border-[#1e40af]/15">
                        <CheckCircle2 className="w-5 h-5 text-[#4f8ef7] mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-[#94a3b8]">{outcome}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Not sure which solution <span className="gradient-text">fits your business?</span>
          </h2>
          <p className="text-lg text-[#64748b] mb-8">
            Book a free consultation and our team will recommend the right agent configuration for your industry and use case.
          </p>
          <Link
            href="/demo"
            className="inline-flex items-center gap-2 px-10 py-5 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#7c3aed] text-white font-bold text-lg shadow-xl shadow-blue-500/25 hover:opacity-90 transition-all"
          >
            Book a Free Consultation →
          </Link>
        </div>
      </section>
    </div>
  );
}
