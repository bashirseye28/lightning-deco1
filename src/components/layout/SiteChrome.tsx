"use client"

import { usePathname } from "next/navigation"
import Navbar from "@/components/Navbar/Navbar"
import Footer from "@/components/Footer/Footer"

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isAdmin = pathname?.startsWith("/admin")

  // On admin routes, DO NOT render site navbar/footer
  if (isAdmin) return <>{children}</>

  return (
    <>
      <Navbar />
      <main className="relative min-h-screen">{children}</main>
      <Footer />
    </>
  )
}