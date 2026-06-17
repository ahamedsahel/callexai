"use client";

import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Starter",
    price: "499",
    period: "AED/mo",
    description: "Perfect for small businesses getting started with AI voice.",
    features: [
      "1 AI agent",
      "500 minutes/month",
      "Inbound calls",
      "Basic call transcripts",
      "Email notifications",
      "Standard voice selection",
    ],
    cta: "Get Started",
    href: "/pricing",
    featured: false,
  },
  {
    name: "Growth",
    price: "1,299",
    period: "AED/mo",
    description: "For growing businesses that need more capacity and integrations.",
    features: [
      "3 AI agents",
      "2,000 minutes/month",
      "Inbound + outbound calls",
      "Full transcripts & AI summaries",
      "CRM integration",
      "Calendar booking",
      "WhatsApp notifications",
      "Arabic & English",
    ],
    cta: "Request Trial Access",
    href: "/pricing",
    featured: true,
  },
  {
    name: "Pro",
    price: "2,999",
    period: "AED/mo",
    description: "High-volume businesses needing full automation and analytics.",
    features: [
      "10 AI agents",
      "10,000 minutes/month",
      "All agent types",
      "Advanced analytics dashboard",
      "API & webhook access",
      "Custom voice cloning",
      "Priority support",
      "Custom integrations",
    ],
    cta: "Get Started",
    href: "/pricing",
    featured: false,
  },
];

export function PricingPreviewSection() {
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
            Pricing
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Simple pricing, no{" "}
            <span className="gradient-text">hidden surprises</span>
          </h2>
          <p className="text-lg text-[#64748b] max-w-2xl mx-auto">
            Start with the call volume you need now, then scale agents, minutes, and integrations as your workflows grow.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className={`relative rounded-2xl p-6 border transition-all duration-300 ${
                plan.featured
                  ? "bg-gradient-to-b from-[#0d1340] to-[#111a52] border-[#4f8ef7]/40 shadow-xl shadow-blue-500/10 scale-[1.02]"
                  : "glass-card hover:border-[#4f8ef7]/25"
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="text-xs font-semibold px-4 py-1.5 rounded-full bg-gradient-to-r from-[#2563eb] to-[#7c3aed] text-white shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-5">
                <h3 className="text-lg font-bold text-white mb-1">{plan.name}</h3>
                <p className="text-sm text-[#64748b] mb-4">{plan.description}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">AED {plan.price}</span>
                  <span className="text-[#64748b] text-sm">/month</span>
                </div>
              </div>

              <ul className="space-y-2 mb-6">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-[#94a3b8]">
                    <CheckCircle2 className="w-4 h-4 text-[#4f8ef7] flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                href={plan.href}
                className={`block w-full text-center px-6 py-3 rounded-xl font-semibold text-sm transition-all ${
                  plan.featured
                    ? "bg-gradient-to-r from-[#2563eb] to-[#7c3aed] text-white shadow-lg shadow-blue-500/25 hover:opacity-90"
                    : "border border-[#1e40af]/30 text-white hover:bg-[#0d1340]"
                }`}
              >
                {plan.cta}
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35 }}
          className="mt-8 text-center"
        >
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 text-[#4f8ef7] hover:text-white font-medium transition-colors"
          >
            View full pricing with all features →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
