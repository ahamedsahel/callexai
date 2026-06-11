"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Create Your Agent",
    description:
      "Choose an agent type (receptionist, sales, support), pick a voice, set your language, and upload your knowledge base. Takes about 10 minutes.",
    detail: "No coding required. Our setup wizard guides you through every step.",
  },
  {
    number: "02",
    title: "Connect Your Phone Number",
    description:
      "Assign a UAE or GCC phone number (or port your existing one). Your AI agent is now live and ready to answer.",
    detail: "Local UAE numbers (+971) available. Supports inbound and outbound.",
  },
  {
    number: "03",
    title: "Integrate Your Tools",
    description:
      "Connect to your CRM, calendar, and communication tools. Your AI agent will automatically sync data and send notifications.",
    detail: "HubSpot, Zoho, Google Calendar, Outlook, WhatsApp, and more.",
  },
  {
    number: "04",
    title: "Go Live — Calls Are Handled Automatically",
    description:
      "Your AI agent answers every call, qualifies leads, books appointments, and sends you summaries. You focus on what matters.",
    detail: "View live calls, transcripts, and outcomes in your dashboard.",
  },
];

export function HowItWorksSection() {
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
            How It Works
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Up and running{" "}
            <span className="gradient-text">in under 30 minutes</span>
          </h2>
          <p className="text-lg text-[#64748b] max-w-2xl mx-auto">
            No developers needed. No complex setup. Just a powerful AI agent that starts working the moment you go live.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 relative">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-12 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-[#2563eb] via-[#7c3aed] to-[#2563eb] opacity-30" />

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="glass-card rounded-2xl p-6 hover:border-[#4f8ef7]/30 transition-all duration-300">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#2563eb] to-[#7c3aed] flex items-center justify-center text-white font-bold text-lg mb-5 relative z-10">
                  {step.number}
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">{step.title}</h3>
                <p className="text-sm text-[#64748b] leading-relaxed mb-3">{step.description}</p>
                <p className="text-xs text-[#475569] italic">{step.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
