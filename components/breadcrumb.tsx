import Link from "next/link"
import { ChevronRight, Home } from "lucide-react"

interface BreadcrumbProps {
  path: string
}

export function Breadcrumb({ path }: BreadcrumbProps) {
  const segments = path.split("/").filter(segment => segment.length > 0)

  return (
    <nav className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-8">
      <Link href="/" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
        <Home className="h-4 w-4" />
      </Link>

      {segments.map((segment, index) => {
        const href = "/" + segments.slice(0, index + 1).join("/")
        const isLast = index === segments.length - 1
        const displayName = segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, " ")

        return (
          <div key={segment} className="flex items-center space-x-2">
            <ChevronRight className="h-4 w-4" />
            {isLast ? (
              <span className="text-gray-900 dark:text-gray-100 font-medium">{displayName}</span>
            ) : (
              <Link href={href} className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                {displayName}
              </Link>
            )}
          </div>
        )
      })}
    </nav>
  )
}