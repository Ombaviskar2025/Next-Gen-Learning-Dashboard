"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  BookOpen,
  BarChart2,
  Trophy,
  Settings,
  ChevronLeft,
  Zap,
  Bell,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
  id: string;
  label: string;
  icon: React.ElementType;
  badge?: number;
}

const navItems: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "courses", label: "My Courses", icon: BookOpen, badge: 4 },
  { id: "progress", label: "Progress", icon: BarChart2 },
  { id: "achievements", label: "Achievements", icon: Trophy },
  { id: "notifications", label: "Notifications", icon: Bell, badge: 3 },
];

const bottomItems: NavItem[] = [
  { id: "profile", label: "Profile", icon: User },
  { id: "settings", label: "Settings", icon: Settings },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  // Determine active item based on current URL path
  let activeItem = "dashboard";
  if (pathname.includes("/dashboard/courses")) {
    activeItem = "courses";
  } else if (pathname.includes("/dashboard/progress")) {
    activeItem = "progress";
  } else if (pathname.includes("/dashboard/achievements")) {
    activeItem = "achievements";
  } else if (pathname.includes("/dashboard/notifications")) {
    activeItem = "notifications";
  } else if (pathname.includes("/dashboard/profile")) {
    activeItem = "profile";
  } else if (pathname.includes("/dashboard/settings")) {
    activeItem = "settings";
  }

  return (
    <motion.nav
      animate={{ width: collapsed ? 72 : 220 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="relative hidden md:flex flex-col h-screen bg-bg-surface border-r border-border-subtle flex-shrink-0 overflow-hidden"
      aria-label="Main navigation"
    >
      {/* Ambient glow */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-glow-cyan opacity-30 pointer-events-none" />

      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-border-subtle relative z-10">
        <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-accent-cyan to-accent-blue flex items-center justify-center shadow-glow">
          <Zap className="w-4 h-4 text-bg-base" fill="currentColor" />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.15 }}
              className="font-display text-lg text-white tracking-wide whitespace-nowrap"
            >
              Nexus
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Nav items */}
      <div className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const href = item.id === "dashboard" ? "/dashboard" : `/dashboard/${item.id}`;
          return (
            <NavButton
              key={item.id}
              item={item}
              collapsed={collapsed}
              isActive={activeItem === item.id}
              href={href}
            />
          );
        })}
      </div>

      {/* Bottom items */}
      <div className="px-2 py-3 border-t border-border-subtle space-y-1">
        {bottomItems.map((item) => {
          const href = `/dashboard/${item.id}`;
          return (
            <NavButton
              key={item.id}
              item={item}
              collapsed={collapsed}
              isActive={activeItem === item.id}
              href={href}
            />
          );
        })}
      </div>

      {/* Collapse toggle */}
      <motion.button
        onClick={() => setCollapsed(!collapsed)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="absolute -right-3 top-16 w-6 h-6 rounded-full bg-bg-elevated border border-border flex items-center justify-center z-20 cursor-pointer hover:border-accent-cyan/50 transition-colors"
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        <motion.div
          animate={{ rotate: collapsed ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
        >
          <ChevronLeft className="w-3 h-3 text-white/60" />
        </motion.div>
      </motion.button>
    </motion.nav>
  );
}

function NavButton({
  item,
  collapsed,
  isActive,
  href,
}: {
  item: NavItem;
  collapsed: boolean;
  isActive: boolean;
  href: string;
}) {
  const Icon = item.icon;

  return (
    <Link
      href={href}
      className={cn(
        "relative w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors group cursor-pointer",
        isActive
          ? "text-white"
          : "text-white/40 hover:text-white/80"
      )}
    >
      {/* Active background with layoutId for smooth transitions */}
      {isActive && (
        <motion.div
          layoutId="sidebar-active-bg"
          className="absolute inset-0 rounded-lg bg-white/08 border border-accent-cyan/20"
          style={{
            background:
              "linear-gradient(135deg, rgba(0,212,255,0.08) 0%, rgba(59,130,246,0.05) 100%)",
          }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
        />
      )}

      <span className={cn("relative flex-shrink-0 transition-colors", isActive && "text-accent-cyan")}>
        <Icon className="w-4 h-4" />
      </span>

      <AnimatePresence>
        {!collapsed && (
          <motion.span
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -6 }}
            transition={{ duration: 0.15 }}
            className="relative flex-1 text-left whitespace-nowrap font-medium"
          >
            {item.label}
          </motion.span>
        )}
      </AnimatePresence>

      {/* Badge */}
      {item.badge && !collapsed && (
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="relative ml-auto text-xs bg-accent-cyan/20 text-accent-cyan rounded-full px-1.5 py-0.5 font-mono font-medium"
        >
          {item.badge}
        </motion.span>
      )}
    </Link>
  );
}
