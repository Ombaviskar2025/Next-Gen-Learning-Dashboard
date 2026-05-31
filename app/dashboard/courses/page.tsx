"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Search, Filter, Play, CheckCircle2, Award, Clock } from "lucide-react";
import { getCourses } from "@/lib/data";
import type { Course } from "@/types/course";
import CourseCard from "@/components/dashboard/CourseCard";

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "in-progress" | "completed">("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const data = await getCourses();
      setCourses(data);
      setLoading(false);
    }
    load();
  }, []);

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(search.toLowerCase());
    if (filter === "completed") {
      return matchesSearch && course.progress === 100;
    }
    if (filter === "in-progress") {
      return matchesSearch && course.progress < 100;
    }
    return matchesSearch;
  });

  // Calculate the course that is closest to completion but not finished as the "active" course
  const activeCourse = courses
    .filter((c) => c.progress < 100)
    .sort((a, b) => b.progress - a.progress)[0];

  return (
    <div className="space-y-6 pb-24 md:pb-6">
      {/* Dynamic Grid Overlay */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden h-72">
        <div className="absolute -top-16 -left-8 w-72 h-72 rounded-full bg-accent-cyan/5 blur-3xl" />
        <div className="absolute top-16 right-8 w-72 h-72 rounded-full bg-accent-violet/5 blur-3xl" />
      </div>

      {/* Header */}
      <div>
        <h1 className="text-3xl font-display text-white">My Courses</h1>
        <p className="text-white/50 text-sm mt-1">
          Continue your journey and master your skills in modern engineering.
        </p>
      </div>

      {/* Resume Banner */}
      {!loading && activeCourse && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 15 }}
          className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-accent-cyan/15 via-accent-violet/10 to-transparent border border-accent-cyan/20 p-6 md:p-8"
        >
          <div className="noise-overlay absolute inset-0 pointer-events-none opacity-20" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-accent-cyan/15 text-accent-cyan text-xs font-mono tracking-wider uppercase font-semibold">
                <Clock className="w-3.5 h-3.5" />
                Resume Learning
              </div>
              <h2 className="text-2xl font-semibold text-white">{activeCourse.title}</h2>
              <p className="text-white/60 text-sm">
                You left off on Module 4: Performance Audits. You are {activeCourse.progress}% through this course!
              </p>

              {/* Progress bar */}
              <div className="flex items-center gap-3 pt-2">
                <div className="h-2 w-full max-w-xs rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-accent-cyan to-accent-blue"
                    style={{ width: `${activeCourse.progress}%` }}
                  />
                </div>
                <span className="text-xs font-mono text-white/50">{activeCourse.progress}% completed</span>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex-shrink-0 flex items-center justify-center gap-2 bg-gradient-to-r from-accent-cyan to-accent-blue text-bg-base font-bold px-6 py-3.5 rounded-xl shadow-lg shadow-accent-cyan/15 hover:shadow-accent-cyan/25 transition-shadow cursor-pointer text-sm"
            >
              <Play className="w-4 h-4 fill-currentColor" />
              Resume Course
            </motion.button>
          </div>
        </motion.div>
      )}

      {/* Controls Bar */}
      <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between bg-bg-surface/50 border border-border-subtle rounded-2xl p-4">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/35" />
          <input
            type="text"
            placeholder="Filter by title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-bg-elevated border border-border-subtle rounded-xl pl-9 pr-4 py-2.5 text-sm text-white/60 placeholder:text-white/25 focus:outline-none focus:border-accent-cyan/40 focus:text-white transition-colors font-mono"
          />
        </div>

        {/* Filter buttons */}
        <div className="flex items-center gap-1 bg-bg-elevated border border-border-subtle p-1 rounded-xl">
          {(["all", "in-progress", "completed"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold capitalize transition-all cursor-pointer ${
                filter === t
                  ? "bg-white/10 text-white shadow-sm"
                  : "text-white/40 hover:text-white/80"
              }`}
            >
              {t.replace("-", " ")}
            </button>
          ))}
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-44 rounded-2xl bg-bg-surface border border-border-subtle animate-pulse" />
          ))}
        </div>
      )}

      {/* Course Grid */}
      {!loading && (
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredCourses.map((course, idx) => (
              <motion.div
                key={course.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
              >
                <CourseCard course={course} index={idx} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Empty State */}
      {!loading && filteredCourses.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12 border border-dashed border-white/10 rounded-2xl bg-bg-surface/20"
        >
          <BookOpen className="w-10 h-10 text-white/20 mx-auto mb-3" />
          <h3 className="text-white/60 font-semibold">No courses found</h3>
          <p className="text-white/30 text-xs mt-1">Try tweaking your search filters or browse other topics.</p>
        </motion.div>
      )}
    </div>
  );
}
