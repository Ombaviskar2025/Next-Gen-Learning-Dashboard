"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, Flame, BookOpen, AlertTriangle, MessageSquare, Trash2, CheckCheck, Inbox } from "lucide-react";

interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  category: "alert" | "course" | "system" | "social";
  read: boolean;
  icon: React.ElementType;
  color: string;
  bg: string;
}

const initialNotifications: Notification[] = [
  {
    id: "notif-1",
    title: "Streak Warning!",
    message: "Only 4 hours remaining to complete today's studies and save your 12-day flame streak.",
    time: "45m ago",
    category: "alert",
    read: false,
    icon: Flame,
    color: "text-accent-amber",
    bg: "bg-accent-amber/10 border-accent-amber/20",
  },
  {
    id: "notif-2",
    title: "Syllabus Update: Advanced React",
    message: "Your instructor uploaded 3 new lectures on Concurrent Mode and Server Components.",
    time: "2h ago",
    category: "course",
    read: false,
    icon: BookOpen,
    color: "text-accent-cyan",
    bg: "bg-accent-cyan/10 border-accent-cyan/20",
  },
  {
    id: "notif-3",
    title: "Assignment Graded: TS Generics",
    message: "Congratulations! You scored 92% on your TypeScript Generics coding evaluation.",
    time: "1d ago",
    category: "social",
    read: true,
    icon: MessageSquare,
    color: "text-accent-emerald",
    bg: "bg-accent-emerald/10 border-accent-emerald/20",
  },
  {
    id: "notif-4",
    title: "XP Multiplier Active",
    message: "Level 14 booster is active. All quiz completions will award +20% bonus XP for the next 24 hours.",
    time: "2d ago",
    category: "system",
    read: true,
    icon: AlertTriangle,
    color: "text-accent-violet",
    bg: "bg-accent-violet/10 border-accent-violet/20",
  },
];

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const unreadCount = notifications.filter((n) => !n.read).length;

  const filteredNotifications = notifications.filter((n) => {
    if (filter === "unread") return !n.read;
    return true;
  });

  const markAllRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  const toggleRead = (id: string) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, read: !n.read } : n))
    );
  };

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  return (
    <div className="space-y-6 pb-24 md:pb-6">
      {/* Background blur decorative element */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden h-72">
        <div className="absolute -top-16 -right-8 w-72 h-72 rounded-full bg-accent-violet/5 blur-3xl" />
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display text-white">Notifications</h1>
          <p className="text-white/50 text-sm mt-1">
            Stay in the loop with module updates, grading systems, and streaks.
          </p>
        </div>

        {unreadCount > 0 && (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={markAllRead}
            className="inline-flex items-center justify-center gap-2 bg-bg-surface border border-border-subtle hover:border-accent-cyan/35 text-xs text-white/70 hover:text-white px-4 py-2.5 rounded-xl cursor-pointer transition-colors"
          >
            <CheckCheck className="w-3.5 h-3.5" />
            Mark all as read
          </motion.button>
        )}
      </div>

      {/* Filter Options */}
      <div className="flex items-center gap-1 bg-bg-surface/50 border border-border-subtle p-1 rounded-xl w-fit">
        <button
          onClick={() => setFilter("all")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold capitalize transition-all cursor-pointer ${
            filter === "all" ? "bg-white/10 text-white" : "text-white/40 hover:text-white/80"
          }`}
        >
          All Inbox ({notifications.length})
        </button>
        <button
          onClick={() => setFilter("unread")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold capitalize transition-all cursor-pointer ${
            filter === "unread" ? "bg-white/10 text-white" : "text-white/40 hover:text-white/80"
          }`}
        >
          Unread ({unreadCount})
        </button>
      </div>

      {/* Notifications list */}
      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {filteredNotifications.map((notif) => {
            const Icon = notif.icon;
            return (
              <motion.div
                key={notif.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className={`relative overflow-hidden rounded-2xl border p-4 md:p-5 flex items-start justify-between gap-4 transition-all duration-300 ${
                  notif.read ? "bg-bg-surface/30 border-border-subtle" : `${notif.bg}`
                }`}
              >
                <div className="noise-overlay absolute inset-0 pointer-events-none opacity-10" />

                <div className="flex gap-4">
                  {/* Category icon */}
                  <div
                    className={`w-10 h-10 rounded-xl bg-bg-elevated/80 border border-border-subtle flex items-center justify-center flex-shrink-0 ${notif.color}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>

                  {/* Message body */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className={`text-sm font-semibold ${notif.read ? "text-white/60" : "text-white"}`}>
                        {notif.title}
                      </h3>
                      {!notif.read && (
                        <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan shadow-[0_0_10px_rgba(6,182,212,0.6)]" />
                      )}
                    </div>
                    <p className={`text-xs md:text-sm leading-relaxed max-w-2xl ${notif.read ? "text-white/40" : "text-white/70"}`}>
                      {notif.message}
                    </p>
                    <span className="text-[10px] font-mono text-white/30 block pt-1">{notif.time}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => toggleRead(notif.id)}
                    className="p-1.5 rounded-lg text-white/30 hover:text-white/70 hover:bg-white/5 transition-colors cursor-pointer"
                    title={notif.read ? "Mark as unread" : "Mark as read"}
                  >
                    <CheckCheck className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => deleteNotification(notif.id)}
                    className="p-1.5 rounded-lg text-white/30 hover:text-accent-rose hover:bg-accent-rose/10 transition-colors cursor-pointer"
                    title="Delete notification"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {filteredNotifications.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16 border border-dashed border-white/10 rounded-2xl bg-bg-surface/20"
          >
            <Inbox className="w-10 h-10 text-white/20 mx-auto mb-3" />
            <h3 className="text-white/55 font-semibold">No notifications</h3>
            <p className="text-white/25 text-xs mt-1">You are all caught up! Enjoy your day studying.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
