"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronRight, FileText, Folder, Search, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Input } from "@/components/ui/input"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Badge } from "@/components/ui/badge"

interface WikiPage {
  title: string
  path: string
  type: "file" | "directory"
  children?: WikiPage[]
  icon?: React.ReactNode
  badge?: string
  isNew?: boolean
}

interface WikiSidebarProps {
  pages: WikiPage[]
  currentPath?: string
}

function formatTitle(path: string): string {
  return (
    path
      .split("/")
      .pop()
      ?.replace(/-/g, " ")
      ?.replace(/\b\w/g, (l) => l.toUpperCase()) || ""
  )
}

function SidebarItem({
  page,
  currentPath,
  level = 0,
  onClick,
  searchQuery = ""
}: {
  page: WikiPage
  currentPath: string
  level?: number
  onClick?: () => void
  searchQuery?: string
}) {
  const pathname = usePathname()
  const isActive = pathname === `/${page.path}` || (page.type === "directory" && pathname.startsWith(`/${page.path}/`))
  const hasChildren = page.children && page.children.length > 0

  // Mevcut sayfa bu klasörün altındaysa başlangıçta açık olsun
  const shouldBeOpenByDefault = page.type === "directory" && pathname.startsWith(`/${page.path}/`)
  const [isOpen, setIsOpen] = useState(shouldBeOpenByDefault)

  // URL değiştiğinde otomatik aç/kapat
  useEffect(() => {
    if (page.type === "directory" && pathname.startsWith(`/${page.path}/`)) {
      setIsOpen(true)
    }
  }, [pathname, page.path, page.type])

  const isVisible = !searchQuery ||
    formatTitle(page.path).toLowerCase().includes(searchQuery.toLowerCase())

  const isParentVisibleBecauseChildMatches =
    page.type === "directory" && page.children?.some(child =>
      formatTitle(child.path).toLowerCase().includes(searchQuery.toLowerCase())
    )

  if (!isVisible && !isParentVisibleBecauseChildMatches) return null

  const getIcon = () => {
    if (page.icon) return page.icon
    const iconClass = `w-3 h-3 transition-colors ${isActive
      ? 'text-sidebar-primary'
      : 'text-sidebar-foreground/70 group-hover:text-sidebar-foreground'
      }`

    switch (page.type) {
      case "directory":
        return <Folder className={iconClass} />
      case "file":
      default:
        return <FileText className={iconClass} />
    }
  }

  if (page.type === "directory" && hasChildren) {
    return (
      <div className="space-y-0.5">
        <Collapsible open={isOpen} onOpenChange={setIsOpen}>
          <CollapsibleTrigger asChild>
            <Button
              variant="ghost"
              className={`group w-full justify-start text-left h-7 px-2 rounded-lg 
                transition-all duration-200 ease-in-out hover:bg-sidebar-accent hover:text-sidebar-accent-foreground
                ${isActive
                  ? "bg-sidebar-primary/10 text-sidebar-primary border-r-2 border-sidebar-primary"
                  : "text-sidebar-foreground"
                }`}
              style={{ paddingLeft: `${level * 6 + 8}px` }}
            >
              <div className="flex items-center flex-1 min-w-0">
                <span className="flex items-center flex-1 min-w-0">
                  {getIcon()}
                  <span className="font-medium text-xs ml-2 truncate max-w-[calc(100%-40px)]">
                    {formatTitle(page.path)}
                  </span>
                </span>
                <div className="flex items-center ml-1">
                  {page.badge && (
                    <Badge variant="secondary" className="mr-1 text-xs px-1.5 py-0.5 bg-sidebar-accent text-sidebar-accent-foreground">
                      {page.badge}
                    </Badge>
                  )}
                  {page.isNew && (
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  )}
                </div>
              </div>
              <ChevronRight
                className={`h-3 w-3 transition-all duration-200 flex-shrink-0 ml-1
                  ${isOpen ? "rotate-90" : ""} 
                  ${isActive ? 'text-sidebar-primary' : 'text-sidebar-foreground/50'}`}
              />
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-0.5 overflow-hidden">
            <div className="ml-1 space-y-0 border-l border-sidebar-border pl-3">
              {page.children
                ?.filter(child => !searchQuery ||
                  formatTitle(child.path).toLowerCase().includes(searchQuery.toLowerCase()))
                .map((child) => (
                  <SidebarItem
                    key={child.path}
                    page={child}
                    currentPath={currentPath}
                    level={level + 1}
                    onClick={onClick}
                    searchQuery={searchQuery}
                  />
                ))}
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>
    )
  }

  if (!isVisible && isParentVisibleBecauseChildMatches) return null;

  return (
    <Button
      variant="ghost"
      className={`group w-full justify-start text-left h-7 px-2 rounded-lg
        transition-all duration-200 ease-in-out hover:bg-sidebar-accent hover:text-sidebar-accent-foreground
        ${pathname === `/${page.path}`
          ? "bg-sidebar-primary/10 text-sidebar-primary border-r-2 border-sidebar-primary"
          : "text-sidebar-foreground"
        }`}
      style={{ paddingLeft: `${level * 6 + 8}px` }}
      asChild
    >
      <Link href={`/${page.path}`} onClick={onClick}>
        <div className="flex items-center flex-1 min-w-0">
          <span className="flex items-center flex-1 min-w-0">
            {getIcon()}
            <span className="font-medium text-xs ml-2 truncate max-w-[calc(100%-40px)]">
              {formatTitle(page.path)}
            </span>
          </span>
          <div className="flex items-center ml-1">
            {page.badge && (
              <Badge variant="secondary" className="mr-1 text-xs px-1.5 py-0.5 bg-sidebar-accent text-sidebar-accent-foreground">
                {page.badge}
              </Badge>
            )}
            {page.isNew && (
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            )}
          </div>
        </div>
      </Link>
    </Button>
  )
}

export function WikiSidebar({ pages, currentPath }: WikiSidebarProps) {
  const [searchQuery, setSearchQuery] = useState("")

  const groupPages = (pages: WikiPage[]): { [key: string]: WikiPage[] } => {
    const groups: { [key: string]: WikiPage[] } = {}
    pages.filter(p => p.path.split('/').length === 1 || p.type === 'directory').forEach((page) => {
      const groupKey = page.type === "directory" ? formatTitle(page.path) : "Diğer"
      if (!groups[groupKey]) {
        groups[groupKey] = []
      }
      groups[groupKey].push(page)
    })
    return groups
  }

  const groupedPages = groupPages(pages)

  const isGroupVisible = (groupPages: WikiPage[]) => {
    return groupPages.some(page =>
      formatTitle(page.path).toLowerCase().includes(searchQuery.toLowerCase()) ||
      (page.children && page.children.some(child =>
        formatTitle(child.path).toLowerCase().includes(searchQuery.toLowerCase())
      ))
    );
  }

  return (
    <div className="hidden md:flex w-80 h-[calc(100vh-4rem)] fixed top-16 left-0 
      flex-col border-r border-sidebar-border 
      bg-sidebar 
      text-sidebar-foreground 
      overflow-hidden z-40">

      {/* Header */}
      <div className="p-4 border-b border-sidebar-border bg-sidebar">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-sidebar-foreground/50" />
          <Input
            placeholder="Search on wiki..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-9 border-sidebar-border bg-sidebar 
              focus:bg-sidebar transition-colors rounded-lg text-sm placeholder:text-sidebar-foreground/50"
          />
        </div>
      </div>

      {/* Content */}
      <ScrollArea className="flex-1 overflow-hidden">
        <div className="p-3 space-y-4">
          {Object.entries(groupedPages).map(([groupName, groupPages]) => {

            if (searchQuery && !isGroupVisible(groupPages)) return null

            return (
              <div key={groupName} className="space-y-1.5">
                <div className="flex items-center space-x-2">
                  <h3 className="text-2xs font-semibold text-sidebar-foreground/60 uppercase tracking-wide truncate">
                    {groupName}
                  </h3>
                  <div className="flex-1 h-px bg-gradient-to-r from-sidebar-border to-transparent" />
                </div>
                <nav className="space-y-0">
                  {groupPages.map((page) => (
                    <SidebarItem
                      key={page.path}
                      page={page}
                      currentPath={currentPath || ""}
                      searchQuery={searchQuery}
                    />
                  ))}
                </nav>
              </div>
            )
          })}

          {/* Boş durum */}
          {searchQuery && !Object.entries(groupedPages).some(([, groupPages]) => isGroupVisible(groupPages)) && (
            <div className="text-center py-8 text-sidebar-foreground/50">
              <FileText className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">Aradığınız sayfa bulunamadı</p>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  )
}

export function WikiMobileSidebar({
  pages,
  currentPath,
  setWiki,
}: {
  pages: WikiPage[]
  currentPath?: string
  setWiki: (value: string) => void
}) {
  const [searchQuery, setSearchQuery] = useState("")

  const groupedPages = (pages: WikiPage[]): { [key: string]: WikiPage[] } => {
    const groups: { [key: string]: WikiPage[] } = {}
    pages.filter(p => p.path.split('/').length === 1 || p.type === 'directory').forEach((page) => {
      const groupKey = page.type === "directory" ? formatTitle(page.path) : "Diğer"
      if (!groups[groupKey]) {
        groups[groupKey] = []
      }
      groups[groupKey].push(page)
    })
    return groups
  }

  const grouped = groupedPages(pages)

  const isGroupVisible = (groupPages: WikiPage[]) => {
    return groupPages.some(page =>
      formatTitle(page.path).toLowerCase().includes(searchQuery.toLowerCase()) ||
      (page.children && page.children.some(child =>
        formatTitle(child.path).toLowerCase().includes(searchQuery.toLowerCase())
      ))
    );
  }

  return (
    <div className="md:hidden fixed top-16 left-0 right-0 bottom-0 
      bg-sidebar 
      border-r border-sidebar-border 
      text-sidebar-foreground 
      overflow-hidden z-40">

      {/* Mobile Header */}
      <div className="p-4 border-b border-sidebar-border bg-sidebar">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold text-sidebar-foreground truncate">Wiki İçeriği</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setWiki("hidden")}
            className="h-8 w-8 p-0 hover:bg-sidebar-accent text-sidebar-foreground"
          >
            <Menu className="h-4 w-4" />
          </Button>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-sidebar-foreground/50" />
          <Input
            placeholder="Wiki'de ara..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-9 border-sidebar-border bg-sidebar 
              focus:bg-sidebar transition-colors rounded-lg text-sm placeholder:text-sidebar-foreground/50"
          />
        </div>
      </div>

      {/* Content */}
      <ScrollArea className="h-[calc(100%-120px)] overflow-hidden">
        <div className="p-3 space-y-4">
          {Object.entries(grouped).map(([groupName, groupPages]) => {

            if (searchQuery && !isGroupVisible(groupPages)) return null

            return (
              <div key={groupName} className="space-y-1.5">
                <div className="flex items-center space-x-2">
                  <h3 className="text-2xs font-semibold text-sidebar-foreground/60 uppercase tracking-wide truncate">
                    {groupName}
                  </h3>
                  <div className="flex-1 h-px bg-gradient-to-r from-sidebar-border to-transparent" />
                </div>
                <nav className="space-y-0">
                  {groupPages.map((page) => (
                    <SidebarItem
                      key={page.path}
                      page={page}
                      currentPath={currentPath || ""}
                      onClick={() => setWiki("hidden")}
                      searchQuery={searchQuery}
                    />
                  ))}
                </nav>
              </div>
            )
          })}
          {/* Boş durum */}
          {searchQuery && !Object.entries(grouped).some(([, groupPages]) => isGroupVisible(groupPages)) && (
            <div className="text-center py-8 text-sidebar-foreground/50">
              <FileText className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">Aradığınız sayfa bulunamadı</p>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  )
}