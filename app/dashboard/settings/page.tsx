"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Settings, Bell, Palette, Shield, Sliders, Check, HelpCircle, Save } from "lucide-react";

export default function SettingsPage() {
  // Setting states
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [pushNotifs, setPushNotifs] = useState(true);
  const [streakReminders, setStreakReminders] = useState(true);
  
  const [stiffness, setStiffness] = useState(300);
  const [noiseOverlay, setNoiseOverlay] = useState(true);
  const [privateProfile, setPrivateProfile] = useState(false);

  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  // Sync settings from localStorage on mount (client-side only)
  useEffect(() => {
    const saved = localStorage.getItem("nexus-app-settings");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.emailAlerts !== undefined) setEmailAlerts(parsed.emailAlerts);
        if (parsed.pushNotifs !== undefined) setPushNotifs(parsed.pushNotifs);
        if (parsed.streakReminders !== undefined) setStreakReminders(parsed.streakReminders);
        if (parsed.stiffness !== undefined) setStiffness(parsed.stiffness);
        if (parsed.noiseOverlay !== undefined) setNoiseOverlay(parsed.noiseOverlay);
        if (parsed.privateProfile !== undefined) setPrivateProfile(parsed.privateProfile);
      } catch (err) {
        console.error("Failed to load settings:", err);
      }
    }
  }, []);

  const handleSave = () => {
    setSaving(true);
    
    // Save to localStorage
    const settingsObj = {
      emailAlerts,
      pushNotifs,
      streakReminders,
      stiffness,
      noiseOverlay,
      privateProfile,
    };
    localStorage.setItem("nexus-app-settings", JSON.stringify(settingsObj));

    setTimeout(() => {
      setSaving(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }, 1000);
  };

  return (
    <div className="space-y-6 pb-24 md:pb-6 relative">
      {/* Decorative gradient overlay */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden h-72">
        <div className="absolute -top-16 right-0 w-80 h-80 rounded-full bg-accent-cyan/5 blur-3xl" />
      </div>

      {/* Success Toast */}
      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="fixed top-6 right-6 z-50 bg-bg-surface border border-accent-cyan text-white px-5 py-3 rounded-2xl flex items-center gap-3 shadow-glow"
          >
            <div className="w-6 h-6 rounded-full bg-accent-cyan/20 text-accent-cyan flex items-center justify-center">
              <Check className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-semibold">Settings Synchronized!</p>
              <p className="text-[10px] text-white/40 font-mono">App configurations saved locally.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display text-white">App Settings</h1>
          <p className="text-white/50 text-sm mt-1">
            Customize notifications, performance parameters, and account controls.
          </p>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-accent-cyan to-accent-blue text-bg-base font-bold px-5 py-3 rounded-xl hover:shadow-glow cursor-pointer transition-shadow font-mono text-xs uppercase"
        >
          {saving ? (
            <div className="w-4 h-4 border-2 border-bg-base border-t-transparent rounded-full animate-spin" />
          ) : (
            <Save className="w-4 h-4" />
          )}
          {saving ? "Saving..." : "Save Settings"}
        </motion.button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Navigation/Sidebar of settings (Static descriptions) */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-border-subtle bg-bg-surface/50 p-5 space-y-4">
            <h2 className="text-xs font-mono text-white/40 uppercase tracking-widest">Configuration Logs</h2>
            <div className="space-y-3">
              {[
                { title: "System Info", val: "Next.js 14 (App Router)" },
                { title: "Animations", val: "Framer Motion Spring Physics" },
                { title: "Style Sheet", val: "Tailwind CSS v3" },
                { title: "Active Profile", val: "alex@nexus.edu" },
              ].map((log) => (
                <div key={log.title} className="flex justify-between items-center text-xs">
                  <span className="text-white/30 font-mono">{log.title}</span>
                  <span className="text-white/60 font-mono">{log.val}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="rounded-2xl border border-white/5 bg-bg-surface/20 p-5 flex items-start gap-3">
            <HelpCircle className="w-5 h-5 text-accent-cyan flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h3 className="text-xs font-semibold text-white/80">Need Assistance?</h3>
              <p className="text-[11px] text-white/40 leading-relaxed font-mono">
                Explore the official documentation or trigger `/goal` to let me audit your workspace parameters automatically.
              </p>
            </div>
          </div>
        </div>

        {/* Setting options panels */}
        <div className="lg:col-span-2 space-y-4">
          {/* Notification settings */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-border-subtle bg-bg-surface p-5 space-y-4"
          >
            <div className="flex items-center gap-2 border-b border-white/5 pb-3">
              <Bell className="w-4 h-4 text-accent-cyan" />
              <h2 className="text-sm font-semibold text-white uppercase tracking-widest">Notification Channels</h2>
            </div>

            <div className="space-y-4 pt-1">
              {[
                {
                  title: "Email Notifications",
                  desc: "Send weekly cohort updates and grading system score card summaries.",
                  state: emailAlerts,
                  set: setEmailAlerts,
                },
                {
                  title: "Browser Push Alerts",
                  desc: "Pop-up desktop alerts when assignments are graded or new lectures are added.",
                  state: pushNotifs,
                  set: setPushNotifs,
                },
                {
                  title: "Study Streak Reminders",
                  desc: "Send high-priority warning emails 4 hours before streak expiration.",
                  state: streakReminders,
                  set: setStreakReminders,
                },
              ].map((toggle) => (
                <div key={toggle.title} className="flex items-center justify-between gap-4">
                  <div className="space-y-0.5">
                    <h3 className="text-xs font-semibold text-white/90">{toggle.title}</h3>
                    <p className="text-[11px] text-white/40 leading-relaxed max-w-md">{toggle.desc}</p>
                  </div>
                  {/* Custom Toggle Switch */}
                  <button
                    onClick={() => toggle.set(!toggle.state)}
                    className={`w-10 h-5.5 rounded-full p-0.5 transition-colors duration-300 relative flex-shrink-0 cursor-pointer ${
                      toggle.state ? "bg-accent-cyan" : "bg-white/10"
                    }`}
                  >
                    <motion.div
                      layout
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      className="w-4.5 h-4.5 rounded-full bg-bg-base"
                      style={{ marginLeft: toggle.state ? "18px" : "0px" }}
                    />
                  </button>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Aesthetic options */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="rounded-2xl border border-border-subtle bg-bg-surface p-5 space-y-4"
          >
            <div className="flex items-center gap-2 border-b border-white/5 pb-3">
              <Sliders className="w-4 h-4 text-accent-violet" />
              <h2 className="text-sm font-semibold text-white uppercase tracking-widest">Interface Mechanics</h2>
            </div>

            <div className="space-y-4 pt-1">
              {/* Noise overlay */}
              <div className="flex items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <h3 className="text-xs font-semibold text-white/90">SVG Grain Noise Texture</h3>
                  <p className="text-[11px] text-white/40 leading-relaxed">Overlay a subtle noise texture on dashboard tiles for high-end tactical depth.</p>
                </div>
                <button
                  onClick={() => setNoiseOverlay(!noiseOverlay)}
                  className={`w-10 h-5.5 rounded-full p-0.5 transition-colors duration-300 relative flex-shrink-0 cursor-pointer ${
                    noiseOverlay ? "bg-accent-violet" : "bg-white/10"
                  }`}
                >
                  <motion.div
                    layout
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    className="w-4.5 h-4.5 rounded-full bg-bg-base"
                    style={{ marginLeft: noiseOverlay ? "18px" : "0px" }}
                  />
                </button>
              </div>

              {/* Slider for spring physics */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-white/90 font-semibold">Framer Spring Stiffness</span>
                  <span className="text-accent-violet font-mono">{stiffness} N/m</span>
                </div>
                <p className="text-[11px] text-white/40 leading-relaxed">
                  Controls the responsiveness of spring hover animations across course tiles and grids.
                </p>
                <div className="pt-2">
                  <input
                    type="range"
                    min="100"
                    max="500"
                    step="50"
                    value={stiffness}
                    onChange={(e) => setStiffness(Number(e.target.value))}
                    className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-accent-violet focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Privacy & Security */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-2xl border border-border-subtle bg-bg-surface p-5 space-y-4"
          >
            <div className="flex items-center gap-2 border-b border-white/5 pb-3">
              <Shield className="w-4 h-4 text-accent-emerald" />
              <h2 className="text-sm font-semibold text-white uppercase tracking-widest">Privacy Controls</h2>
            </div>

            <div className="space-y-4 pt-1">
              <div className="flex items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <h3 className="text-xs font-semibold text-white/90">Incognito Study Profile</h3>
                  <p className="text-[11px] text-white/40 leading-relaxed">Hide active status, rank level, and badge counts from the leaderboard.</p>
                </div>
                <button
                  onClick={() => setPrivateProfile(!privateProfile)}
                  className={`w-10 h-5.5 rounded-full p-0.5 transition-colors duration-300 relative flex-shrink-0 cursor-pointer ${
                    privateProfile ? "bg-accent-emerald" : "bg-white/10"
                  }`}
                >
                  <motion.div
                    layout
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    className="w-4.5 h-4.5 rounded-full bg-bg-base"
                    style={{ marginLeft: privateProfile ? "18px" : "0px" }}
                  />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
