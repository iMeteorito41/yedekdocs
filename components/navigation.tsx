"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Moon, Sun, BookOpen, Home, Search, ExternalLinkIcon, Menu } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useState, useEffect } from "react"
import { WikiMobileSidebar } from "./wiki-sidebar"

const navigationItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "Docs", href: "/general/getting-started", icon: BookOpen },
  { name: "Discord", href: "https://discord.iumproject.com", icon: ExternalLinkIcon },
]

export function Navigation({ pages }: { pages: any[] }) {
  const { setTheme, theme } = useTheme()
  const pathname = usePathname()
  const [mounted, setMounted] = useState(false)
  const [wiki, setWiki] = useState<string>("hidden")
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<any[]>([])

  useEffect(() => {
    setMounted(true)
  }, [])

  // Arama fonksiyonu (Basit bir örnek, gerçek uygulamada daha gelişmiş olabilir)
  useEffect(() => {
    if (searchQuery.length > 1) {
      // Sayfa yapınıza göre arama yapabilirsiniz
      const results = pages
        .filter(page =>
          page.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          page.path?.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 5) // İlk 5 sonucu göster
      setSearchResults(results)
    } else {
      setSearchResults([])
    }
  }, [searchQuery, pages])

  // Mobil overlay tıklanınca sidebar'ı kapat
  const closeSidebar = () => {
    setWiki("hidden")
  }

  return (
    <>
      {/* Mobil Overlay */}
      {wiki === "block" && (
        <div
          className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={closeSidebar}
        ></div>
      )}

      <header className="fixed top-0 left-0 right-0 h-16 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 z-50">
        <div className="flex items-center justify-between h-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <img src="/ium.png" alt="Logo" className="h-8 w-auto" />
            <span className="text-xl font-bold text-gray-900 dark:text-white hidden sm:block"></span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {navigationItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href))
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  target={item.name === "Discord" ? "_blank" : undefined}
                  rel={item.name === "Discord" ? "noopener noreferrer" : undefined}
                  className={`flex items-center space-x-1 text-sm font-medium transition-colors ${isActive
                      ? "text-primary-600 dark:text-primary-400"
                      : "text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400"
                    }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.name}</span>
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center space-x-4">
            {/* Search - Desktop */}
            <div className="relative hidden md:block">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="w-5 h-5 text-gray-400" />
              </div>
              <Input
                type="text"
                placeholder="Search... (Ctrl+K)"
                className="w-80 pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 dark:text-white text-sm transition-colors"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchOpen(true)}
                onBlur={() => setTimeout(() => setIsSearchOpen(false), 200)} // Gecikmeli kapatma
              />
              {/* Search Results Dropdown */}
              {isSearchOpen && searchResults.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl max-h-96 overflow-y-auto z-50">
                  {searchResults.map((result) => (
                    <Link
                      key={result.path}
                      href={`/${result.path}`}
                      className="block px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer border-b border-gray-100 dark:border-gray-600 last:border-b-0"
                      onClick={() => {
                        setIsSearchOpen(false)
                        setSearchQuery("")
                      }}
                    >
                      <div className="font-medium text-gray-900 dark:text-white text-sm">
                        {result.title || result.path.split('/').pop()?.replace(/-/g, ' ')}
                      </div>
                      <div className="text-gray-500 dark:text-gray-400 text-xs mt-1">
                        {result.path}
                      </div>
                    </Link>
                  ))}
                </div>
              )}
              {isSearchOpen && searchResults.length === 0 && searchQuery.length > 1 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl p-4 z-50">
                  <div className="text-center text-gray-500 dark:text-gray-400 text-sm">
                    Sonuç bulunamadı
                  </div>
                </div>
              )}
            </div>

            {/* Theme Toggle */}
            {mounted && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="icon" className="bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700">
                    <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                    <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                    <span className="sr-only">Toggle theme</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => setTheme("light")}>
                    Light
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setTheme("dark")}>
                    Dark
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setTheme("system")}>
                    System
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setWiki(wiki === "hidden" ? "block" : "hidden")}
              className="md:hidden p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              aria-label="Toggle sidebar"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobil Sidebar (Varsayılan olarak gizli) */}
      <div
        className={`md:hidden fixed top-16 left-0 w-full h-[calc(100vh-4rem)] bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 overflow-y-auto z-40 transform transition-transform duration-300 ${wiki === "block" ? 'translate-x-0' : '-translate-x-full'
          }`}
      >
        <WikiMobileSidebar pages={pages} setWiki={setWiki} />
      </div>
    </>
  )
}