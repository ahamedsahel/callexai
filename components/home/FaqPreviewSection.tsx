"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const faqs = [
  {
    q: "Do I need technical knowledge to set up CallexAI?",
    a: "No. Our setup wizard guides you through everything. Most businesses are live within 30 minutes. No code required.",
  },
  {
    q: "Can the AI speak in Arabic?",
    a: "Yes. Our agents speak fluent Arabic and English, with automatic language detection based on the caller's preference.",
  },
  {
    q: "What happens if a caller needs to speak to a human?",
    a: "Your AI agent can transfer the call to any team member or department with the caller context. Human handoff is always available.",
  },
  {
    q: "Can CallexAI integrate with my existing CRM?",
    a: "Yes. We integrate with HubSpot, Zoho, Salesforce, and more. Custom API integrations are available on Pro and Enterprise plans.",
  },
  {
    q: "How is my call data stored and protected?",
    a: "Data is encrypted at rest and in transit. You own your data. We support GDPR-ready workflows and never sell your information.",
  },
  {
    q: "Can I get a local UAE phone number?",
    a: "Yes. We provide local UAE (+971) numbers for your AI agent. You can also port your existing business number.",
  },
];

export function FaqPreviewSection() {
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 section-glow" />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#4f8ef7]/25 bg-[#4f8ef7]/10 text-[#4f8ef7] text-xs font-semibold uppercase tracking-wider mb-4">
            FAQ
          </div>
          <h2 className="text-4xl font-bold text-white mb-4">
            Common <span className="gradient-text">questions</span>
          </h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={faq.q}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.07, duration: 0.45 }}
              className="glass-card rounded-2xl p-5 hover:border-[#4f8ef7]/25 transition-all duration-300"
            >
              <h3 className="text-sm font-semibold text-white mb-2">{faq.q}</h3>
              <p className="text-sm text-[#64748b] leading-relaxed">{faq.a}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-center"
        >
          <Link
            href="/faq"
            className="inline-flex items-center gap-2 text-[#4f8ef7] hover:text-white font-medium transition-colors"
          >
            View all FAQs →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
