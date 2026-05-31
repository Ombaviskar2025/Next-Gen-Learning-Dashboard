"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Flame, Calendar, Clock } from "lucide-react";

interface HeroTileProps {
  name: string;
  streak: number;
}

export default function HeroTile({ name, streak }: HeroTileProps) {
  const [mounted, setMounted] = useState(false);
  const [greeting, setGreeting] = useState("Welcome");
  const [today, setToday] = useState("");

  useEffect(() => {
    setMounted(true);
    const hour = new Date().getHours();
    setGreeting(
      hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening"
    );
    setToday(
      new Date().toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
      })
    );
  }, []);

  return (
    <article className="relative col-span-2 row-span-1 rounded-2xl overflow-hidden bg-bg-surface border border-border-subtle shadow-tile group">
      {/* Gradient mesh background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-16 -left-8 w-72 h-72 rounded-full bg-accent-cyan/8 blur-3xl" />
        <div className="absolute -bottom-16 -right-8 w-72 h-72 rounded-full bg-accent-violet/8 blur-3xl" />
        <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-40" />
      </div>

      {/* Noise texture */}
      <div className="noise-overlay absolute inset-0 pointer-events-none opacity-30" />

      <div className="relative z-10 p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        {/* Left: Greeting */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/40 text-sm font-mono tracking-widest uppercase mb-2 flex items-center gap-2"
          >
            <Calendar className="w-3.5 h-3.5" />
            {today}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="font-display text-3xl md:text-4xl text-white leading-tight"
          >
            {greeting},{" "}
            <span className="text-gradient-cyan">{name}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-2 text-white/50 text-sm"
          >
            You have 3 lessons due this week. Keep pushing forward!
          </motion.p>
        </div>

        {/* Right: Streak indicator */}
        <Link href="/dashboard/achievements" className="block relative z-25 hover:scale-[1.02] transition-transform duration-200 cursor-pointer">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, type: "spring", stiffness: 200, damping: 20 }}
            className="flex-shrink-0 flex flex-col items-center gap-1 bg-bg-elevated/80 backdrop-blur-sm border border-border rounded-2xl p-5 hover:border-accent-amber/40 transition-colors"
          >
            <motion.div
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
              className="w-12 h-12 rounded-full bg-gradient-to-br from-accent-amber to-accent-rose flex items-center justify-center shadow-lg"
            >
              <Flame className="w-6 h-6 text-white" fill="currentColor" />
            </motion.div>
            <span className="text-3xl font-display text-white leading-none mt-1">
              {streak}
            </span>
            <span className="text-xs font-mono text-white/40 uppercase tracking-widest">
              Day Streak
            </span>

            {/* Streak mini-graph */}
            <div className="flex gap-1 mt-2">
              {Array.from({ length: 7 }).map((_, i) => {
                // Deterministic height based on index i to prevent hydration mismatch
                const height = ((i * 7 + 11) % 21) + 8;
                return (
                  <motion.div
                    key={i}
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ delay: 0.5 + i * 0.05 }}
                    className="w-2 rounded-sm origin-bottom"
                    style={{
                      height: `${height}px`,
                      background:
                        i < streak % 7
                          ? "linear-gradient(to top, #f59e0b, #f43f5e)"
                          : "rgba(255,255,255,0.1)",
                    }}
                  />
                );
              })}
            </div>
          </motion.div>
        </Link>
      </div>

      {/* Bottom status bar */}
      <Link href="/dashboard/progress" className="block relative z-25">
        <div className="px-6 md:px-8 py-3 border-t border-border-subtle flex items-center gap-6 hover:bg-white/5 transition-colors cursor-pointer">
          <div className="flex items-center gap-2 text-xs text-white/40 font-mono">
            <Clock className="w-3 h-3" />
            <span>2h 34m studied today</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-24 h-1 rounded-full bg-white/10 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "65%" }}
                transition={{ delay: 0.6, duration: 1, ease: "easeOut" }}
                className="h-full rounded-full bg-gradient-to-r from-accent-cyan to-accent-blue"
              />
            </div>
            <span className="text-xs font-mono text-white/40">65% daily goal</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
