"use client";

import { motion } from "framer-motion";
import type { Course } from "@/types/course";
import HeroTile from "./HeroTile";
import CourseCard from "./CourseCard";
import ActivityTile from "./ActivityTile";
import StatsTile from "./StatsTile";

interface BentoGridProps {
  courses: Course[];
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const tileVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 200,
      damping: 24,
    },
  },
};

export default function BentoGrid({ courses }: BentoGridProps) {
  return (
    <motion.main
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pb-24 md:pb-6"
    >
      {/* Hero tile — spans 2 cols on lg */}
      <motion.div variants={tileVariants} className="lg:col-span-2">
        <HeroTile name="Alex" streak={12} />
      </motion.div>

      {/* Stats tile */}
      <motion.div variants={tileVariants}>
        <StatsTile />
      </motion.div>

      {/* Course cards — dynamic from Supabase */}
      {courses.map((course, i) => (
        <motion.div key={course.id} variants={tileVariants}>
          <CourseCard course={course} index={i} />
        </motion.div>
      ))}

      {/* Activity tile — spans 2 cols on lg when courses leave a gap */}
      <motion.div variants={tileVariants} className="md:col-span-2 lg:col-span-1">
        <ActivityTile />
      </motion.div>
    </motion.main>
  );
}
