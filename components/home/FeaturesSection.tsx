"use client";

import Link from "next/link";
import {
  Mic, Globe, ArrowRightLeft, Voicemail, FileText, Brain,
  Database, Calendar, Bell, BarChart3, Webhook, Shield,
  Clock, Languages,
} from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const features = [
  {
    icon: Mic,
    title: "Inbound & Outbound Calling",
    description: "Handle incoming calls and launch outbound campaigns from a single platform.",
    category: "Core",
  },
  {
    icon: Languages,
    title: "Arabic & English Support",
    description: "Speak fluently in Arabic and English. Add 10+ more languages as needed.",
    category: "Language",
  },
  {
    icon: ArrowRightLeft,
    title: "Human Call Transfer",
    description: "Seamlessly transfer calls to a specific person, team, or department when needed.",
    category: "Core",
  },
  {
    icon: Voicemail,
    title: "Call Recording",
    description: "Every call is recorded securely and available for review in your dashboard.",
    category: "Analytics",
  },
  {
    icon: FileText,
    title: "Transcripts & Summaries",
    description: "Get a full transcript and AI-generated call summary for every conversation.",
    category: "Analytics",
  },
  {
    icon: Brain,
    title: "Knowledge Base",
    description: "Upload your FAQs, product docs, and policies — your AI knows everything.",
    category: "AI",
  },
  {
    icon: Database,
    title: "CRM Integration",
    description: "Auto-sync leads and call data to HubSpot, Zoho, Salesforce, and more.",
    category: "Integration",
  },
  {
    icon: Calendar,
    title: "Calendar Integration",
    description: "Book appointments live on calls with Google Calendar and Outlook sync.",
    category: "Integration",
  },
  {
    icon: Bell,
    title: "WhatsApp & Email Alerts",
    description: "Receive instant notifications when a lead qualifies or appointment is booked.",
    category: "Notifications",
  },
  {
    icon: Clock,
    title: "Business Hours Routing",
    description: "Route calls based on time, day, language, or caller intent automatically.",
    category: "Core",
  },
  {
    icon: BarChart3,
    title: "Analytics Dashboard",
    description: "Track call volumes, outcomes, conversion rates, and agent performance.",
    category: "Analytics",
  },
  {
    icon: Webhook,
    title: "API & Webhooks",
    description: "Connect CallexAI to any tool with our REST API and real-time webhooks.",
    category: "Integration",
  },
  {
    icon: Globe,
    title: "Custom Voice Selection",
    description: "Choose from dozens of natural voices. Clone your brand voice for consistency.",
    category: "AI",
  },
  {
    icon: Shield,
    title: "Secure Data Handling",
    description: "End-to-end encryption, GDPR-ready data processing, and full audit trails.",
    category: "Security",
  },
];

const categoryColors: Record<string, string> = {
  Core: "text-[#4f8ef7] bg-[#4f8ef7]/10",
  Language: "text-green-400 bg-green-400/10",
  Analytics: "text-purple-400 bg-purple-400/10",
  AI: "text-yellow-400 bg-yellow-400/10",
  Integration: "text-cyan-400 bg-cyan-400/10",
  Notifications: "text-orange-400 bg-orange-400/10",
  Security: "text-red-400 bg-red-400/10",
};

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: (index % 4) * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="glass-card rounded-2xl p-5 hover:border-[#4f8ef7]/25 hover:bg-[#0d1340]/80 transition-all duration-300 group"
    >
      <div className="flex items-start gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2563eb]/20 to-[#7c3aed]/20 border border-[#4f8ef7]/15 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
          <feature.icon className="w-4.5 h-4.5 text-[#4f8ef7]" style={{width:"18px",height:"18px"}} />
        </div>
        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${categoryColors[feature.category] || "text-[#4f8ef7] bg-[#4f8ef7]/10"}`}>
          {feature.category}
        </span>
      </div>
      <h3 className="text-sm font-semibold text-white mb-1.5">{feature.title}</h3>
      <p className="text-xs text-[#64748b] leading-relaxed">{feature.description}</p>
    </motion.div>
  );
}

export function FeaturesSection() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 24 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#4f8ef7]/25 bg-[#4f8ef7]/10 text-[#4f8ef7] text-xs font-semibold uppercase tracking-wider mb-4">
            Features
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Everything you need to{" "}
            <span className="gradient-text">automate your calls</span>
          </h2>
          <p className="text-lg text-[#64748b] max-w-2xl mx-auto">
            A complete AI voice platform built for business — not just a chatbot with a voice.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-10 text-center"
        >
          <Link
            href="/features"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-[#1e40af]/30 bg-[#0d1340]/50 text-white font-semibold hover:border-[#4f8ef7]/40 hover:bg-[#0d1340] transition-all"
          >
            View All Features →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
