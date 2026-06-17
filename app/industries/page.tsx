import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Industries — CallexAI | AI Voice Agents for UAE & GCC Businesses",
  description:
    "CallexAI serves clinics, real estate, HR & recruitment, legal firms, training institutes, professional services, maintenance, e-commerce, and sales teams across the UAE & GCC.",
};

const industries = [
  {
    emoji: "🏥",
    name: "Clinics & Healthcare",
    description:
      "Patients expect fast, compassionate responses. Your AI receptionist answers calls 24/7, books appointments, answers FAQs about services, and handles prescription inquiry routing — all in Arabic and English.",
    useCases: [
      "Book & confirm patient appointments",
      "Answer questions about clinic hours, doctors, and services",
      "Prescription refill request intake",
      "Insurance pre-authorization intake calls",
      "Post-visit follow-up calls",
    ],
    pain: "Overloaded front desk staff, missed appointment calls, patients going to competitors.",
    result: "Designed to reduce missed appointment calls, speed up intake, and keep patient follow-up organized.",
    href: "/demo",
  },
  {
    emoji: "🏘️",
    name: "Real Estate",
    description:
      "Every missed call is a missed deal. Your AI qualifies buyers and tenants, schedules property viewings, and passes hot leads directly to your agents — even at 10 PM.",
    useCases: [
      "Qualify buyers and renters on first call",
      "Schedule property viewings automatically",
      "Answer questions about listings, pricing, and locations",
      "Follow up with leads who didn't respond",
      "Developer project inquiry handling",
    ],
    pain: "Agents can't answer every call. Leads go cold. Viewings don't get scheduled.",
    result: "Designed to capture inquiries after hours, qualify buyer intent, and schedule viewings faster.",
    href: "/demo",
  },
  {
    emoji: "👥",
    name: "HR Consulting & Recruitment",
    description:
      "Your AI handles the entire screening funnel — answering job inquiry calls, collecting candidate information, conducting initial phone screenings, and scheduling interviews.",
    useCases: [
      "Candidate screening calls at scale",
      "Interview scheduling and confirmation",
      "Job inquiry answering (Arabic & English)",
      "CV collection intake calls",
      "Employer client intake and follow-up",
    ],
    pain: "HR teams waste hours on screening calls. Qualified candidates get missed.",
    result: "Designed to make first-round screening consistent and reduce manual scheduling work.",
    href: "/demo",
  },
  {
    emoji: "⚖️",
    name: "Legal Firms",
    description:
      "First impressions matter in law. Your AI handles new client intake calls professionally, books consultations, answers practice area FAQs, and routes urgent matters to the right attorney.",
    useCases: [
      "New client intake and qualification",
      "Consultation scheduling",
      "Practice area FAQ answering",
      "Urgent matter escalation",
      "After-hours call handling",
    ],
    pain: "Front desk staff overwhelmed with intake calls. After-hours inquiries lost.",
    result: "Designed to capture intake details professionally and route urgent matters to the right person.",
    href: "/demo",
  },
  {
    emoji: "🎓",
    name: "Training Institutes",
    description:
      "Students and professionals want answers now. Your AI handles enrollment inquiries, explains course details, processes registrations, and books discovery calls with your advisors.",
    useCases: [
      "Course inquiry answering",
      "Enrollment and registration assistance",
      "Schedule and pricing information",
      "Advisor consultation booking",
      "Student follow-up calls",
    ],
    pain: "Admissions team can't keep up with inquiries during enrollment season.",
    result: "Designed to answer course questions quickly and move serious prospects toward advisor calls.",
    href: "/demo",
  },
  {
    emoji: "🤝",
    name: "Professional Services",
    description:
      "Whether you're a consultancy, accounting firm, or business advisory — your AI agent handles client intake calls, answers service FAQs, and books meetings with your team.",
    useCases: [
      "Client intake and qualification",
      "Service explanation and pricing guidance",
      "Meeting and consultation scheduling",
      "Proposal follow-up calls",
      "Existing client support",
    ],
    pain: "Consultants are too busy to answer every inquiry. Leads go cold before follow-up.",
    result: "Designed to qualify new inquiries and keep proposal follow-up from slipping through the cracks.",
    href: "/demo",
  },
  {
    emoji: "🛠️",
    name: "Maintenance & Facility Services",
    description:
      "When something breaks, customers want immediate response. Your AI logs service requests, confirms appointments, dispatches teams, and sends real-time updates — automatically.",
    useCases: [
      "Service request intake and logging",
      "Technician scheduling and confirmation",
      "Job status update calls",
      "Emergency request escalation",
      "Customer satisfaction follow-up",
    ],
    pain: "Dispatch staff overwhelmed. Service requests lost. Customer frustration.",
    result: "Designed to log requests clearly, escalate emergencies, and keep customers updated.",
    href: "/demo",
  },
  {
    emoji: "🛒",
    name: "E-Commerce & Retail",
    description:
      "Your AI handles order status inquiries, returns and exchange requests, delivery questions, and product information — so your support team can focus on complex cases.",
    useCases: [
      "Order status and tracking updates",
      "Return and exchange request intake",
      "Product information and availability",
      "Delivery issue escalation",
      "Post-purchase follow-up",
    ],
    pain: "Support team buried in repetitive calls. Long wait times. Low CSAT scores.",
    result: "Designed to deflect repetitive order-status calls and escalate delivery issues cleanly.",
    href: "/demo",
  },
  {
    emoji: "📞",
    name: "Sales Teams",
    description:
      "Your AI supports SDR workflows by calling approved prospect lists, delivering consistent openers, handling early qualification, and booking demos for your closers.",
    useCases: [
      "Outbound lead prospecting at scale",
      "Demo and meeting booking",
      "Lead qualification before handoff",
      "Cold lead re-engagement",
      "Event and webinar invitation calls",
    ],
    pain: "SDRs burn time on unqualified calls. Lead-to-meeting conversion is low.",
    result: "Designed to reach more prospects, qualify interest, and book meetings for human closers.",
    href: "/demo",
  },
];

export default function IndustriesPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 hero-glow" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#4f8ef7]/25 bg-[#4f8ef7]/10 text-[#4f8ef7] text-xs font-semibold uppercase tracking-wider mb-6">
            Industries
          </div>
          <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Built for{" "}
            <span className="gradient-text">UAE & GCC businesses</span>
          </h1>
          <p className="text-xl text-[#64748b] max-w-3xl mx-auto leading-relaxed">
            CallexAI is purpose-built for the industries that rely most on phone-based customer interactions — with Arabic and English support at the core.
          </p>
        </div>
      </section>

      {/* Industries */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {industries.map((ind) => (
            <div
              key={ind.name}
              className="glass-card rounded-3xl p-8 hover:border-[#4f8ef7]/20 transition-all duration-300"
            >
              <div className="flex flex-col lg:flex-row gap-8">
                {/* Left */}
                <div className="lg:w-5/12">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-4xl">{ind.emoji}</span>
                    <h2 className="text-2xl font-bold text-white">{ind.name}</h2>
                  </div>
                  <p className="text-[#64748b] leading-relaxed mb-4">{ind.description}</p>

                  <div className="p-4 rounded-xl bg-[#0d1340] border border-red-400/15 mb-4">
                    <p className="text-xs text-red-400 font-semibold uppercase tracking-wider mb-1">The Problem</p>
                    <p className="text-sm text-[#64748b]">{ind.pain}</p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#0d1340] border border-green-400/15 mb-5">
                    <p className="text-xs text-green-400 font-semibold uppercase tracking-wider mb-1">The Result</p>
                    <p className="text-sm text-[#64748b]">{ind.result}</p>
                  </div>

                  <Link
                    href={ind.href}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#7c3aed] text-white font-semibold text-sm shadow-lg shadow-blue-500/20 hover:opacity-90 transition-all"
                  >
                    Get a Demo for {ind.name}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Right: use cases */}
                <div className="lg:w-7/12">
                  <h3 className="text-sm font-semibold text-[#94a3b8] uppercase tracking-wider mb-4">
                    Use Cases for {ind.name}
                  </h3>
                  <div className="space-y-3">
                    {ind.useCases.map((uc) => (
                      <div key={uc} className="flex items-start gap-3 p-4 bg-[#0d1340] rounded-xl border border-[#1e40af]/15">
                        <CheckCircle2 className="w-5 h-5 text-[#4f8ef7] mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-[#94a3b8]">{uc}</span>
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
            Don&apos;t see your industry?{" "}
            <span className="gradient-text">Let&apos;s talk.</span>
          </h2>
          <p className="text-lg text-[#64748b] mb-8">
            CallexAI can be configured for virtually any business that relies on phone-based customer communication.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-10 py-5 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#7c3aed] text-white font-bold text-lg shadow-xl shadow-blue-500/25 hover:opacity-90 transition-all"
          >
            Contact Us →
          </Link>
        </div>
      </section>
    </div>
  );
}
