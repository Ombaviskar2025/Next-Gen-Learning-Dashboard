"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Course } from "@/types/course";
import DynamicIcon from "@/components/ui/DynamicIcon";
import ProgressBar from "@/components/ui/ProgressBar";
import { ArrowUpRight } from "lucide-react";

const gradients = [
  {
    bg: "from-accent-cyan/10 via-accent-blue/5 to-transparent",
    bar: "from-accent-cyan to-accent-blue",
    icon: "text-accent-cyan",
    glow: "group-hover:shadow-glow",
  },
  {
    bg: "from-accent-violet/10 via-accent-blue/5 to-transparent",
    bar: "from-accent-violet to-accent-blue",
    icon: "text-accent-violet",
    glow: "group-hover:shadow-glow-violet",
  },
  {
    bg: "from-accent-emerald/10 via-transparent to-transparent",
    bar: "from-accent-emerald to-accent-cyan",
    icon: "text-accent-emerald",
    glow: "group-hover:shadow-glow-emerald",
  },
  {
    bg: "from-accent-amber/10 via-transparent to-transparent",
    bar: "from-accent-amber to-accent-rose",
    icon: "text-accent-amber",
    glow: "",
  },
];

interface CourseCardProps {
  course: Course;
  index: number;
}

export default function CourseCard({ course, index }: CourseCardProps) {
  const palette = gradients[index % gradients.length];

  return (
    <Link href="/dashboard/courses" className="block h-full">
      <motion.article
        whileHover={{
          scale: 1.02,
          y: -2,
          transition: { type: "spring", stiffness: 300, damping: 20 },
        }}
        className={`group relative rounded-2xl overflow-hidden bg-bg-surface border border-border-subtle shadow-tile hover:shadow-tile-hover hover:border-border transition-shadow cursor-pointer h-full ${palette.glow}`}
      >
        {/* Gradient mesh bg */}
        <div className={`absolute inset-0 bg-gradient-to-br ${palette.bg} pointer-events-none`} />
        {/* Hover border glow */}
        <motion.div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{
            background: "linear-gradient(135deg, rgba(0,212,255,0.08) 0%, transparent 100%)",
            boxShadow: "inset 0 0 0 1px rgba(0,212,255,0.15)",
          }}
        />
        {/* Noise texture overlay */}
        <div className="noise-overlay absolute inset-0 pointer-events-none opacity-20" />

        <div className="relative z-10 p-5 flex flex-col gap-4">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div
              className={`w-10 h-10 rounded-xl bg-bg-elevated/80 border border-border-subtle flex items-center justify-center ${palette.icon}`}
            >
              <DynamicIcon name={course.icon_name} className="w-5 h-5" />
            </div>
            <div
              className="w-7 h-7 rounded-lg bg-bg-elevated/60 border border-border-subtle flex items-center justify-center text-white/30 group-hover:text-white/80 transition-colors"
            >
              <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Title */}
          <div>
            <h3 className="text-sm font-semibold text-white leading-snug">
              {course.title}
            </h3>
            <p className="text-xs text-white/40 mt-1 font-mono">
              {course.progress < 30
                ? "Just started"
                : course.progress < 70
                ? "In progress"
                : "Almost done!"}
            </p>
          </div>

          {/* Progress */}
          <ProgressBar value={course.progress} color={palette.bar} />
        </div>
      </motion.article>
    </Link>
  );
}
