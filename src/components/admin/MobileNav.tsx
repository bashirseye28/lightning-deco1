"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  LayoutDashboard,
  FolderKanban,
  Images,
  Video,
  LogOut,
} from "lucide-react"
import { motion } from "framer-motion"
import { useEffect } from "react"

export default function MobileNav() {
  const pathname = usePathname()
  const router = useRouter()

  const navItems = [
    { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { label: "Projects", href: "/admin/projects", icon: FolderKanban },
    { label: "Gallery", href: "/admin/gallery", icon: Images },
    { label: "Videos", href: "/admin/videos", icon: Video },
  ]

  // ✅ Session check — if not logged in, redirect to login
  useEffect(() => {
    const isLoggedIn =
      typeof window !== "undefined" &&
      (localStorage.getItem("ld-admin") === "true" ||
        document.cookie.includes("ld-admin=true"))

    if (!isLoggedIn) {
      router.replace("/admin/login")
    }
  }, [router])

  // ✅ Logout logic
  const handleLogout = () => {
    localStorage.removeItem("ld-admin")
    document.cookie = "ld-admin=; Max-Age=0; path=/"
    router.push("/admin/login")
  }

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-[80]
                 flex justify-around items-center gap-1
                 bg-black/80 backdrop-blur-xl border-t border-[#D4AF37]/20
                 py-3 px-2 lg:hidden shadow-[0_-2px_25px_rgba(0,0,0,0.45)]"
    >
      {navItems.map(({ href, label, icon: Icon }) => {
        const active = pathname === href
        return (
          <Link
            key={href}
            href={href}
            className="relative flex flex-col items-center justify-center group text-[11px] font-medium tracking-wide"
          >
            {active && (
              <motion.span
                layoutId="nav-glow"
                className="absolute -top-2 w-10 h-10 rounded-full bg-[#D4AF37]/30 blur-xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              />
            )}

            <Icon
              size={20}
              strokeWidth={1.8}
              className={`mb-[2px] z-10 transition-transform duration-200 ${
                active
                  ? "text-[#D4AF37] scale-110 drop-shadow-[0_0_8px_rgba(212,175,55,0.6)]"
                  : "text-[#F9F7F1]/70 group-hover:text-[#D4AF37]"
              }`}
            />

            <span
              className={`z-10 transition-colors ${
                active ? "text-[#D4AF37]" : "text-[#F9F7F1]/70"
              }`}
            >
              {label}
            </span>
          </Link>
        )
      })}

      {/* 🔴 Logout button */}
      <button
        onClick={handleLogout}
        className="flex flex-col items-center justify-center text-[11px] 
                   text-red-400 hover:text-red-300 transition-all"
      >
        <LogOut size={20} strokeWidth={1.8} className="mb-[2px]" />
        Logout
      </button>
    </nav>
  )
}