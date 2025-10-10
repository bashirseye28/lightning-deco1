"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { PlusCircle, FolderKanban, Edit, Trash2, Eye } from "lucide-react"
import Link from "next/link"

interface Project {
  id: number
  title: string
  description: string
  status: "active" | "completed" | "pending"
  image: string
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])

  // ✅ Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("ld-projects")
    if (stored) setProjects(JSON.parse(stored))
  }, [])

  // ✅ Delete from both state & storage
  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this project?")) {
      const updated = projects.filter((p) => p.id !== id)
      setProjects(updated)
      localStorage.setItem("ld-projects", JSON.stringify(updated))
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#D4AF37]">Projects</h1>
          <p className="text-sm text-[#F9F7F1]/70">
            Manage your design and architecture projects.
          </p>
        </div>

        <Link
          href="/admin/projects/new"
          className="flex items-center gap-2 bg-[#D4AF37] text-black font-semibold px-4 py-2 rounded-lg hover:bg-[#c39b2e] transition-all duration-200"
        >
          <PlusCircle size={18} /> New Project
        </Link>
      </div>

      {/* Projects Grid */}
      {projects.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-[#F9F7F1]/60">
          <FolderKanban size={40} className="mb-4 text-[#D4AF37]/80" />
          <p>No projects yet. Click “New Project” to add one.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-[#1A1A1A]/80 border border-[#D4AF37]/20 rounded-xl overflow-hidden shadow-[0_0_20px_rgba(212,175,55,0.1)] hover:shadow-[0_0_25px_rgba(212,175,55,0.3)] transition-all duration-300"
            >
              <div className="relative w-full h-40 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-4 space-y-3">
                <h3 className="font-semibold text-lg text-[#D4AF37]">
                  {project.title}
                </h3>
                <p className="text-sm text-[#F9F7F1]/70 line-clamp-2">
                  {project.description}
                </p>

                <div className="flex items-center justify-between pt-3">
                  <span
                    className={`text-xs px-2 py-1 rounded-md font-medium ${
                      project.status === "completed"
                        ? "bg-green-600/20 text-green-400"
                        : project.status === "active"
                        ? "bg-blue-600/20 text-blue-400"
                        : "bg-gray-600/20 text-gray-300"
                    }`}
                  >
                    {project.status}
                  </span>

                  <div className="flex items-center gap-2 text-[#F9F7F1]/70">
                    <Link
                      href={`/admin/projects/${project.id}`}
                      className="hover:text-[#D4AF37] transition-colors"
                    >
                      <Eye size={16} />
                    </Link>
                    <button
                      onClick={() => alert("Edit feature coming soon")}
                      className="hover:text-[#D4AF37]"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(project.id)}
                      className="hover:text-red-500"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}