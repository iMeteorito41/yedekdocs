import Link from "next/link"
import { FileText, Folder } from "lucide-react"

interface DirectoryListingProps {
  directory: {
    title: string
    path: string
    children?: Array<{
      title: string
      path: string
      type: "file" | "directory"
    }>
  }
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

export function DirectoryListing({ directory }: DirectoryListingProps) {
  const title = formatTitle(directory.path)

  return (
    <div>
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
          {title}
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl">
          Explore the pages and sections available in {title.toLowerCase()}.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {directory.children?.map((item) => {
          const Icon = item.type === "directory" ? Folder : FileText
          const itemTitle = formatTitle(item.path)

          return (
            <Link
              key={item.path}
              href={`/${item.path}`}
              className="group block"
            >
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:shadow-lg transition-all duration-200 hover:border-primary-300 dark:hover:border-primary-600 hover:-translate-y-1">
                <div className="flex items-center space-x-3 mb-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    item.type === "directory"
                      ? "bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400"
                      : "bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400"
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {itemTitle}
                  </h3>
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                  {item.type === "directory"
                    ? `Explore the ${itemTitle} section and discover its subpages.`
                    : `Learn about ${itemTitle} and dive into detailed documentation.`}
                </p>
              </div>
            </Link>
          )
        })}
      </div>

      {(!directory.children || directory.children.length === 0) && (
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-8 text-center">
          <div className="flex justify-center mb-4">
            <Folder className="h-12 w-12 text-blue-600 dark:text-blue-400" />
          </div>
          <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-200 mb-2">
            This section is currently empty.
          </h3>
          <p className="text-blue-800 dark:text-blue-300">
            New content will be added soon. Please check back later.
          </p>
        </div>
      )}
    </div>
  )
}