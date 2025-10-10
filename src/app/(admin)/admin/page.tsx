//src/app/(admin)/admin/page.tsx

"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, LayoutDashboard, Images, FolderKanban } from "lucide-react"

export default function AdminDashboardPage() {
  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#F9F7F1] px-4 sm:px-6 lg:px-10 py-12">
      {/* Header Section */}
      <div className="mb-12 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-playfair italic font-semibold mb-4"
        >
          Lightning Deco Admin
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-[#D4AF37]/80 text-sm uppercase tracking-[0.25em]"
        >
          Manage projects, gallery & featured content
        </motion.p>
      </div>

      {/* Dashboard Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto"
      >
        {/* Projects Manager */}
        <DashboardCard
          title="Projects"
          description="Create, edit, and feature your interior design projects."
          icon={<FolderKanban size={26} />}
          href="/admin/projects"
        />

        {/* Gallery Manager */}
        <DashboardCard
          title="Gallery"
          description="Add or remove photos and videos showcased in the gallery."
          icon={<Images size={26} />}
          href="/admin/gallery"
        />

        {/* System Overview */}
        <DashboardCard
          title="Overview"
          description="View stats, manage users, or customize global settings."
          icon={<LayoutDashboard size={26} />}
          href="/admin/overview"
        />
      </motion.div>

      {/* Footer */}
      <div className="text-center mt-16 text-sm text-[#F9F7F1]/60">
        © {new Date().getFullYear()} Lightning Deco Admin Panel
      </div>
    </div>
  )
}

/* ✅ Reusable Dashboard Card */
function DashboardCard({
  title,
  description,
  icon,
  href,
}: {
  title: string
  description: string
  icon: React.ReactNode
  href: string
}) {
  return (
    <Link href={href}>
      <motion.div
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        className="group relative bg-[#111]/60 hover:bg-[#151515] border border-[#D4AF37]/20 rounded-2xl p-6 h-full cursor-pointer transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.05)] hover:shadow-[0_0_25px_rgba(212,175,55,0.15)]"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="text-[#D4AF37]">{icon}</div>
          <ArrowRight
            size={20}
            className="text-[#D4AF37] opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-[-5px] group-hover:translate-x-[0px]"
          />
        </div>
        <h3 className="text-xl font-semibold font-playfair italic mb-2 text-[#F9F7F1]">
          {title}
        </h3>
        <p className="text-sm text-[#F9F7F1]/70 leading-relaxed">{description}</p>
      </motion.div>
    </Link>
  )
}