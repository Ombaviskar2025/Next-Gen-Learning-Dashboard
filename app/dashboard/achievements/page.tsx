"use client";

import { motion } from "framer-motion";
import { Award, Flame, Zap, Star, Shield, Trophy, Target, Sparkles, Lock } from "lucide-react";

interface Badge {
  id: string;
  name: string;
  desc: string;
  unlocked: boolean;
  xpValue: number;
  icon: React.ElementType;
  color: string;
  glow: string;
  borderGlow: string;
}

const badges: Badge[] = [
  {
    id: "streak-7",
    name: "Flame Master",
    desc: "Maintained a study streak for 7 consecutive days",
    unlocked: true,
    xpValue: 500,
    icon: Flame,
    color: "from-accent-amber to-accent-rose text-white",
    glow: "shadow-[0_0_20px_-3px_rgba(245,158,11,0.4)]",
    borderGlow: "border-accent-amber/40",
  },
  {
    id: "react-guru",
    name: "Code Warrior",
    desc: "Finished all modules under Advanced React Patterns",
    unlocked: true,
    xpValue: 1000,
    icon: Zap,
    color: "from-accent-cyan to-accent-blue text-white",
    glow: "shadow-[0_0_20px_-3px_rgba(6,182,212,0.4)]",
    borderGlow: "border-accent-cyan/40",
  },
  {
    id: "night-owl",
    name: "Night Owl",
    desc: "Logged studied time after midnight 3 times in a week",
    unlocked: true,
    xpValue: 300,
    icon: Star,
    color: "from-accent-violet to-accent-blue text-white",
    glow: "shadow-[0_0_20px_-3px_rgba(139,92,246,0.4)]",
    borderGlow: "border-accent-violet/40",
  },
  {
    id: "quiz-perfect",
    name: "Absolute Mastery",
    desc: "Scored 100% on a core subject evaluation",
    unlocked: true,
    xpValue: 600,
    icon: Shield,
    color: "from-accent-emerald to-accent-cyan text-white",
    glow: "shadow-[0_0_20px_-3px_rgba(16,185,129,0.4)]",
    borderGlow: "border-accent-emerald/40",
  },
  {
    id: "fullstack-pro",
    name: "Full Stack Sage",
    desc: "Integrate database tables and APIs in Next.js",
    unlocked: false,
    xpValue: 1500,
    icon: Trophy,
    color: "bg-white/5 text-white/20",
    glow: "",
    borderGlow: "border-white/5",
  },
  {
    id: "design-master",
    name: "Interface Virtuoso",
    desc: "Build highly fluid UI cards with zero layout shifts",
    unlocked: false,
    xpValue: 800,
    icon: Target,
    color: "bg-white/5 text-white/20",
    glow: "",
    borderGlow: "border-white/5",
  },
];

export default function AchievementsPage() {
  const unlockedBadges = badges.filter((b) => b.unlocked);
  const lockedBadges = badges.filter((b) => !b.unlocked);
  const totalXp = unlockedBadges.reduce((acc, curr) => acc + curr.xpValue, 0);

  return (
    <div className="space-y-6 pb-24 md:pb-6">
      {/* Dynamic gradients in background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden h-72">
        <div className="absolute -top-16 left-0 w-80 h-80 rounded-full bg-accent-amber/5 blur-3xl" />
        <div className="absolute top-16 right-0 w-80 h-80 rounded-full bg-accent-violet/5 blur-3xl" />
      </div>

      {/* Header */}
      <div>
        <h1 className="text-3xl font-display text-white">Achievements & Trophies</h1>
        <p className="text-white/50 text-sm mt-1">
          Review your unlocked honors, medals, and gaming milestones.
        </p>
      </div>

      {/* Player Level Card */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-bg-surface to-bg-elevated/40 border border-border-subtle p-6 md:p-8"
      >
        <div className="noise-overlay absolute inset-0 pointer-events-none opacity-25" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4 md:gap-6">
            {/* Level Emblem */}
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br from-accent-amber/20 to-accent-rose/15 border border-accent-amber/40 flex flex-col items-center justify-center shadow-lg relative">
              <span className="text-[10px] font-mono text-accent-amber uppercase tracking-widest leading-none font-bold">LVL</span>
              <span className="text-3xl md:text-4xl font-display text-white mt-1 leading-none font-semibold">14</span>
              <Sparkles className="w-4 h-4 text-accent-amber absolute -top-1.5 -right-1.5 animate-pulse" />
            </div>

            {/* Level Information */}
            <div className="space-y-1.5 flex-1">
              <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2">
                Alex the Architect
                <span className="text-xs font-mono bg-accent-cyan/15 text-accent-cyan px-2 py-0.5 rounded-full uppercase tracking-wider font-semibold">Gold Tier</span>
              </h2>
              <p className="text-white/50 text-xs md:text-sm">
                Accumulated <span className="text-white font-semibold">{totalXp + 4820} XP</span> total. You completed {unlockedBadges.length} challenges this week!
              </p>

              {/* Progress Slider */}
              <div className="pt-2 max-w-md">
                <div className="flex justify-between text-[10px] font-mono text-white/40 uppercase mb-1">
                  <span>Progress to level 15</span>
                  <span>4,820 / 5,000 XP</span>
                </div>
                <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden relative">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "96.4%" }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-accent-amber to-accent-rose"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-4 bg-bg-elevated/70 border border-white/5 px-6 py-4 rounded-xl shadow-inner min-w-[200px] justify-around">
            <div className="text-center">
              <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Unlocked</span>
              <p className="text-3xl font-display text-accent-cyan mt-1 font-semibold">{unlockedBadges.length}</p>
            </div>
            <div className="w-px bg-white/10" />
            <div className="text-center">
              <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Locked</span>
              <p className="text-3xl font-display text-white/20 mt-1 font-semibold">{lockedBadges.length}</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Badges Sections */}
      <div className="space-y-6">
        <h2 className="text-sm font-semibold text-white uppercase tracking-widest">Unlocked Achievements</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {unlockedBadges.map((badge, idx) => {
            const Icon = badge.icon;
            return (
              <motion.div
                key={badge.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className={`relative rounded-2xl overflow-hidden bg-bg-surface border ${badge.borderGlow} p-5 flex flex-col items-center justify-between text-center group cursor-pointer ${badge.glow}`}
              >
                <div className="noise-overlay absolute inset-0 pointer-events-none opacity-20" />
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${badge.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-7 h-7" />
                </div>

                <div className="mt-4 space-y-1">
                  <h3 className="text-sm font-semibold text-white">{badge.name}</h3>
                  <p className="text-xs text-white/50 leading-snug px-2">{badge.desc}</p>
                </div>

                <div className="mt-4 inline-flex items-center gap-1 bg-white/10 border border-white/5 px-2.5 py-0.5 rounded-full text-[10px] font-mono text-accent-cyan uppercase font-semibold">
                  +{badge.xpValue} XP
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="space-y-6 pt-4">
        <h2 className="text-sm font-semibold text-white/40 uppercase tracking-widest">Locked Milestones</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {lockedBadges.map((badge) => {
            const Icon = badge.icon;
            return (
              <div
                key={badge.id}
                className="relative rounded-2xl overflow-hidden bg-bg-surface/30 border border-white/5 p-5 flex flex-col items-center justify-between text-center select-none"
              >
                <div className="absolute top-3 right-3 text-white/20">
                  <Lock className="w-3.5 h-3.5" />
                </div>

                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-white/15">
                  <Icon className="w-7 h-7 filter grayscale" />
                </div>

                <div className="mt-4 space-y-1">
                  <h3 className="text-sm font-semibold text-white/30">{badge.name}</h3>
                  <p className="text-xs text-white/20 leading-snug px-2">{badge.desc}</p>
                </div>

                <div className="mt-4 inline-flex items-center gap-1 bg-white/5 border border-white/5 px-2.5 py-0.5 rounded-full text-[10px] font-mono text-white/20 uppercase font-semibold">
                  {badge.xpValue} XP
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
