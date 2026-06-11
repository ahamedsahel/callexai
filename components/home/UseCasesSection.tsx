"use client";

import {
  Phone,
  TrendingUp,
  HeadphonesIcon,
  Star,
  CalendarCheck,
  Users,
  RotateCcw,
  Moon,
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const useCases = [
  {
    icon: Phone,
    title: "AI Receptionist",
    description:
      "Greet callers, answer FAQs, take messages, and route calls to the right department — automatically.",
    badge: "Most Popular",
    color: "from-[#2563eb] to-[#1d4ed8]",
  },
  {
    icon: TrendingUp,
    title: "Sales Call Agent",
    description:
      "Reach out to prospects at scale, deliver personalized pitches, and pass warm leads to your closers.",
    badge: null,
    color: "from-[#7c3aed] to-[#6d28d9]",
  },
  {
    icon: HeadphonesIcon,
    title: "Customer Support Agent",
    description:
      "Resolve common issues, check order status, and escalate complex cases to your support team.",
    badge: null,
    color: "from-[#0891b2] to-[#0e7490]",
  },
  {
    icon: Star,
    title: "Lead Qualification Agent",
    description:
      "Ask qualifying questions, score leads, and segment them by priority before they reach your team.",
    badge: null,
    color: "from-[#d97706] to-[#b45309]",
  },
  {
    icon: CalendarCheck,
    title: "Appointment Booking Agent",
    description:
      "Check availability, confirm appointments, send reminders, and reduce no-shows — all on the call.",
    badge: null,
    color: "from-[#059669] to-[#047857]",
  },
  {
    icon: Users,
    title: "Candidate Screening Agent",
    description:
      "Screen CVs over the phone, assess basic qualifications, and shortlist candidates for your HR team.",
    badge: "Popular for HR",
    color: "from-[#7c3aed] to-[#4f46e5]",
  },
  {
    icon: RotateCcw,
    title: "Follow-Up Call Agent",
    description:
      "Automatically follow up with leads who didn't convert, re-engage cold prospects, and revive lost deals.",
    badge: null,
    color: "from-[#2563eb] to-[#7c3aed]",
  },
  {
    icon: Moon,
    title: "After-Hours Support Agent",
    description:
      "Never miss a late-night call. Your AI handles after-hours inquiries and books a callback for the morning.",
    badge: null,
    color: "from-[#1e293b] to-[#0f172a]",
  },
];

export function UseCasesSection() {
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 section-glow" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#4f8ef7]/25 bg-[#4f8ef7]/10 text-[#4f8ef7] text-xs font-semibold uppercase tracking-wider mb-4">
            Use Cases
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            One platform,{" "}
            <span className="gradient-text">every voice automation need</span>
          </h2>
          <p className="text-lg text-[#64748b] max-w-2xl mx-auto">
            Deploy specialized AI agents for every stage of your customer journey — from first contact to loyal customer.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {useCases.map((uc, i) => (
            <motion.div
              key={uc.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: (i % 4) * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card rounded-2xl p-5 hover:border-[#4f8ef7]/30 hover:scale-[1.02] transition-all duration-300 relative group"
            >
              {uc.badge && (
                <div className="absolute -top-3 left-4">
                  <span className="text-xs font-semibold px-2 py-1 rounded-full bg-gradient-to-r from-[#2563eb] to-[#7c3aed] text-white shadow-lg">
                    {uc.badge}
                  </span>
                </div>
              )}
              <div
                className={`w-11 h-11 rounded-xl bg-gradient-to-br ${uc.color} flex items-center justify-center mb-4 opacity-90 group-hover:opacity-100 transition-opacity`}
              >
                <uc.icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-base font-semibold text-white mb-2">{uc.title}</h3>
              <p className="text-sm text-[#64748b] leading-relaxed">{uc.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-10 text-center"
        >
          <Link
            href="/solutions"
            className="inline-flex items-center gap-2 text-[#4f8ef7] hover:text-white font-medium transition-colors"
          >
            Explore all solutions →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
