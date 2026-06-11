"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone, PhoneOff, Mic, MicOff, BarChart3, FileText,
  Settings, User, ChevronDown, Globe, Brain, Volume2,
  CheckCircle2, Clock, TrendingUp, AlertCircle, Headphones,
} from "lucide-react";

// ─── Data ───────────────────────────────────────────────────────────────────

const voices = [
  { id: "layla-ar", name: "Layla", lang: "Arabic (Gulf)", gender: "Female", accent: "UAE" },
  { id: "adam-en", name: "Adam", lang: "English", gender: "Male", accent: "British" },
  { id: "sara-ar", name: "Sara", lang: "Arabic (MSA)", gender: "Female", accent: "Neutral" },
  { id: "james-en", name: "James", lang: "English", gender: "Male", accent: "American" },
];

const models = [
  { id: "callex-standard", name: "CallexAI Standard", desc: "Balanced speed & accuracy", tag: "Recommended" },
  { id: "callex-pro", name: "CallexAI Pro", desc: "Highest accuracy, slight latency", tag: "Pro" },
  { id: "callex-fast", name: "CallexAI Fast", desc: "Sub-500ms response time", tag: "Speed" },
];

const languages = [
  { code: "ar-AE", label: "Arabic (UAE)", flag: "🇦🇪" },
  { code: "ar-SA", label: "Arabic (KSA)", flag: "🇸🇦" },
  { code: "en-US", label: "English (US)", flag: "🇺🇸" },
  { code: "en-GB", label: "English (UK)", flag: "🇬🇧" },
  { code: "fr-FR", label: "French", flag: "🇫🇷" },
  { code: "hi-IN", label: "Hindi", flag: "🇮🇳" },
];

const callLogs = [
  { id: "c001", caller: "+971 50 123 4567", agent: "AI Receptionist", status: "completed", duration: "3:24", outcome: "Appointment Booked", time: "2 min ago", sentiment: "positive" },
  { id: "c002", caller: "+971 55 987 6543", agent: "Lead Qualifier", status: "active", duration: "1:47", outcome: "In Progress", time: "Now", sentiment: "neutral" },
  { id: "c003", caller: "+971 4 345 6789", agent: "Support Agent", status: "completed", duration: "5:12", outcome: "Issue Resolved", time: "8 min ago", sentiment: "positive" },
  { id: "c004", caller: "+971 56 222 1111", agent: "Booking Agent", status: "transferred", duration: "0:52", outcome: "Transferred to Human", time: "15 min ago", sentiment: "neutral" },
  { id: "c005", caller: "+971 50 444 5555", agent: "AI Receptionist", status: "completed", duration: "2:05", outcome: "FAQ Answered", time: "22 min ago", sentiment: "positive" },
];

const transcriptLines = [
  { speaker: "AI", text: "Ahlan wa sahlan! Welcome to Al Zaabi Clinic. I'm Layla, your AI assistant. How can I help you today?" },
  { speaker: "Caller", text: "Hi, I'd like to book an appointment with Dr. Ahmed for next week." },
  { speaker: "AI", text: "Of course! I can help with that. Could I have your name and preferred day, please?" },
  { speaker: "Caller", text: "My name is Mohammed Al Rashid. I'm free on Thursday or Friday morning." },
  { speaker: "AI", text: "Thank you, Mr. Al Rashid. Dr. Ahmed has availability on Thursday at 10:00 AM and 11:30 AM, and Friday at 9:00 AM. Which works best for you?" },
  { speaker: "Caller", text: "Thursday 10 AM works perfectly." },
  { speaker: "AI", text: "Excellent! I've booked Thursday, 10:00 AM with Dr. Ahmed for you. You'll receive a WhatsApp confirmation shortly. Is there anything else I can help you with?" },
];

const analyticsCards = [
  { label: "Calls Today", value: "247", change: "+12%", positive: true, icon: Phone },
  { label: "Leads Qualified", value: "89", change: "+24%", positive: true, icon: TrendingUp },
  { label: "Appointments", value: "34", change: "+8%", positive: true, icon: CheckCircle2 },
  { label: "Avg Call Time", value: "2:34", change: "-15%", positive: true, icon: Clock },
  { label: "Resolution Rate", value: "91%", change: "+3%", positive: true, icon: Headphones },
  { label: "Escalations", value: "12", change: "-18%", positive: true, icon: AlertCircle },
];

const weeklyData = [40, 65, 50, 80, 70, 90, 75];
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

// ─── Sub-components ──────────────────────────────────────────────────────────

function Select<T extends { id: string; name: string }>({
  label,
  options,
  value,
  onChange,
  renderOption,
}: {
  label: string;
  options: T[];
  value: string;
  onChange: (id: string) => void;
  renderOption: (opt: T) => React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const selected = options.find((o) => o.id === value);

  return (
    <div className="relative">
      <label className="block text-[10px] font-semibold text-[#475569] uppercase tracking-wider mb-1">{label}</label>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[#080c2a] border border-[#1e40af]/25 text-xs text-white hover:border-[#4f8ef7]/40 transition-colors"
      >
        <span className="truncate">{selected?.name ?? "Select…"}</span>
        <ChevronDown className={`w-3 h-3 text-[#475569] flex-shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4, scaleY: 0.95 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -4, scaleY: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute z-20 top-full mt-1 left-0 right-0 bg-[#0d1340] border border-[#1e40af]/30 rounded-lg overflow-hidden shadow-xl"
          >
            {options.map((opt) => (
              <button
                key={opt.id}
                onClick={() => { onChange(opt.id); setOpen(false); }}
                className={`w-full px-3 py-2 text-left text-xs hover:bg-[#111a52] transition-colors ${opt.id === value ? "text-[#4f8ef7]" : "text-[#94a3b8]"}`}
              >
                {renderOption(opt)}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function StatusDot({ status }: { status: string }) {
  if (status === "active") return <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse flex-shrink-0" />;
  if (status === "completed") return <span className="w-2 h-2 rounded-full bg-[#4f8ef7] flex-shrink-0" />;
  if (status === "transferred") return <span className="w-2 h-2 rounded-full bg-yellow-400 flex-shrink-0" />;
  return <span className="w-2 h-2 rounded-full bg-[#334155] flex-shrink-0" />;
}

function StatusBadge({ status, outcome }: { status: string; outcome: string }) {
  const styles: Record<string, string> = {
    active: "bg-green-400/10 text-green-400",
    completed: "bg-[#4f8ef7]/10 text-[#4f8ef7]",
    transferred: "bg-yellow-400/10 text-yellow-400",
  };
  return (
    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${styles[status] ?? "bg-[#334155]/20 text-[#64748b]"}`}>
      {outcome}
    </span>
  );
}

// ─── Tabs ─────────────────────────────────────────────────────────────────────

const TABS = ["Overview", "Call Logs", "Transcript", "Agent Config", "Analytics"] as const;
type Tab = typeof TABS[number];

// ─── Main component ──────────────────────────────────────────────────────────

export function DashboardPreview() {
  const [tab, setTab] = useState<Tab>("Overview");
  const [selectedVoice, setSelectedVoice] = useState(voices[0].id);
  const [selectedModel, setSelectedModel] = useState(models[0].id);
  const [selectedLang, setSelectedLang] = useState(languages[0].code);
  const [agentActive, setAgentActive] = useState(true);
  const [micMuted, setMicMuted] = useState(false);

  return (
    <div className="glass-card rounded-3xl overflow-hidden border border-[#4f8ef7]/20 shadow-2xl shadow-blue-500/10 w-full">
      {/* Browser chrome */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-[#1e40af]/20 bg-[#080c2a]">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/70" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
          <div className="w-3 h-3 rounded-full bg-green-500/70" />
        </div>
        <div className="flex-1 mx-4 h-6 rounded-md bg-[#0d1340] border border-[#1e40af]/20 flex items-center px-3">
          <span className="text-[10px] text-[#475569]">app.callexai.com/dashboard</span>
        </div>
        <div className="flex items-center gap-1 text-[10px] text-green-400">
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          Live
        </div>
      </div>

      {/* Sidebar + Main layout */}
      <div className="flex bg-[#080c2a] min-h-[520px]">
        {/* Sidebar */}
        <div className="w-48 flex-shrink-0 border-r border-[#1e40af]/15 p-3 flex flex-col gap-1">
          {/* Agent status */}
          <div className="p-3 rounded-xl bg-[#0d1340] border border-[#1e40af]/20 mb-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#2563eb] to-[#7c3aed] flex items-center justify-center text-white text-xs font-bold mb-2">
              AI
            </div>
            <div className="text-xs font-semibold text-white truncate">Layla — Receptionist</div>
            <div className="text-[10px] text-[#475569] mb-2">Arabic & English</div>
            <button
              onClick={() => setAgentActive(!agentActive)}
              className={`w-full text-[10px] font-semibold px-2 py-1 rounded-lg transition-colors ${
                agentActive
                  ? "bg-green-400/10 text-green-400 border border-green-400/20"
                  : "bg-[#334155]/20 text-[#475569] border border-[#334155]/20"
              }`}
            >
              {agentActive ? "● Online" : "○ Offline"}
            </button>
          </div>

          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                tab === t
                  ? "bg-[#1e40af]/30 text-white"
                  : "text-[#64748b] hover:text-[#94a3b8] hover:bg-[#0d1340]"
              }`}
            >
              {t}
            </button>
          ))}

          <div className="mt-auto pt-2 border-t border-[#1e40af]/10">
            <div className="flex items-center gap-2 px-2 py-1">
              <div className="w-5 h-5 rounded-full bg-[#1e40af]/30 flex items-center justify-center">
                <User className="w-3 h-3 text-[#4f8ef7]" />
              </div>
              <div>
                <div className="text-[10px] text-white font-medium">Admin</div>
                <div className="text-[9px] text-[#475569]">Pro Plan</div>
              </div>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="flex-1 overflow-hidden p-4">
          <AnimatePresence mode="wait">
            {tab === "Overview" && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                {/* Metric cards */}
                <div className="grid grid-cols-3 gap-3">
                  {analyticsCards.slice(0, 3).map((card) => (
                    <div key={card.label} className="bg-[#0d1340] rounded-xl p-3 border border-[#1e40af]/15">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] text-[#475569]">{card.label}</span>
                        <card.icon className="w-3 h-3 text-[#4f8ef7]" />
                      </div>
                      <div className="text-xl font-bold text-white">{card.value}</div>
                      <div className="text-[10px] text-green-400 mt-0.5">{card.change} this week</div>
                    </div>
                  ))}
                </div>

                {/* Bar chart */}
                <div className="bg-[#0d1340] rounded-xl p-3 border border-[#1e40af]/15">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold text-white">Calls This Week</span>
                    <span className="text-[10px] text-green-400">↑ 34% vs last week</span>
                  </div>
                  <div className="flex items-end gap-1 h-14">
                    {weeklyData.map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t bg-gradient-to-t from-[#2563eb] to-[#7c3aed] opacity-80 hover:opacity-100 transition-opacity"
                        style={{ height: `${h}%` }}
                        title={`${days[i]}: ${h} calls`}
                      />
                    ))}
                  </div>
                  <div className="flex justify-between mt-1">
                    {days.map((d) => (
                      <span key={d} className="text-[9px] text-[#475569] flex-1 text-center">{d}</span>
                    ))}
                  </div>
                </div>

                {/* Recent calls mini */}
                <div className="bg-[#0d1340] rounded-xl p-3 border border-[#1e40af]/15">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-white">Recent Calls</span>
                    <span className="flex items-center gap-1 text-[10px] text-green-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                      1 active
                    </span>
                  </div>
                  {callLogs.slice(0, 3).map((call) => (
                    <div key={call.id} className="flex items-center gap-2 py-1.5 border-b border-[#1e40af]/10 last:border-0">
                      <StatusDot status={call.status} />
                      <span className="text-[10px] text-[#94a3b8] flex-1 truncate">{call.caller}</span>
                      <StatusBadge status={call.status} outcome={call.outcome} />
                      <span className="text-[10px] text-[#475569]">{call.duration}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {tab === "Call Logs" && (
              <motion.div
                key="calllogs"
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-white">Call Logs</h3>
                  <div className="flex gap-1.5">
                    <button className="text-[10px] px-2 py-1 rounded-md bg-[#4f8ef7]/10 text-[#4f8ef7] border border-[#4f8ef7]/20">All</button>
                    <button className="text-[10px] px-2 py-1 rounded-md text-[#475569] hover:text-[#94a3b8]">Active</button>
                    <button className="text-[10px] px-2 py-1 rounded-md text-[#475569] hover:text-[#94a3b8]">Completed</button>
                  </div>
                </div>
                <div className="space-y-2">
                  {callLogs.map((call) => (
                    <div
                      key={call.id}
                      className="flex items-center gap-3 p-3 bg-[#0d1340] rounded-xl border border-[#1e40af]/15 hover:border-[#4f8ef7]/25 transition-colors cursor-pointer"
                    >
                      <StatusDot status={call.status} />
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-medium text-white">{call.caller}</div>
                        <div className="text-[10px] text-[#475569]">{call.agent} · {call.time}</div>
                      </div>
                      <StatusBadge status={call.status} outcome={call.outcome} />
                      <span className="text-[10px] text-[#475569] flex-shrink-0">{call.duration}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {tab === "Transcript" && (
              <motion.div
                key="transcript"
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="text-sm font-semibold text-white">Call Transcript</h3>
                    <p className="text-[10px] text-[#475569]">+971 50 123 4567 · 3:24 · Appointment Booked</p>
                  </div>
                  <span className="text-[10px] px-2 py-1 rounded-full bg-green-400/10 text-green-400 border border-green-400/20">
                    ✓ Resolved
                  </span>
                </div>

                {/* AI Summary */}
                <div className="bg-[#4f8ef7]/5 border border-[#4f8ef7]/15 rounded-xl p-3 mb-3">
                  <div className="text-[10px] font-semibold text-[#4f8ef7] uppercase tracking-wider mb-1.5">AI Summary</div>
                  <div className="text-[10px] text-[#94a3b8] leading-relaxed space-y-0.5">
                    <div>• Patient booked Thursday 10 AM appointment with Dr. Ahmed</div>
                    <div>• Name captured: Mohammed Al Rashid</div>
                    <div>• WhatsApp confirmation sent automatically</div>
                  </div>
                </div>

                {/* Transcript lines */}
                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {transcriptLines.map((line, i) => (
                    <div
                      key={i}
                      className={`flex gap-2 ${line.speaker === "AI" ? "" : "flex-row-reverse"}`}
                    >
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold flex-shrink-0 mt-0.5 ${
                        line.speaker === "AI"
                          ? "bg-gradient-to-br from-[#2563eb] to-[#7c3aed] text-white"
                          : "bg-[#1e40af]/30 text-[#4f8ef7]"
                      }`}>
                        {line.speaker === "AI" ? "AI" : "C"}
                      </div>
                      <div className={`max-w-[80%] px-3 py-2 rounded-xl text-[10px] leading-relaxed ${
                        line.speaker === "AI"
                          ? "bg-[#0d1340] text-[#94a3b8] border border-[#1e40af]/15"
                          : "bg-[#1e40af]/20 text-white"
                      }`}>
                        {line.text}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {tab === "Agent Config" && (
              <motion.div
                key="config"
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-sm font-semibold text-white">Agent Configuration</h3>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setMicMuted(!micMuted)}
                      className={`p-1.5 rounded-lg border transition-colors ${
                        micMuted
                          ? "bg-red-500/10 border-red-500/25 text-red-400"
                          : "bg-[#0d1340] border-[#1e40af]/20 text-[#4f8ef7]"
                      }`}
                    >
                      {micMuted ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                    </button>
                    <button className="p-1.5 rounded-lg bg-[#0d1340] border border-[#1e40af]/20 text-[#4f8ef7]">
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {/* Voice selection */}
                  <div className="p-3 bg-[#0d1340] rounded-xl border border-[#1e40af]/15">
                    <div className="flex items-center gap-2 mb-2">
                      <Globe className="w-3.5 h-3.5 text-[#4f8ef7]" />
                      <span className="text-xs font-semibold text-white">Voice Selection</span>
                    </div>
                    <Select
                      label="AI Voice"
                      options={voices}
                      value={selectedVoice}
                      onChange={setSelectedVoice}
                      renderOption={(v) => (
                        <div className="flex items-center justify-between">
                          <span>{v.name}</span>
                          <span className="text-[#475569] text-[10px]">{v.lang} · {v.accent}</span>
                        </div>
                      )}
                    />
                  </div>

                  {/* Model selection */}
                  <div className="p-3 bg-[#0d1340] rounded-xl border border-[#1e40af]/15">
                    <div className="flex items-center gap-2 mb-2">
                      <Brain className="w-3.5 h-3.5 text-[#4f8ef7]" />
                      <span className="text-xs font-semibold text-white">AI Model</span>
                    </div>
                    <Select
                      label="Model"
                      options={models}
                      value={selectedModel}
                      onChange={setSelectedModel}
                      renderOption={(m) => (
                        <div className="flex items-center justify-between">
                          <span>{m.name}</span>
                          <span className={`text-[10px] px-1.5 py-0.5 rounded ${
                            m.tag === "Recommended" ? "bg-[#4f8ef7]/15 text-[#4f8ef7]" :
                            m.tag === "Pro" ? "bg-purple-400/15 text-purple-400" :
                            "bg-green-400/15 text-green-400"
                          }`}>{m.tag}</span>
                        </div>
                      )}
                    />
                    <p className="text-[10px] text-[#475569] mt-1">
                      {models.find(m => m.id === selectedModel)?.desc}
                    </p>
                  </div>

                  {/* Language selection */}
                  <div className="p-3 bg-[#0d1340] rounded-xl border border-[#1e40af]/15">
                    <div className="flex items-center gap-2 mb-2">
                      <Settings className="w-3.5 h-3.5 text-[#4f8ef7]" />
                      <span className="text-xs font-semibold text-white">Language</span>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {languages.map((lang) => (
                        <button
                          key={lang.code}
                          onClick={() => setSelectedLang(lang.code)}
                          className={`text-[10px] px-2 py-1.5 rounded-lg border transition-colors text-center ${
                            selectedLang === lang.code
                              ? "bg-[#4f8ef7]/15 border-[#4f8ef7]/40 text-[#4f8ef7]"
                              : "bg-[#080c2a] border-[#1e40af]/15 text-[#64748b] hover:text-[#94a3b8]"
                          }`}
                        >
                          <div>{lang.flag}</div>
                          <div className="truncate mt-0.5">{lang.label.split(" ")[0]}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {tab === "Analytics" && (
              <motion.div
                key="analytics"
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-3"
              >
                <h3 className="text-sm font-semibold text-white mb-3">Performance Analytics</h3>

                {/* All metric cards */}
                <div className="grid grid-cols-3 gap-2">
                  {analyticsCards.map((card) => (
                    <div key={card.label} className="bg-[#0d1340] rounded-xl p-3 border border-[#1e40af]/15">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[9px] text-[#475569] truncate">{card.label}</span>
                        <card.icon className="w-3 h-3 text-[#4f8ef7] flex-shrink-0" />
                      </div>
                      <div className="text-lg font-bold text-white">{card.value}</div>
                      <div className={`text-[9px] mt-0.5 ${card.positive ? "text-green-400" : "text-red-400"}`}>
                        {card.change}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Outcome breakdown */}
                <div className="bg-[#0d1340] rounded-xl p-3 border border-[#1e40af]/15">
                  <div className="text-xs font-semibold text-white mb-3">Call Outcomes</div>
                  {[
                    { label: "Appointment Booked", value: 38, color: "bg-[#4f8ef7]" },
                    { label: "Lead Captured", value: 28, color: "bg-purple-400" },
                    { label: "FAQ Resolved", value: 22, color: "bg-green-400" },
                    { label: "Transferred to Human", value: 12, color: "bg-yellow-400" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-2 mb-2 last:mb-0">
                      <div className="text-[10px] text-[#475569] w-32 truncate">{item.label}</div>
                      <div className="flex-1 h-1.5 bg-[#0a0f2e] rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${item.value}%` }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                          className={`h-full rounded-full ${item.color}`}
                        />
                      </div>
                      <div className="text-[10px] text-[#64748b] w-6 text-right">{item.value}%</div>
                    </div>
                  ))}
                </div>

                {/* Call volume chart */}
                <div className="bg-[#0d1340] rounded-xl p-3 border border-[#1e40af]/15">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-white">Daily Volume</span>
                    <span className="text-[10px] text-[#475569]">Last 7 days</span>
                  </div>
                  <div className="flex items-end gap-1 h-12">
                    {weeklyData.map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t bg-gradient-to-t from-[#2563eb]/60 to-[#7c3aed]/60"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                  <div className="flex justify-between mt-1">
                    {days.map((d) => (
                      <span key={d} className="text-[9px] text-[#475569] flex-1 text-center">{d}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
