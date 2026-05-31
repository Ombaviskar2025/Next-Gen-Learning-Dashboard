"use client";

import { motion } from "framer-motion";
import { TrendingUp, Clock, Star, Calendar, BarChart3, CheckCircle, Zap, Award } from "lucide-react";
import ProgressBar from "@/components/ui/ProgressBar";

const weeklyStudyData = [
  { day: "Mon", hours: 2.4, color: "from-accent-cyan to-accent-blue" },
  { day: "Tue", hours: 3.8, color: "from-accent-violet to-accent-blue" },
  { day: "Wed", hours: 1.5, color: "from-accent-emerald to-accent-cyan" },
  { day: "Thu", hours: 4.2, color: "from-accent-amber to-accent-rose" },
  { day: "Fri", hours: 2.8, color: "from-accent-cyan to-accent-blue" },
  { day: "Sat", hours: 5.0, color: "from-accent-violet to-accent-blue" },
  { day: "Sun", hours: 3.1, color: "from-accent-emerald to-accent-cyan" },
];

const subjectMastery = [
  { name: "Frontend Architecture", completion: 82, icon: Zap, color: "text-accent-cyan", bg: "bg-accent-cyan/10" },
  { name: "Static & Typesafe Languages", completion: 55, icon: Star, color: "text-accent-violet", bg: "bg-accent-violet/10" },
  { name: "Scalable Data Structures", completion: 91, icon: BarChart3, color: "text-accent-emerald", bg: "bg-accent-emerald/10" },
  { name: "API & Microservice Design", completion: 34, icon: TrendingUp, color: "text-accent-amber", bg: "bg-accent-amber/10" },
];

const learningMilestones = [
  { title: "React Hooks deep dive completed", date: "May 28, 2026", done: true },
  { title: "TypeScript Generics Mastery quiz passed", date: "May 25, 2026", done: true },
  { title: "Supabase connection and local seeding set up", date: "May 19, 2026", done: true },
  { title: "Perform complete bundle-size audit", date: "Scheduled", done: false },
  { title: "GraphQL Subscriptions implementation", date: "Locked", done: false },
];

export default function ProgressPage() {
  const totalHours = weeklyStudyData.reduce((acc, curr) => acc + curr.hours, 0);
  const maxHours = Math.max(...weeklyStudyData.map((d) => d.hours));

  return (
    <div className="space-y-6 pb-24 md:pb-6">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden h-72">
        <div className="absolute -top-16 right-0 w-80 h-80 rounded-full bg-accent-violet/5 blur-3xl" />
        <div className="absolute top-32 left-0 w-80 h-80 rounded-full bg-accent-cyan/5 blur-3xl" />
      </div>

      {/* Header */}
      <div>
        <h1 className="text-3xl font-display text-white">Progress Analytics</h1>
        <p className="text-white/50 text-sm mt-1">
          Detailed metrics tracking your dedication and skill acquisition.
        </p>
      </div>

      {/* Summary grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Study Time", value: `${totalHours.toFixed(1)}h`, sub: "+3.2h vs last week", icon: Clock, color: "text-accent-cyan" },
          { label: "Avg. Weekly Score", value: "94%", sub: "Top 2% of cohort", icon: Star, color: "text-accent-amber" },
          { label: "Lessons Completed", value: "27", sub: "3 remaining this week", icon: CheckCircle, color: "text-accent-emerald" },
          { label: "XP Progress", value: "Level 14", sub: "180 XP to Level 15", icon: Zap, color: "text-accent-violet" },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl bg-bg-surface border border-border-subtle p-5 flex items-center justify-between gap-4 group"
            >
              <div>
                <span className="text-xs font-mono text-white/40 uppercase tracking-widest">{stat.label}</span>
                <p className="text-2xl font-display text-white mt-1 group-hover:scale-105 transition-transform duration-300 origin-left">{stat.value}</p>
                <span className="text-xs text-white/30 font-mono mt-0.5 block">{stat.sub}</span>
              </div>
              <div className={`w-11 h-11 rounded-xl bg-bg-elevated border border-border-subtle flex items-center justify-center ${stat.color} shadow-sm`}>
                <Icon className="w-5 h-5" />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Main Charts area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Weekly activity custom SVG chart */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 rounded-2xl bg-bg-surface border border-border-subtle p-5 flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-sm font-semibold text-white">Study Hours — Weekly Log</h2>
              <p className="text-xs text-white/40 mt-0.5">Calculated daily studying frequency</p>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-white/40 font-mono bg-bg-elevated border border-border-subtle px-2.5 py-1 rounded-lg">
              <Calendar className="w-3.5 h-3.5" />
              <span>May 25 - May 31</span>
            </div>
          </div>

          {/* Graphic Bar Chart */}
          <div className="flex items-end justify-between h-48 px-2 border-b border-white/5 pb-2">
            {weeklyStudyData.map((d, i) => {
              const heightPercent = (d.hours / maxHours) * 100;
              return (
                <div key={d.day} className="flex flex-col items-center gap-2 group flex-1">
                  {/* Tooltip on hover */}
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute mb-36 bg-bg-elevated border border-border text-white text-[10px] font-mono rounded px-2 py-0.5 shadow-xl pointer-events-none translate-y-[-10px]">
                    {d.hours} hrs
                  </div>

                  {/* Animated Bar */}
                  <div className="w-8 md:w-10 rounded-t-lg bg-white/5 overflow-hidden h-36 flex items-end">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${heightPercent}%` }}
                      transition={{ type: "spring", stiffness: 100, damping: 15, delay: i * 0.05 }}
                      className={`w-full rounded-t-lg bg-gradient-to-t ${d.color} shadow-[0_0_15px_-3px_rgba(0,212,255,0.2)]`}
                    />
                  </div>
                  <span className="text-xs font-mono text-white/40 uppercase tracking-widest">{d.day}</span>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between mt-4 text-xs text-white/35 font-mono">
            <span>Average: {(totalHours / 7).toFixed(1)}h / day</span>
            <span>Total Study: {totalHours.toFixed(1)}h completed</span>
          </div>
        </motion.div>

        {/* Learning milestones */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl bg-bg-surface border border-border-subtle p-5 flex flex-col"
        >
          <h2 className="text-sm font-semibold text-white mb-4">Milestone Tracker</h2>
          <div className="flex-1 space-y-4 relative">
            {/* Timeline line */}
            <div className="absolute left-2.5 top-2.5 bottom-2.5 w-px bg-white/10" />

            {learningMilestones.map((milestone, idx) => (
              <div key={milestone.title} className="flex gap-4 relative z-10">
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                    milestone.done
                      ? "bg-accent-emerald/20 border-accent-emerald text-accent-emerald shadow-glow-emerald"
                      : milestone.date === "Scheduled"
                      ? "bg-accent-cyan/15 border-accent-cyan text-accent-cyan"
                      : "bg-bg-elevated border-white/20 text-white/20"
                  }`}
                >
                  {milestone.done && <CheckCircle className="w-3 h-3 fill-currentColor" />}
                </div>
                <div className="space-y-0.5">
                  <h3 className={`text-xs font-medium ${milestone.done ? "text-white/80" : "text-white/40"}`}>
                    {milestone.title}
                  </h3>
                  <span className="text-[10px] font-mono text-white/30 uppercase tracking-wider block">
                    {milestone.date}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Subject mastery progress bars */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="rounded-2xl bg-bg-surface border border-border-subtle p-5"
      >
        <h2 className="text-sm font-semibold text-white mb-4">Subject Mastery Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {subjectMastery.map((subject) => {
            const Icon = subject.icon;
            return (
              <div key={subject.name} className="flex items-center gap-4 bg-bg-elevated/40 border border-white/5 p-4 rounded-xl">
                <div className={`w-10 h-10 rounded-xl ${subject.bg} flex items-center justify-center ${subject.color} border border-white/5`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-xs font-semibold text-white truncate block">{subject.name}</span>
                  <div className="mt-1">
                    <ProgressBar
                      value={subject.completion}
                      color={
                        subject.color === "text-accent-cyan"
                          ? "from-accent-cyan to-accent-blue"
                          : subject.color === "text-accent-violet"
                          ? "from-accent-violet to-accent-blue"
                          : subject.color === "text-accent-emerald"
                          ? "from-accent-emerald to-accent-cyan"
                          : "from-accent-amber to-accent-rose"
                      }
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
