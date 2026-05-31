"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { LayoutDashboard, BookOpen, BarChart2, Trophy, User } from "lucide-react";
import { cn } from "@/lib/utils";

const mobileNav = [
  { id: "dashboard", label: "Home", icon: LayoutDashboard },
  { id: "courses", label: "Courses", icon: BookOpen },
  { id: "progress", label: "Progress", icon: BarChart2 },
  { id: "achievements", label: "Trophies", icon: Trophy },
  { id: "profile", label: "Profile", icon: User },
];

export default function MobileNav() {
  const pathname = usePathname();

  // Determine active item based on current URL path
  let active = "dashboard";
  if (pathname.includes("/dashboard/courses")) {
    active = "courses";
  } else if (pathname.includes("/dashboard/progress")) {
    active = "progress";
  } else if (pathname.includes("/dashboard/achievements")) {
    active = "achievements";
  } else if (pathname.includes("/dashboard/profile")) {
    active = "profile";
  }

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 md:hidden z-50 bg-bg-surface/95 backdrop-blur-xl border-t border-border-subtle"
      aria-label="Mobile navigation"
    >
      <div className="flex items-center justify-around px-2 py-2 pb-safe">
        {mobileNav.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          const href = item.id === "dashboard" ? "/dashboard" : `/dashboard/${item.id}`;
          return (
            <Link
              key={item.id}
              href={href}
              className="relative flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl cursor-pointer"
            >
              {isActive && (
                <motion.div
                  layoutId="mobile-active"
                  className="absolute inset-0 rounded-xl bg-accent-cyan/10"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span
                className={cn(
                  "relative transition-colors",
                  isActive ? "text-accent-cyan" : "text-white/30"
                )}
              >
                <Icon className="w-5 h-5" />
              </span>
              <span
                className={cn(
                  "relative text-[10px] font-medium transition-colors",
                  isActive ? "text-accent-cyan" : "text-white/30"
                )}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
