"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Activity } from "lucide-react";

// Generate mock contribution data for 12 weeks × 7 days deterministically
function generateActivityData() {
  const weeks = 12;
  const days = 7;
  return Array.from({ length: weeks }, (_, w) =>
    Array.from({ length: days }, (_, d) => {
      // Recent weeks have higher activity
      const recency = w / weeks;
      // Deterministic pseudorandom value using a sine-based formula based on indices
      const seed = w * 73 + d * 37;
      const base = Math.abs(Math.sin(seed));
      const value = base * recency * 1.5;
      return Math.min(Math.floor(value * 5), 4); // 0-4 intensity
    })
  );
}

const activityData = generateActivityData();

const intensityColors = [
  "bg-white/5",
  "bg-accent-cyan/20",
  "bg-accent-cyan/40",
  "bg-accent-cyan/70",
  "bg-accent-cyan",
];

const dayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function ActivityTile() {
  const totalActive = activityData
    .flat()
    .filter((v) => v > 0).length;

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
        {/* Bg decoration */}
        <div className="absolute -bottom-8 -right-8 w-40 h-40 rounded-full bg-accent-emerald/5 blur-2xl pointer-events-none" />
        <div className="noise-overlay absolute inset-0 pointer-events-none opacity-20" />

        <div className="relative z-10 p-5">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-accent-emerald" />
              <h2 className="text-sm font-semibold text-white">Activity</h2>
            </div>
            <span className="text-xs font-mono text-white/40">
              {totalActive} active days
            </span>
          </div>

          {/* Contribution grid */}
          <div className="flex gap-1">
            {activityData.map((week, wi) => (
              <div key={wi} className="flex flex-col gap-1">
                {week.map((day, di) => (
                  <motion.div
                    key={di}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      delay: 0.4 + (wi * 7 + di) * 0.003,
                      type: "spring",
                      stiffness: 400,
                      damping: 20,
                    }}
                    title={`${dayLabels[di]}: ${day} sessions`}
                    className={`w-2.5 h-2.5 md:w-3 md:h-3 rounded-sm ${intensityColors[day]} cursor-default transition-transform hover:scale-150`}
                  />
                ))}
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="flex items-center justify-between mt-3">
            <span className="text-xs text-white/30 font-mono">12 weeks</span>
            <div className="flex items-center gap-1">
              <span className="text-xs text-white/30 font-mono mr-1">Less</span>
              {intensityColors.map((c, i) => (
                <div key={i} className={`w-2.5 h-2.5 rounded-sm ${c}`} />
              ))}
              <span className="text-xs text-white/30 font-mono ml-1">More</span>
            </div>
          </div>
        </div>
      </motion.article>
    </Link>
  );
}
