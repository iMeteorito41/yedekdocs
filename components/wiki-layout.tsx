"use client"

import type React from "react"

import { usePathname } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { WikiSidebar } from "@/components/wiki-sidebar"
import { getWikiStructure } from "@/lib/markdown"
import { useEffect, useState } from "react"

interface WikiLayoutProps {
  children: React.ReactNode
}

export function WikiLayout({ children }: WikiLayoutProps) {
  const pathname = usePathname()
  const isHomepage = pathname === "/"
  const [wikiStructure, setWikiStructure] = useState<any[]>([])

  useEffect(() => {
    // Get wiki structure on client side to avoid hydration issues
    async function fetchWikiStructure() {
      const structure = await getWikiStructure()
      setWikiStructure(structure)
    }
    fetchWikiStructure()
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <Navigation pages={wikiStructure} />
      {/* Sidebar'ı her zaman render ediyoruz, görünümünü CSS ile kontrol ediyoruz */}
      {!isHomepage && <WikiSidebar pages={wikiStructure} />}
      {/* Ana içerik, sidebar genişliği (72) kadar sola kaydırılır (sadece md ve üzeri ekranlarda) ve üst header'ın (16) altında başlar */}
      <main className={`flex-1 ${isHomepage ? "container mx-auto px-6 py-8" : "md:ml-72 pt-16 min-h-screen"}`}>
        {children}
      </main>
    </div>
  )
}