import { PhoneMissed, Clock, DollarSign, UserX } from "lucide-react";

const problems = [
  {
    icon: PhoneMissed,
    title: "Missed calls = missed revenue",
    description:
      "Every unanswered call is a potential customer lost to a competitor. If a caller reaches voicemail or waits too long, the next business is one tap away.",
    stat: "Every",
    statLabel: "call matters",
    color: "text-red-400",
    bg: "bg-red-400/10",
    border: "border-red-400/20",
  },
  {
    icon: Clock,
    title: "Customers don't wait",
    description:
      "Today's customers expect fast responses. If your phone rings after hours, during lunch breaks, or while staff are busy, high-intent callers can disappear.",
    stat: "24/7",
    statLabel: "coverage gap",
    color: "text-orange-400",
    bg: "bg-orange-400/10",
    border: "border-orange-400/20",
  },
  {
    icon: DollarSign,
    title: "Hiring a receptionist is expensive",
    description:
      "A full-time receptionist in the UAE can cost thousands of dirhams per month plus benefits — and still cannot cover every hour, language, and overflow period.",
    stat: "AED",
    statLabel: "monthly staffing cost",
    color: "text-yellow-400",
    bg: "bg-yellow-400/10",
    border: "border-yellow-400/20",
  },
  {
    icon: UserX,
    title: "Manual follow-up kills momentum",
    description:
      "Your team spends hours chasing leads, sending reminders, and updating spreadsheets instead of closing deals. Leads go cold. Deals die. Opportunities are lost.",
    stat: "Slow",
    statLabel: "follow-up loses leads",
    color: "text-purple-400",
    bg: "bg-purple-400/10",
    border: "border-purple-400/20",
  },
];

export function ProblemSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 section-glow" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-red-400/25 bg-red-400/10 text-red-400 text-xs font-semibold uppercase tracking-wider mb-4">
            The Problem
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Your phone is{" "}
            <span className="text-red-400">costing you business</span>
          </h2>
          <p className="text-lg text-[#64748b] max-w-2xl mx-auto">
            Every day your calls go unanswered, your team wastes time on manual tasks,
            and your competitors pick up where you left off.
          </p>
        </div>

        {/* Problem cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {problems.map((problem) => (
            <div
              key={problem.title}
              className={`glass-card rounded-2xl p-6 border ${problem.border} hover:scale-[1.01] transition-all duration-300`}
            >
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-xl ${problem.bg} flex items-center justify-center flex-shrink-0`}>
                  <problem.icon className={`w-6 h-6 ${problem.color}`} />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {problem.title}
                  </h3>
                  <p className="text-[#64748b] text-sm leading-relaxed mb-4">
                    {problem.description}
                  </p>
                  <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg ${problem.bg}`}>
                    <span className={`text-2xl font-bold ${problem.color}`}>
                      {problem.stat}
                    </span>
                    <span className={`text-xs ${problem.color} opacity-80`}>
                      {problem.statLabel}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
