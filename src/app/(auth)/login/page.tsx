"use client"

import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Lock, Mail } from "lucide-react"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  // ✅ Redirect to /admin if already logged in
  useEffect(() => {
    const isLoggedIn =
      localStorage.getItem("ld-admin") === "true" ||
      document.cookie.includes("ld-admin=true")

    if (isLoggedIn) router.replace("/admin")
  }, [router])

  const DEMO_EMAIL = "admin@lightningdeco.com"
  const DEMO_PASSWORD = "light2025"

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    setTimeout(() => {
      if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
        localStorage.setItem("ld-admin", "true")
        document.cookie = "ld-admin=true; path=/"
        router.push("/admin")
      } else {
        setError("Invalid email or password")
        setLoading(false)
      }
    }, 800)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0B0B0B] text-[#F9F7F1] px-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md bg-[#111111]/90 rounded-3xl p-8 border border-[#D4AF37]/30 shadow-[0_0_30px_rgba(212,175,55,0.15)]"
      >
        {/* Logo + Title */}
        <div className="flex flex-col items-center gap-2 mb-8">
          <motion.img
            src="https://res.cloudinary.com/dnmoy5wua/image/upload/v1759286481/EvaLogo_oqkhvm.jpg"
            alt="Lightning Deco Logo"
            className="w-16 h-16 rounded-full shadow-md"
            initial={{ rotate: -10 }}
            animate={{ rotate: 0 }}
            transition={{ duration: 0.6 }}
          />
          <h1 className="text-2xl font-semibold text-[#D4AF37] font-playfair italic">
            Lightning Deco Admin
          </h1>
          <p className="text-sm text-[#F9F7F1]/70">
            Sign in to manage your dashboard
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm mb-2 text-[#F9F7F1]/80">Email</label>
            <div className="relative">
              <Mail size={18} className="absolute left-3 top-3 text-[#D4AF37]/60" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@lightningdeco.com"
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#1A1A1A] border border-[#D4AF37]/30 focus:border-[#D4AF37] outline-none text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm mb-2 text-[#F9F7F1]/80">Password</label>
            <div className="relative">
              <Lock size={18} className="absolute left-3 top-3 text-[#D4AF37]/60" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#1A1A1A] border border-[#D4AF37]/30 focus:border-[#D4AF37] outline-none text-sm"
              />
            </div>
          </div>

          {error && (
            <p className="text-red-500 text-sm text-center">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#D4AF37] text-black font-semibold py-2.5 rounded-lg hover:bg-[#c39b2e] transition-all duration-200 disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        <p className="text-xs text-center text-[#F9F7F1]/50 mt-8">
          © {new Date().getFullYear()} Lightning Deco Admin Dashboard
        </p>
      </motion.div>
    </div>
  )
}