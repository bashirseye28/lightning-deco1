"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { Menu, ChevronRight, Home } from "lucide-react"

type Crumb = { label: string; href?: string }

export default function Topbar({
  title,
  crumbs = [],
  onOpenSidebar,
}: {
  title: string
  crumbs?: Crumb[]
  onOpenSidebar?: () => void
}) {
  const [shadow, setShadow] = useState(false)

  return (
    <div
      onScrollCapture={(e) => setShadow((e.target as HTMLElement).scrollTop > 2)}
      className="sticky top-0 z-30 bg-[#0B0B0B]/70 backdrop-blur-xl border-b border-white/10"
    >
      <div className="h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Mobile: open sidebar */}
        <button
          onClick={onOpenSidebar}
          className="lg:hidden p-2 rounded-lg border border-white/10 text-[#F9F7F1]/80 hover:text-white hover:border-white/20"
          aria-label="Open Menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-xs text-[#F9F7F1]/70">
          <Link href="/admin" className="hover:text-[#D4AF37] flex items-center gap-1">
            <Home className="h-4 w-4" />
            <span>Admin</span>
          </Link>
          {crumbs.map((c, i) => (
            <span key={i} className="flex items-center gap-2">
              <ChevronRight className="h-4 w-4 opacity-60" />
              {c.href ? (
                <Link href={c.href} className="hover:text-[#D4AF37]">
                  {c.label}
                </Link>
              ) : (
                <span className="text-[#D4AF37]">{c.label}</span>
              )}
            </span>
          ))}
        </div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="ml-auto hidden md:block text-sm tracking-[0.2em] uppercase text-[#D4AF37]"
        >
          {title}
        </motion.h1>
      </div>

      <AnimatePresence>
        {shadow && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent"
          />
        )}
      </AnimatePresence>
    </div>
  )
}