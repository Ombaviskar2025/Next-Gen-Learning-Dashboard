"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, RefreshCw } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Dashboard error:", error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="w-16 h-16 rounded-2xl bg-accent-rose/10 border border-accent-rose/20 flex items-center justify-center"
      >
        <AlertTriangle className="w-8 h-8 text-accent-rose" />
      </motion.div>
      <div className="space-y-2">
        <h2 className="text-xl font-display text-white">
          Something went wrong
        </h2>
        <p className="text-white/40 text-sm max-w-sm font-mono">
          {error.message || "Failed to load dashboard data. Please check your Supabase configuration."}
        </p>
      </div>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={reset}
        className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-bg-elevated border border-border text-sm text-white/70 hover:text-white hover:border-accent-cyan/50 transition-colors cursor-pointer"
      >
        <RefreshCw className="w-4 h-4" />
        Try again
      </motion.button>
    </div>
  );
}
