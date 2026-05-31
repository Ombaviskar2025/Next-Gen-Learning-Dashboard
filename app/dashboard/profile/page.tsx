"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, Mail, Award, BookOpen, Clock, ShieldCheck, Check, Sparkles } from "lucide-react";

export default function ProfilePage() {
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "Alex",
    title: "Software Architect Apprentice",
    email: "alex@nexus.edu",
    bio: "Passionate about full-stack engineering, performance audits, and writing highly modular and interactive code bases.",
    goal: "Obtain React Architect certification and master Advanced TypeScript systems.",
    tier: "Gold Rank",
    xp: 4820,
    level: 14,
  });

  const [form, setForm] = useState({ ...profile });
  const [success, setSuccess] = useState(false);

  // Sync state from localStorage on mount (client-side only)
  useEffect(() => {
    const saved = localStorage.getItem("nexus-student-profile");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setProfile(parsed);
        setForm(parsed);
      } catch (err) {
        console.error("Failed to load profile:", err);
      }
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setProfile({ ...form });
    localStorage.setItem("nexus-student-profile", JSON.stringify(form));
    setEditing(false);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 pb-24 md:pb-6 relative">
      {/* Decorative gradient overlay */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden h-72">
        <div className="absolute -top-16 -left-8 w-72 h-72 rounded-full bg-accent-cyan/5 blur-3xl" />
        <div className="absolute top-16 right-8 w-72 h-72 rounded-full bg-accent-violet/5 blur-3xl" />
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="fixed top-6 right-6 z-50 bg-bg-surface border border-accent-emerald text-white px-5 py-3 rounded-2xl flex items-center gap-3 shadow-glow-emerald"
          >
            <div className="w-6 h-6 rounded-full bg-accent-emerald/20 text-accent-emerald flex items-center justify-center">
              <Check className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-semibold">Profile Saved!</p>
              <p className="text-[10px] text-white/40 font-mono">Changes synchronized successfully.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div>
        <h1 className="text-3xl font-display text-white">Student Profile</h1>
        <p className="text-white/50 text-sm mt-1">
          Customize your credentials and review your academic progress.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-bg-surface border border-border-subtle p-6 flex flex-col items-center justify-between text-center relative group"
        >
          <div className="noise-overlay absolute inset-0 pointer-events-none opacity-20" />

          {/* Profile Picture Frame */}
          <div className="relative mt-4">
            <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-accent-cyan to-accent-violet p-1 shadow-glow group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full rounded-[20px] bg-bg-surface flex items-center justify-center text-3xl font-display font-bold text-white select-none">
                {profile.name[0]}
              </div>
            </div>
            <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-bg-elevated border border-border flex items-center justify-center text-accent-cyan shadow">
              <ShieldCheck className="w-3.5 h-3.5" />
            </div>
          </div>

          <div className="mt-5 space-y-1">
            <h2 className="text-xl font-bold text-white flex items-center justify-center gap-1.5">
              {profile.name}
              <Sparkles className="w-4 h-4 text-accent-amber animate-pulse" />
            </h2>
            <p className="text-xs text-white/40 font-mono tracking-wider uppercase">{profile.title}</p>
          </div>

          <p className="mt-4 text-xs text-white/50 leading-relaxed px-2 font-mono">
            {profile.bio}
          </p>

          <div className="w-full border-t border-white/5 mt-6 pt-6 space-y-4">
            <div className="flex justify-between items-center text-xs">
              <span className="text-white/40 font-mono uppercase tracking-wider">Level Status</span>
              <span className="text-white font-semibold font-mono">Level {profile.level}</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-white/40 font-mono uppercase tracking-wider">Rank Division</span>
              <span className="text-accent-cyan font-semibold font-mono uppercase tracking-wider">{profile.tier}</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-white/40 font-mono uppercase tracking-wider">Academic email</span>
              <span className="text-white/60 font-mono">{profile.email}</span>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Edit Form / Details */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 rounded-2xl bg-bg-surface border border-border-subtle p-6 flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-sm font-semibold text-white uppercase tracking-widest">
              {editing ? "Configure Credentials" : "Credential details"}
            </h2>
            <button
              onClick={() => {
                if (editing) setForm({ ...profile });
                setEditing(!editing);
              }}
              className="text-xs font-mono text-accent-cyan hover:text-white transition-colors cursor-pointer"
            >
              {editing ? "Cancel Editing" : "Configure Profile"}
            </button>
          </div>

          {!editing ? (
            <div className="space-y-6">
              {/* Bio summary */}
              <div className="space-y-2">
                <span className="text-xs font-mono text-white/40 uppercase tracking-widest block">Biography</span>
                <p className="text-sm text-white/70 leading-relaxed font-mono bg-bg-elevated border border-white/5 p-4 rounded-xl">
                  {profile.bio}
                </p>
              </div>

              {/* Goal summary */}
              <div className="space-y-2">
                <span className="text-xs font-mono text-white/40 uppercase tracking-widest block">Primary Learning Goal</span>
                <p className="text-sm text-white/70 leading-relaxed font-mono bg-bg-elevated border border-white/5 p-4 rounded-xl">
                  {profile.goal}
                </p>
              </div>

              {/* Academic Stats summary */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                {[
                  { label: "XP Completed", val: `${profile.xp} XP`, sub: "180 XP to level up", icon: Award },
                  { label: "Enrolled Courses", val: "4 active", sub: "1 close to finish", icon: BookOpen },
                  { label: "Total study", val: "128 hours", sub: "avg 2.8 hrs / day", icon: Clock },
                ].map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div key={stat.label} className="border border-white/5 bg-bg-elevated/40 p-4 rounded-xl space-y-1">
                      <div className="flex items-center gap-1.5 text-accent-cyan mb-1">
                        <Icon className="w-4 h-4" />
                        <span className="text-[10px] font-mono uppercase tracking-widest text-white/40">{stat.label}</span>
                      </div>
                      <p className="text-lg font-display text-white font-semibold">{stat.val}</p>
                      <span className="text-[10px] text-white/30 font-mono block">{stat.sub}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-white/40 uppercase tracking-widest block">Public Display Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  className="w-full bg-bg-elevated border border-border-subtle rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-accent-cyan/40 transition-colors font-mono"
                />
              </div>

              {/* Title */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-white/40 uppercase tracking-widest block">Profile Title</label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  required
                  className="w-full bg-bg-elevated border border-border-subtle rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-accent-cyan/40 transition-colors font-mono"
                />
              </div>

              {/* Biography */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-white/40 uppercase tracking-widest block">Biography</label>
                <textarea
                  value={form.bio}
                  onChange={(e) => setForm({ ...form, bio: e.target.value })}
                  required
                  rows={3}
                  className="w-full bg-bg-elevated border border-border-subtle rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-accent-cyan/40 transition-colors font-mono resize-none"
                />
              </div>

              {/* Goal */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-white/40 uppercase tracking-widest block">Primary Learning Goal</label>
                <textarea
                  value={form.goal}
                  onChange={(e) => setForm({ ...form, goal: e.target.value })}
                  required
                  rows={2}
                  className="w-full bg-bg-elevated border border-border-subtle rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-accent-cyan/40 transition-colors font-mono resize-none"
                />
              </div>

              {/* Submit */}
              <div className="pt-2">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full bg-gradient-to-r from-accent-cyan to-accent-blue text-bg-base font-bold px-4 py-3 rounded-xl hover:shadow-glow cursor-pointer transition-shadow font-mono text-xs uppercase"
                >
                  Save Profile Changes
                </motion.button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
