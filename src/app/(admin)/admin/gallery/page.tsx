"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { PlusCircle, Image, Trash2, Eye } from "lucide-react"
import Link from "next/link"

interface GalleryItem {
  id: number
  title: string
  image: string
}

export default function GalleryPage() {
  const [gallery, setGallery] = useState<GalleryItem[]>([])
  const [showAddForm, setShowAddForm] = useState(false)
  const [title, setTitle] = useState("")
  const [image, setImage] = useState("")

  // 🧠 Load from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("ld-gallery")
    if (stored) setGallery(JSON.parse(stored))
  }, [])

  // 💾 Save new item
  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault()

    const newItem = {
      id: Date.now(),
      title,
      image,
    }

    const updated = [...gallery, newItem]
    setGallery(updated)
    localStorage.setItem("ld-gallery", JSON.stringify(updated))

    setTitle("")
    setImage("")
    setShowAddForm(false)
  }

  // ❌ Delete item
  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this image?")) {
      const updated = gallery.filter((i) => i.id !== id)
      setGallery(updated)
      localStorage.setItem("ld-gallery", JSON.stringify(updated))
    }
  }

  return (
    <div className="space-y-10">
      {/* 🏷️ Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#D4AF37]">Gallery</h1>
          <p className="text-sm text-[#F9F7F1]/70">
            Manage photos displayed in your public gallery.
          </p>
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-2 bg-[#D4AF37] text-black font-semibold px-4 py-2 rounded-lg hover:bg-[#c39b2e] transition-all duration-200"
        >
          <PlusCircle size={18} /> {showAddForm ? "Close" : "Add Image"}
        </button>
      </div>

      {/* 🧩 Add Image Form */}
      {showAddForm && (
        <motion.form
          onSubmit={handleAdd}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-[#111]/70 border border-[#D4AF37]/20 rounded-2xl p-6 space-y-6"
        >
          <div>
            <label className="block text-sm text-[#F9F7F1]/70 mb-2">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Modern Living Room"
              required
              className="w-full bg-[#0B0B0B]/60 border border-[#D4AF37]/20 rounded-lg px-4 py-3 
                         text-[#F9F7F1] focus:outline-none focus:border-[#D4AF37] 
                         placeholder:text-[#F9F7F1]/30"
            />
          </div>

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

          <div className="pt-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-[#D4AF37] text-black font-semibold py-3 rounded-lg hover:bg-[#c49e2e] transition-all"
            >
              Save Image
            </motion.button>
          </div>
        </motion.form>
      )}

      {/* 🖼️ Gallery Grid */}
      {gallery.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-[#F9F7F1]/60">
          <Image size={40} className="mb-4 text-[#D4AF37]/80" />
          <p>No images in gallery yet. Add one to get started!</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {gallery.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="group relative bg-[#111]/60 border border-[#D4AF37]/20 rounded-xl overflow-hidden shadow-[0_0_20px_rgba(212,175,55,0.1)] hover:shadow-[0_0_25px_rgba(212,175,55,0.2)] transition-all"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
              />

              {/* Overlay Actions */}
              <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-all flex flex-col items-center justify-center gap-3">
                <h3 className="text-[#D4AF37] font-medium text-sm">{item.title}</h3>
                <div className="flex gap-4">
                  <a
                    href={item.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F9F7F1]/80 hover:text-[#D4AF37] transition"
                  >
                    <Eye size={18} />
                  </a>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="text-red-400 hover:text-red-500 transition"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* 🪶 Footer */}
      <p className="text-center text-xs text-[#F9F7F1]/50 mt-10">
        © {new Date().getFullYear()} Lightning Deco Admin — Gallery Manager
      </p>
    </div>
  )
}