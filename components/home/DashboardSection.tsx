export function DashboardSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0d1340]/30 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Dashboard preview */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-[#2563eb]/10 to-[#7c3aed]/10 rounded-3xl blur-xl" />
            <div className="relative glass-card rounded-3xl overflow-hidden border border-[#4f8ef7]/20">
              {/* Top bar */}
              <div className="flex items-center justify-between px-5 py-3 border-b border-[#1e40af]/20 bg-[#080c2a]">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/70" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                  <div className="w-3 h-3 rounded-full bg-green-500/70" />
                </div>
                <span className="text-xs text-[#475569]">CallexAI Dashboard</span>
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              </div>

              <div className="p-5 bg-[#080c2a] space-y-4">
                {/* Agent status */}
                <div className="flex items-center gap-3 p-3 bg-[#0d1340] rounded-xl border border-[#1e40af]/20">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2563eb] to-[#7c3aed] flex items-center justify-center text-white text-sm font-bold">
                    AI
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">AI Receptionist — Layla</div>
                    <div className="text-xs text-[#475569]">Arabic & English · Active · 0 calls in queue</div>
                  </div>
                  <div className="ml-auto flex items-center gap-1.5 text-xs text-green-400">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    Online
                  </div>
                </div>

                {/* Recent call */}
                <div className="p-3 bg-[#0d1340] rounded-xl border border-[#1e40af]/20">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-white">Last Call Summary</span>
                    <span className="text-xs text-[#475569]">2 minutes ago</span>
                  </div>
                  <div className="text-xs text-[#64748b] leading-relaxed">
                    Caller from +971 50 *** **** asked about clinic hours and consultation pricing.
                    Appointment booked for Dr. Ahmed on Thursday 3PM. Lead captured in HubSpot.
                    WhatsApp confirmation sent to caller.
                  </div>
                  <div className="flex gap-2 mt-2">
                    {["Appointment Booked", "Lead Captured", "Notification Sent"].map((tag) => (
                      <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-[#4f8ef7]/10 text-[#4f8ef7]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Mini chart placeholder */}
                <div className="p-3 bg-[#0d1340] rounded-xl border border-[#1e40af]/20">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold text-white">Calls This Week</span>
                    <span className="text-xs text-green-400">↑ 34% vs last week</span>
                  </div>
                  <div className="flex items-end gap-1 h-16">
                    {[40, 65, 50, 80, 70, 90, 75].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t bg-gradient-to-t from-[#2563eb] to-[#7c3aed] opacity-80"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                  <div className="flex justify-between mt-1">
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
                      <span key={d} className="text-xs text-[#475569] flex-1 text-center">{d}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#4f8ef7]/25 bg-[#4f8ef7]/10 text-[#4f8ef7] text-xs font-semibold uppercase tracking-wider mb-6">
              Platform
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
              Full visibility into{" "}
              <span className="gradient-text">every conversation</span>
            </h2>
            <p className="text-lg text-[#64748b] leading-relaxed mb-8">
              Your dashboard gives you real-time insight into every call — who called,
              what was said, what action was taken, and what happened next. No guesswork.
            </p>

            <div className="space-y-4">
              {[
                {
                  title: "Live call monitoring",
                  desc: "Watch calls in real time. Jump in and take over if needed.",
                },
                {
                  title: "Full transcripts & AI summaries",
                  desc: "Read every word. Or let AI summarize it in 3 bullet points.",
                },
                {
                  title: "Call outcome tracking",
                  desc: "See which calls led to appointments, leads, or escalations.",
                },
                {
                  title: "Agent performance analytics",
                  desc: "Measure call duration, resolution rate, and conversion data.",
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-3 p-4 glass-card rounded-xl">
                  <div className="w-2 h-2 rounded-full bg-[#4f8ef7] mt-2 flex-shrink-0" />
                  <div>
                    <div className="text-sm font-semibold text-white mb-0.5">{item.title}</div>
                    <div className="text-sm text-[#64748b]">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
