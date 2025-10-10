import "@/app/(site)/globals.css" // ✅ Import your global Tailwind CSS
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Admin Login | Lightning Deco",
  description: "Sign in to the Lightning Deco Admin Dashboard",
}

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-[#0B0B0B] text-[#F9F7F1] min-h-screen">
        {children}
      </body>
    </html>
  )
}