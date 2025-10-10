"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  FolderKanban,
  Images,
  Video,
  LogOut,
  ChevronRight,
} from "lucide-react";
import { motion } from "framer-motion";
import { useEffect } from "react";

interface SidebarProps {
  onNavigate?: () => void;
}

const navItems = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Projects", href: "/admin/projects", icon: FolderKanban },
  { label: "Gallery", href: "/admin/gallery", icon: Images },
  { label: "Videos", href: "/admin/videos", icon: Video },
];

export default function Sidebar({ onNavigate }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  // ✅ Session check — redirect if user not logged in
  useEffect(() => {
    const isLoggedIn =
      typeof window !== "undefined" &&
      (localStorage.getItem("ld-admin") === "true" ||
        document.cookie.includes("ld-admin=true"));

    if (!isLoggedIn) {
      router.replace("/admin/login");
    }
  }, [router]);

  // ✅ Logout handler
  const handleLogout = () => {
    localStorage.removeItem("ld-admin");
    document.cookie = "ld-admin=; Max-Age=0; path=/";
    router.push("/admin/login");
  };

  return (
    <aside
      className={`
        flex flex-col justify-between h-full w-full transition-colors duration-300
        /* 🌕 Mobile (light) */
        bg-white text-black border-b border-[#E5E5E5] shadow-[0_6px_25px_rgba(0,0,0,0.15)]
        rounded-b-3xl
        /* 🌑 Desktop (dark) */
        lg:rounded-none lg:shadow-none lg:border-b-0 lg:border-r lg:border-[#D4AF37]/20
        lg:bg-[#0B0B0B]/95 lg:text-[#F9F7F1]
        backdrop-blur-xl
      `}
    >
      {/* ✨ Header */}
      <div className="p-6 border-b border-[#E5E5E5] lg:border-[#D4AF37]/20 flex items-center justify-between">
        <Link
          href="/admin"
          onClick={onNavigate}
          className="flex items-center gap-3 group"
        >
          <motion.img
            src="https://res.cloudinary.com/dnmoy5wua/image/upload/v1759286481/EvaLogo_oqkhvm.jpg"
            alt="Lightning Deco Logo"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-10 h-10 rounded-full object-cover shadow-md"
          />
          <h1 className="text-lg font-playfair italic font-semibold text-[#D4AF37] group-hover:text-[#B38E1C] transition-colors">
            Lightning Deco
          </h1>
        </Link>
      </div>

      {/* 🧭 Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        {navItems.map(({ label, href, icon: Icon }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              onClick={onNavigate}
              className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl text-sm font-medium tracking-wide transition-all duration-300
                ${
                  isActive
                    ? "bg-[#D4AF37]/10 border border-[#D4AF37]/40 shadow-[0_0_15px_rgba(212,175,55,0.2)] text-[#D4AF37]"
                    : "text-black hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 lg:text-[#F9F7F1]/85 lg:hover:text-[#D4AF37]"
                }`}
            >
              <div className="flex items-center gap-3">
                <Icon size={18} />
                <span>{label}</span>
              </div>
              <ChevronRight
                size={16}
                className={`transition-transform ${
                  isActive ? "translate-x-[2px] text-[#D4AF37]" : "opacity-40"
                }`}
              />
            </Link>
          );
        })}
      </nav>

      {/* 🪶 Footer */}
      <div className="p-5 border-t border-[#E5E5E5] lg:border-[#D4AF37]/20 text-sm">
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 py-2 rounded-lg 
                     border border-[#D4AF37]/40 hover:border-[#D4AF37]/60
                     text-[#D4AF37] hover:text-black hover:bg-[#D4AF37]
                     transition-all duration-300"
        >
          <LogOut size={16} />
          Logout
        </button>

        <p className="text-center mt-4 text-xs text-[#6B6B6B] lg:text-[#F9F7F1]/40">
          v1.0.0 — Admin Panel
        </p>
      </div>
    </aside>
  );
}