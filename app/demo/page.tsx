import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Clock, Users, Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "Book a Demo — CallexAI | See AI Voice Agents Live",
  description:
    "Book a free 30-minute demo of CallexAI. See AI receptionists, lead qualification, appointment booking, and call analytics live. Available for UAE & GCC businesses.",
};

const demoIncludes = [
  "Live demonstration of an AI receptionist answering calls",
  "Lead qualification workflow walkthrough",
  "Appointment booking live demo with calendar sync",
  "Dashboard overview: calls, transcripts, summaries",
  "Integration walkthrough: CRM, WhatsApp, calendar",
  "Your specific use case — we customize every demo",
  "Pricing and next steps discussion",
];

const demoChecks = [
  {
    title: "Voice quality in your language",
    description:
      "Hear Arabic and English examples, including how the agent handles interruptions, unclear answers, and language switching.",
  },
  {
    title: "A real handoff path",
    description:
      "See exactly when the AI transfers to a person, what summary is passed, and what happens if nobody is available.",
  },
  {
    title: "Your data flow",
    description:
      "Review where leads, bookings, transcripts, recordings, and call outcomes go after every conversation.",
  },
];

export default function DemoPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 hero-glow" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#4f8ef7]/25 bg-[#4f8ef7]/10 text-[#4f8ef7] text-xs font-semibold uppercase tracking-wider mb-6">
                Free Demo
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
                See CallexAI in action —{" "}
                <span className="gradient-text">live and personalized</span>
              </h1>
              <p className="text-lg text-[#64748b] leading-relaxed mb-8">
                Book a free 30-minute demo with our team. We&apos;ll show you exactly how
                CallexAI would work for your specific business, industry, and use case.
              </p>

              {/* Demo highlights */}
              <div className="flex items-center gap-6 mb-8">
                <div className="flex items-center gap-2 text-sm text-[#94a3b8]">
                  <Clock className="w-4 h-4 text-[#4f8ef7]" />
                  30 minutes
                </div>
                <div className="flex items-center gap-2 text-sm text-[#94a3b8]">
                  <Users className="w-4 h-4 text-[#4f8ef7]" />
                  Personalized
                </div>
                <div className="flex items-center gap-2 text-sm text-[#94a3b8]">
                  <Zap className="w-4 h-4 text-[#4f8ef7]" />
                  No commitment
                </div>
              </div>

              <div className="glass-card rounded-2xl p-6 mb-8">
                <h3 className="text-sm font-semibold text-white mb-4">Your demo includes:</h3>
                <div className="space-y-2">
                  {demoIncludes.map((item) => (
                    <div key={item} className="flex items-start gap-2 text-sm text-[#94a3b8]">
                      <CheckCircle2 className="w-4 h-4 text-[#4f8ef7] flex-shrink-0 mt-0.5" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Buyer checks */}
              <div className="space-y-4">
                {demoChecks.map((item) => (
                  <div key={item.title} className="glass-card rounded-xl p-4 border-l-4 border-[#4f8ef7]/40">
                    <h3 className="text-sm font-semibold text-white mb-1">{item.title}</h3>
                    <p className="text-sm text-[#94a3b8]">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Form */}
            <div className="glass-card rounded-3xl p-8">
              <h2 className="text-2xl font-bold text-white mb-2">Book your free demo</h2>
              <p className="text-sm text-[#64748b] mb-6">
                Fill in your details and we&apos;ll confirm your slot within 2 hours.
              </p>

              <form
                action="mailto:suhailasahal73@gmail.com"
                method="post"
                encType="text/plain"
                className="space-y-4"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#94a3b8] mb-1.5">First Name *</label>
                    <input
                      type="text"
                      name="firstName"
                      required
                      placeholder="Ahmed"
                      className="w-full px-4 py-3 rounded-xl bg-[#0d1340] border border-[#1e40af]/20 text-white placeholder-[#334155] focus:outline-none focus:border-[#4f8ef7]/50 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#94a3b8] mb-1.5">Last Name *</label>
                    <input
                      type="text"
                      name="lastName"
                      required
                      placeholder="Al Mansouri"
                      className="w-full px-4 py-3 rounded-xl bg-[#0d1340] border border-[#1e40af]/20 text-white placeholder-[#334155] focus:outline-none focus:border-[#4f8ef7]/50 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#94a3b8] mb-1.5">Work Email *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="ahmed@company.ae"
                    className="w-full px-4 py-3 rounded-xl bg-[#0d1340] border border-[#1e40af]/20 text-white placeholder-[#334155] focus:outline-none focus:border-[#4f8ef7]/50 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#94a3b8] mb-1.5">Phone / WhatsApp *</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="+971 50 XXX XXXX"
                    className="w-full px-4 py-3 rounded-xl bg-[#0d1340] border border-[#1e40af]/20 text-white placeholder-[#334155] focus:outline-none focus:border-[#4f8ef7]/50 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#94a3b8] mb-1.5">Company Name *</label>
                  <input
                    type="text"
                    name="company"
                    required
                    placeholder="Your company"
                    className="w-full px-4 py-3 rounded-xl bg-[#0d1340] border border-[#1e40af]/20 text-white placeholder-[#334155] focus:outline-none focus:border-[#4f8ef7]/50 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#94a3b8] mb-1.5">Industry *</label>
                  <select
                    name="industry"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-[#0d1340] border border-[#1e40af]/20 text-white focus:outline-none focus:border-[#4f8ef7]/50 text-sm"
                  >
                    <option value="">Select your industry</option>
                    <option>Clinics & Healthcare</option>
                    <option>Real Estate</option>
                    <option>HR & Recruitment</option>
                    <option>Legal Firm</option>
                    <option>Training Institute</option>
                    <option>Professional Services</option>
                    <option>Maintenance Services</option>
                    <option>E-commerce</option>
                    <option>Sales Team</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#94a3b8] mb-1.5">Primary use case</label>
                  <select
                    name="useCase"
                    className="w-full px-4 py-3 rounded-xl bg-[#0d1340] border border-[#1e40af]/20 text-white focus:outline-none focus:border-[#4f8ef7]/50 text-sm"
                  >
                    <option value="">What do you need most?</option>
                    <option>AI Receptionist (inbound calls)</option>
                    <option>Lead Qualification</option>
                    <option>Appointment Booking</option>
                    <option>Customer Support Automation</option>
                    <option>Outbound Sales Calling</option>
                    <option>Candidate Screening (HR)</option>
                    <option>After-Hours Call Handling</option>
                    <option>Multiple use cases</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#94a3b8] mb-1.5">
                    How many calls does your business receive per month?
                  </label>
                  <select
                    name="monthlyCallVolume"
                    className="w-full px-4 py-3 rounded-xl bg-[#0d1340] border border-[#1e40af]/20 text-white focus:outline-none focus:border-[#4f8ef7]/50 text-sm"
                  >
                    <option value="">Select range</option>
                    <option>Under 100 calls</option>
                    <option>100 – 500 calls</option>
                    <option>500 – 2,000 calls</option>
                    <option>2,000 – 10,000 calls</option>
                    <option>10,000+ calls</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full px-6 py-4 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#7c3aed] text-white font-bold text-base shadow-xl shadow-blue-500/25 hover:opacity-90 transition-all"
                >
                  Book My Free Demo →
                </button>

                <p className="text-xs text-[#475569] text-center">
                  We&apos;ll confirm your demo within 2 hours · No spam · Cancel any time
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-white text-center mb-10">
            What happens <span className="gradient-text">after you book</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { step: "1", title: "Confirmation Email", desc: "You'll receive a confirmation with demo details and calendar invite within 2 hours." },
              { step: "2", title: "Pre-Demo Questionnaire", desc: "We'll send a short form to understand your business better before the call." },
              { step: "3", title: "30-Minute Live Demo", desc: "Our team shows you a working CallexAI agent tuned to your industry and use case." },
              { step: "4", title: "Custom Proposal", desc: "We send a tailored setup plan and pricing proposal within 24 hours." },
            ].map((s) => (
              <div key={s.step} className="glass-card rounded-2xl p-4 text-center">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2563eb] to-[#7c3aed] flex items-center justify-center text-white font-bold text-lg mx-auto mb-3">
                  {s.step}
                </div>
                <h3 className="text-sm font-semibold text-white mb-2">{s.title}</h3>
                <p className="text-xs text-[#64748b] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Alternative */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[#64748b] mb-4">Not ready for a demo yet?</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-[#1e40af]/30 text-white font-medium hover:border-[#4f8ef7]/40 hover:bg-[#0d1340] transition-all text-sm"
            >
              View Pricing
            </Link>
            <Link
              href="/features"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-[#1e40af]/30 text-white font-medium hover:border-[#4f8ef7]/40 hover:bg-[#0d1340] transition-all text-sm"
            >
              Explore Features
            </Link>
            <Link
              href="/faq"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-[#1e40af]/30 text-white font-medium hover:border-[#4f8ef7]/40 hover:bg-[#0d1340] transition-all text-sm"
            >
              Read FAQs
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
