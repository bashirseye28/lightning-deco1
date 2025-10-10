"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { usePathname } from "next/navigation"
import Sidebar from "@/components/admin/Sidebar"
import Topbar from "@/components/admin/Topbar"
import Link from "next/link"

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  // ✅ Lock body scroll when sidebar is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [mobileOpen])

  // ✅ Smart breadcrumbs (no duplicated "Admin")
  const crumbs = pathname
    .split("/")
    .filter(Boolean)
    .map((segment, i, arr) => ({
      label: segment.charAt(0).toUpperCase() + segment.slice(1),
      href: "/" + arr.slice(0, i + 1).join("/"),
    }))
    .filter((c) => c.label.toLowerCase() !== "(admin)") // remove route group segment

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#F9F7F1] flex flex-col relative overflow-x-hidden">
      {/* 🖥 Desktop Sidebar */}
      <aside className="hidden lg:flex fixed left-0 top-0 h-full w-[260px] bg-[#0B0B0B]/95 
                        border-r border-[#D4AF37]/20 backdrop-blur-xl z-40">
        <Sidebar />
      </aside>

      {/* 📱 Mobile Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* 📱 Mobile Sidebar Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.aside
            key="drawer"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 250, damping: 30 }}
            className="fixed top-0 left-0 z-[70] h-full w-[80%] max-w-[290px] 
                       bg-[#0B0B0B]/95 backdrop-blur-xl border-r border-[#D4AF37]/30 
                       shadow-[4px_0_25px_rgba(0,0,0,0.6)] rounded-r-2xl 
                       pt-[env(safe-area-inset-top)] overflow-y-auto"
          >
            <Sidebar onNavigate={() => setMobileOpen(false)} />
          </motion.aside>
        )}
      </AnimatePresence>

      {/* 🌐 Main Content Area */}
      <div className="flex-1 flex flex-col lg:pl-[260px] relative z-10 transition-all duration-300">
        {/* 🔝 Topbar (Breadcrumbs + Hamburger) */}
        <Topbar
          title="Lightning Deco Admin"
          crumbs={crumbs}
          onOpenSidebar={() => setMobileOpen(true)}
        />

        {/* 🧩 Page Content */}
        <main className="flex-1 px-4 sm:px-6 lg:px-10 py-8">
          {children}
        </main>

        {/* 🦶 Footer */}
        <footer className="px-4 sm:px-6 lg:px-10 py-6 border-t border-white/10 text-xs text-[#F9F7F1]/60">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <span>© {new Date().getFullYear()} Lightning Deco — Admin</span>
            <Link
              href="/"
              className="hover:text-[#D4AF37] transition-colors duration-200"
            >
              View Website
            </Link>
          </div>
        </footer>
      </div>
    </div>
  )
}