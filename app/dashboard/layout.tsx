import Sidebar from "@/components/dashboard/Sidebar";
import MobileNav from "@/components/dashboard/MobileNav";
import Link from "next/link";
import { Search, Bell } from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden bg-bg-base">
      {/* Desktop sidebar */}
      <Sidebar />

      {/* Main content area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="flex-shrink-0 flex items-center justify-between px-5 py-4 border-b border-border-subtle bg-bg-base/80 backdrop-blur-sm">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              type="search"
              placeholder="Search courses, topics..."
              className="w-full bg-bg-elevated border border-border-subtle rounded-xl pl-9 pr-4 py-2 text-sm text-white/60 placeholder:text-white/25 focus:outline-none focus:border-accent-cyan/40 focus:text-white transition-colors font-mono"
            />
          </div>
          <div className="flex items-center gap-3 ml-4">
            <Link
              href="/dashboard/notifications"
              className="relative w-9 h-9 rounded-xl bg-bg-elevated border border-border-subtle flex items-center justify-center text-white/40 hover:text-white/80 transition-colors cursor-pointer"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-accent-cyan" />
            </Link>
            <Link
              href="/dashboard/profile"
              className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent-cyan to-accent-violet flex items-center justify-center text-sm font-bold text-bg-base cursor-pointer select-none"
            >
              A
            </Link>
          </div>
        </header>

        {/* Scrollable content */}
        <section className="flex-1 overflow-y-auto px-4 md:px-6 py-5">
          {children}
        </section>
      </div>

      {/* Mobile bottom nav */}
      <MobileNav />
    </div>
  );
}
