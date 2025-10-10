"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Save, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function NewProjectPage() {
  const router = useRouter()

  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [image, setImage] = useState("")
  const [status, setStatus] = useState<"active" | "completed" | "pending">("active")

  // 🧠 Save to localStorage (simple prototype logic)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newProject = {
      id: Date.now(),
      title,
      description,
      image,
      status,
    }

    const stored = localStorage.getItem("ld-projects")
    const projects = stored ? JSON.parse(stored) : []
    localStorage.setItem("ld-projects", JSON.stringify([...projects, newProject]))

    // Redirect back to projects page
    router.push("/admin/projects")
  }

  return (
    <div className="max-w-3xl mx-auto py-12 px-4 sm:px-6 lg:px-10 text-[#F9F7F1]">
      {/* 🔙 Header */}
      <div className="flex items-center justify-between mb-10">
        <Link
          href="/admin/projects"
          className="flex items-center gap-2 text-[#D4AF37] hover:text-[#c49e2e] transition-all"
        >
          <ArrowLeft size={18} />
          Back to Projects
        </Link>
        <h1 className="text-2xl font-semibold text-[#D4AF37]">Add New Project</h1>
      </div>

      {/* 🧩 Form */}
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-8 bg-[#111]/70 border border-[#D4AF37]/20 rounded-2xl p-8 shadow-[0_0_20px_rgba(212,175,55,0.1)]"
      >
        {/* Title */}
        <div>
          <label className="block text-sm text-[#F9F7F1]/70 mb-2">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Modern Loft Design"
            required
            className="w-full bg-[#0B0B0B]/60 border border-[#D4AF37]/20 rounded-lg px-4 py-3 
                       text-[#F9F7F1] focus:outline-none focus:border-[#D4AF37] 
                       placeholder:text-[#F9F7F1]/30"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm text-[#F9F7F1]/70 mb-2">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe your project..."
            rows={4}
            required
            className="w-full bg-[#0B0B0B]/60 border border-[#D4AF37]/20 rounded-lg px-4 py-3 
                       text-[#F9F7F1] focus:outline-none focus:border-[#D4AF37] 
                       placeholder:text-[#F9F7F1]/30"
          ></textarea>
        </div>

        {/* Image URL */}
        <div>
          <label className="block text-sm text-[#F9F7F1]/70 mb-2">Image URL</label>
          <input
            type="url"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            placeholder="https://res.cloudinary.com/..."
            required
            className="w-full bg-[#0B0B0B]/60 border border-[#D4AF37]/20 rounded-lg px-4 py-3 
                       text-[#F9F7F1] focus:outline-none focus:border-[#D4AF37] 
                       placeholder:text-[#F9F7F1]/30"
          />
        </div>

        {/* Status */}
        <div>
          <label className="block text-sm text-[#F9F7F1]/70 mb-2">Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as any)}
            className="w-full bg-[#0B0B0B]/60 border border-[#D4AF37]/20 rounded-lg px-4 py-3 
                       text-[#F9F7F1] focus:outline-none focus:border-[#D4AF37]"
          >
            <option value="active">Active</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
          </select>
        </div>

        {/* Submit */}
        <div className="pt-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-[#D4AF37] text-black font-semibold py-3 rounded-lg hover:bg-[#c49e2e] transition-all"
          >
            <Save size={18} />
            Save Project
          </motion.button>
        </div>
      </motion.form>

      {/* Footer */}
      <p className="text-center text-xs text-[#F9F7F1]/50 mt-10">
        © {new Date().getFullYear()} Lightning Deco Admin
      </p>
    </div>
  )
}