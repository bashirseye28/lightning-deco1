//src/components/admin/Topbar.tsx
"use client";

import { Menu, Home } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

interface Crumb {
  label: string;
  href?: string;
}

interface TopbarProps {
  title?: string;
  crumbs?: Crumb[];
  onOpenSidebar?: () => void;
}

export default function Topbar({
  title,
  crumbs = [],
  onOpenSidebar,
}: TopbarProps) {
  return (
    <header
      className="sticky top-0 z-40 w-full bg-[#0B0B0B]/90 backdrop-blur-lg 
                 border-b border-[#D4AF37]/20 flex items-center justify-between 
                 px-4 sm:px-6 lg:px-10 h-[64px] select-none"
    >
      {/* 🍔 Hamburger (mobile only) */}
      <button
        onClick={() => onOpenSidebar?.()} // safe optional call
        aria-label="Open menu"
        className="flex items-center justify-center w-10 h-10 rounded-xl 
             text-[#D4AF37] hover:bg-[#D4AF37]/10 active:scale-95 
             transition-all duration-200 lg:hidden"
      >
        <Menu size={22} strokeWidth={1.7} />
      </button>

      {/* 🧭 Breadcrumb Navigation */}
      <div className="flex flex-col flex-1 items-center lg:items-start text-center lg:text-left">
        <nav className="flex items-center gap-2 text-sm text-[#F9F7F1]/75 justify-center lg:justify-start">
          <Link
            href="/admin"
            className="flex items-center gap-1 hover:text-[#D4AF37] transition-colors"
          >
            <Home size={16} strokeWidth={1.6} />
            <span>Admin</span>
          </Link>

          {crumbs.map((crumb, i) => (
            <motion.span
              key={i}
              className="flex items-center gap-2 text-[#D4AF37]/80"
              initial={{ opacity: 0, x: 5 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25, delay: i * 0.06 }}
            >
              ›
              {crumb.href ? (
                <Link href={crumb.href} className="hover:text-[#F9F7F1]">
                  {crumb.label}
                </Link>
              ) : (
                <span>{crumb.label}</span>
              )}
            </motion.span>
          ))}
        </nav>

        {/* ✨ Animated gold underline */}
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: "100%", opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mt-1 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent rounded-full w-full max-w-[180px]"
        />
      </div>

      {/* 🪶 Title (desktop only) */}
      <motion.div
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="hidden lg:block text-sm text-[#D4AF37] font-medium tracking-wide"
      >
        {title || "Lightning Deco Admin"}
      </motion.div>
    </header>
  );
}
