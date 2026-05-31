"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { TrendingUp, Clock, Star, Zap } from "lucide-react";

const stats = [
  {
    label: "Total Hours",
    value: "128h",
    sub: "+12h this week",
    icon: Clock,
    color: "text-accent-cyan",
    bg: "bg-accent-cyan/10",
  },
  {
    label: "Avg. Score",
    value: "92%",
    sub: "+4% vs last month",
    icon: Star,
    color: "text-accent-amber",
    bg: "bg-accent-amber/10",
  },
  {
    label: "XP Earned",
    value: "4,820",
    sub: "Level 14",
    icon: Zap,
    color: "text-accent-violet",
    bg: "bg-accent-violet/10",
  },
  {
    label: "Rank",
    value: "#23",
    sub: "Top 5% of class",
    icon: TrendingUp,
    color: "text-accent-emerald",
    bg: "bg-accent-emerald/10",
  },
];

export default function StatsTile() {
  return (
    <Link href="/dashboard/progress" className="block h-full">
      <motion.article
        whileHover={{
          scale: 1.01,
          y: -1,
          transition: { type: "spring", stiffness: 300, damping: 20 },
        }}
        className="group relative rounded-2xl overflow-hidden bg-bg-surface border border-border-subtle shadow-tile hover:shadow-tile-hover hover:border-border transition-shadow h-full cursor-pointer"
      >
        <div className="absolute -top-8 -left-8 w-32 h-32 rounded-full bg-accent-violet/6 blur-2xl pointer-events-none" />
        <div className="noise-overlay absolute inset-0 pointer-events-none opacity-20" />

        <div className="relative z-10 p-5">
          <h2 className="text-sm font-semibold text-white mb-4">Quick Stats</h2>

          <div className="grid grid-cols-2 gap-3">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.07 }}
                  className={`rounded-xl p-3 ${stat.bg} border border-white/5`}
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <Icon className={`w-3.5 h-3.5 ${stat.color}`} />
                    <span className="text-xs text-white/40 font-mono">
                      {stat.label}
                    </span>
                  </div>
                  <p className={`text-xl font-display ${stat.color}`}>
                    {stat.value}
                  </p>
                  <p className="text-xs text-white/30 mt-0.5 font-mono">
                    {stat.sub}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.article>
    </Link>
  );
}
