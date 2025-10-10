"use client"

import "@/app/(site)/globals.css"
import Sidebar from "@/components/admin/Sidebar"
import Topbar from "@/components/admin/Topbar"
import MobileNav from "@/components/admin/MobileNav"
import Link from "next/link"

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#F9F7F1] relative flex flex-col lg:flex-row">
      {/* 🖥 Desktop Sidebar */}
      <aside
        className="hidden lg:flex fixed left-0 top-0 h-full w-[270px]
                   bg-[#0B0B0B]/95 backdrop-blur-xl border-r border-[#D4AF37]/20 z-40"
      >
        <Sidebar />
      </aside>

      {/* 🌕 Main Content Area */}
      <div
        className="flex flex-col flex-1 lg:ml-[270px] min-h-screen 
                   relative z-10 bg-[#0B0B0B]"
      >
        {/* 🔝 Topbar */}
        <header className="sticky top-0 z-30 bg-[#0B0B0B]/90 backdrop-blur-md border-b border-[#D4AF37]/10">
          <Topbar
            title="Lightning Deco Admin"
            crumbs={[{ label: "Admin", href: "/admin" }]}
          />
        </header>

        {/* 🧩 Scrollable Page Content */}
        <main
          className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-10 py-10 
                     scrollbar-thin scrollbar-thumb-[#D4AF37]/30 scrollbar-track-transparent"
        >
          <div className="max-w-7xl mx-auto">{children}</div>
        </main>

        {/* 🦶 Footer */}
        <footer
          className="px-4 sm:px-6 lg:px-10 py-6 border-t border-white/10 
                     text-xs text-[#F9F7F1]/60 bg-[#0B0B0B]/90 backdrop-blur-sm"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <span>© {new Date().getFullYear()} Lightning Deco — Admin Dashboard</span>
            <div className="flex items-center gap-4">
              <Link
                href="/"
                className="hover:text-[#D4AF37] transition-colors duration-200"
              >
                View Website
              </Link>
            </div>
          </div>
        </footer>
      </div>

      {/* 📱 Mobile Navigation Bar */}
      <MobileNav />
    </div>
  )
}