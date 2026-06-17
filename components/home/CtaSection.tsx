import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";

export function CtaSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0d1340] via-[#111a52] to-[#0d1340]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-px bg-gradient-to-r from-transparent via-[#4f8ef7]/40 to-transparent" />
      <div className="absolute inset-0 hero-glow" />
      <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-[#2563eb]/10 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/2 right-1/3 w-96 h-96 bg-[#7c3aed]/10 rounded-full blur-3xl -translate-y-1/2" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <BrandLogo
          className="w-16 h-16 mx-auto mb-6"
          imageClassName="rounded-2xl"
        />

        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
          Ready to stop missing{" "}
          <span className="gradient-text">calls and leads?</span>
        </h2>

        <p className="text-xl text-[#64748b] leading-relaxed mb-10 max-w-2xl mx-auto">
          Join UAE & GCC businesses using CallexAI to answer every call, qualify every lead,
          and book every appointment — 24 hours a day.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <Link
            href="/demo"
            className="group flex items-center gap-2 px-10 py-5 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#7c3aed] text-white font-bold text-lg shadow-2xl shadow-blue-500/30 hover:opacity-90 transition-all duration-200"
          >
            Book Your Free Demo
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/contact"
            className="flex items-center gap-2 px-10 py-5 rounded-xl border border-[#1e40af]/30 bg-[#0d1340]/50 text-white font-semibold text-lg hover:border-[#4f8ef7]/40 hover:bg-[#0d1340] transition-all duration-200"
          >
            Talk to Sales
          </Link>
        </div>

        <p className="text-sm text-[#475569]">
          Live demo available · Arabic and English setup · Human handoff included
        </p>
      </div>
    </section>
  );
}
