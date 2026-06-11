"use client";

import Link from "next/link";
import { ArrowRight, Play, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

const heroStats = [
  { value: "24/7", label: "Always available" },
  { value: "< 1s", label: "Response time" },
  { value: "10+", label: "Languages" },
  { value: "99.9%", label: "Uptime SLA" },
];

const heroBadges = [
  "No missed calls",
  "Arabic & English",
  "CRM integration",
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background effects */}
      <div className="absolute inset-0 hero-glow" />
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-[#2563eb]/8 rounded-full blur-3xl" />
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#7c3aed]/8 rounded-full blur-3xl" />
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-[0.03]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#4f8ef7]/25 bg-[#4f8ef7]/10 text-[#4f8ef7] text-sm font-medium mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-[#4f8ef7] animate-pulse" />
          AI Voice Agents for UAE & GCC Businesses
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-6 max-w-5xl mx-auto"
        >
          Replace Missed Calls With{" "}
          <span className="gradient-text">Intelligent AI</span>{" "}
          Conversations
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.55 }}
          className="text-xl sm:text-2xl text-[#64748b] leading-relaxed mb-8 max-w-3xl mx-auto"
        >
          Deploy an AI voice agent in minutes. Answer every inbound call, qualify leads,
          book appointments, and support customers — 24/7, in Arabic and English.
        </motion.p>

        {/* Feature badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-10"
        >
          {heroBadges.map((badge) => (
            <div
              key={badge}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0d1340] border border-[#1e40af]/20 text-sm text-[#94a3b8]"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-[#4f8ef7]" />
              {badge}
            </div>
          ))}
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Link
            href="/demo"
            className="group flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#7c3aed] text-white font-semibold text-lg shadow-xl shadow-blue-500/25 hover:opacity-90 transition-all duration-200"
          >
            Book a Free Demo
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/features"
            className="group flex items-center gap-2 px-8 py-4 rounded-xl border border-[#1e40af]/30 bg-[#0d1340]/50 text-white font-semibold text-lg hover:border-[#4f8ef7]/40 hover:bg-[#0d1340] transition-all duration-200"
          >
            <Play className="w-5 h-5 text-[#4f8ef7]" />
            See How It Works
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.55 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto"
        >
          {heroStats.map((stat) => (
            <div
              key={stat.value}
              className="glass-card rounded-2xl p-4 text-center"
            >
              <div className="text-3xl font-bold gradient-text mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-[#64748b]">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Dashboard mockup preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 relative max-w-5xl mx-auto"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#05071a] via-transparent to-transparent z-10 pointer-events-none" style={{top: "60%"}} />
          <div className="glass-card rounded-3xl overflow-hidden border border-[#4f8ef7]/20 shadow-2xl shadow-blue-500/10">
            {/* Browser chrome */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-[#1e40af]/20 bg-[#080c2a]">
              <div className="w-3 h-3 rounded-full bg-red-500/70" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <div className="w-3 h-3 rounded-full bg-green-500/70" />
              <div className="flex-1 mx-4 h-6 rounded-md bg-[#0d1340] border border-[#1e40af]/20 flex items-center px-3">
                <span className="text-xs text-[#475569]">app.callexai.com/dashboard</span>
              </div>
            </div>
            {/* Dashboard content */}
            <div className="p-6 bg-[#080c2a] min-h-[320px]">
              {/* Top metrics */}
              <div className="grid grid-cols-4 gap-4 mb-6">
                {[
                  { label: "Calls Today", value: "247", change: "+12%" },
                  { label: "Leads Qualified", value: "89", change: "+24%" },
                  { label: "Appointments", value: "34", change: "+8%" },
                  { label: "Avg Call Time", value: "2:34", change: "-15%" },
                ].map((m) => (
                  <div key={m.label} className="bg-[#0d1340] rounded-xl p-4 border border-[#1e40af]/20">
                    <div className="text-xs text-[#475569] mb-1">{m.label}</div>
                    <div className="text-2xl font-bold text-white">{m.value}</div>
                    <div className={`text-xs mt-1 ${m.change.startsWith("+") ? "text-green-400" : "text-blue-400"}`}>
                      {m.change} this week
                    </div>
                  </div>
                ))}
              </div>
              {/* Live calls feed */}
              <div className="bg-[#0d1340] rounded-xl p-4 border border-[#1e40af]/20">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-semibold text-white">Live Call Feed</span>
                  <div className="flex items-center gap-1.5 text-xs text-green-400">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    3 active calls
                  </div>
                </div>
                <div className="space-y-2">
                  {[
                    { caller: "+971 50 XXX XXXX", agent: "AI Receptionist", status: "Active", duration: "1:23", color: "green" },
                    { caller: "+971 55 XXX XXXX", agent: "Lead Qualifier", status: "Active", duration: "2:47", color: "green" },
                    { caller: "+971 4 XXX XXXX", agent: "Booking Agent", status: "Completed", duration: "3:12", color: "blue" },
                  ].map((call, i) => (
                    <div key={i} className="flex items-center justify-between py-2 border-b border-[#1e40af]/10 last:border-0">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${call.color === "green" ? "bg-green-400 animate-pulse" : "bg-[#4f8ef7]"}`} />
                        <span className="text-sm text-[#94a3b8]">{call.caller}</span>
                      </div>
                      <span className="text-xs text-[#475569]">{call.agent}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${call.color === "green" ? "bg-green-400/10 text-green-400" : "bg-[#4f8ef7]/10 text-[#4f8ef7]"}`}>
                        {call.status}
                      </span>
                      <span className="text-xs text-[#475569]">{call.duration}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
