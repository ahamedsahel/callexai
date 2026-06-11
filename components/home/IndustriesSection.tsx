"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const industries = [
  { emoji: "🏥", name: "Clinics & Healthcare", description: "Book appointments, answer patient queries, send reminders." },
  { emoji: "🏘️", name: "Real Estate", description: "Qualify buyers & renters, schedule viewings, follow up leads." },
  { emoji: "👥", name: "HR & Recruitment", description: "Screen candidates, schedule interviews, answer job queries." },
  { emoji: "⚖️", name: "Legal Firms", description: "Handle intake calls, book consultations, qualify new clients." },
  { emoji: "🎓", name: "Training Institutes", description: "Enroll students, answer course queries, schedule sessions." },
  { emoji: "🤝", name: "Professional Services", description: "Capture leads, book calls, and follow up automatically." },
  { emoji: "🛠️", name: "Maintenance Services", description: "Log service requests, dispatch teams, confirm bookings." },
  { emoji: "🛒", name: "E-commerce & Retail", description: "Handle order queries, returns, and customer support calls." },
  { emoji: "📞", name: "Sales Teams", description: "Run outbound campaigns, qualify leads, and book demos at scale." },
];

export function IndustriesSection() {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#4f8ef7]/25 bg-[#4f8ef7]/10 text-[#4f8ef7] text-xs font-semibold uppercase tracking-wider mb-4">
            Industries
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Built for{" "}
            <span className="gradient-text">UAE & GCC businesses</span>
          </h2>
          <p className="text-lg text-[#64748b] max-w-2xl mx-auto">
            Whether you run a clinic in Dubai or a recruitment agency in Riyadh,
            CallexAI is built to handle your calls in Arabic and English.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {industries.map((ind, i) => (
            <motion.div
              key={ind.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: (i % 3) * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card rounded-2xl p-5 hover:border-[#4f8ef7]/25 hover:scale-[1.01] transition-all duration-300 flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-[#0d1340] border border-[#1e40af]/20 flex items-center justify-center text-2xl flex-shrink-0">
                {ind.emoji}
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white mb-1">{ind.name}</h3>
                <p className="text-xs text-[#64748b] leading-relaxed">{ind.description}</p>
              </div>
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
            href="/industries"
            className="inline-flex items-center gap-2 text-[#4f8ef7] hover:text-white font-medium transition-colors"
          >
            See industry-specific solutions →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
