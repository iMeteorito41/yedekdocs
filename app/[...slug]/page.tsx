import { notFound } from "next/navigation"
import { getMarkdownContent, getAllMarkdownFiles, getWikiStructure } from "@/lib/markdown"
import { MarkdownRenderer } from "@/components/markdown-renderer"
import { Breadcrumb } from "@/components/breadcrumb"
import { DirectoryListing } from "@/components/directory-listing"

interface PageProps {
  params: Promise<{
    slug: string[]
  }>
}

export async function generateStaticParams() {
  const files = await getAllMarkdownFiles()
  return files.map((file) => ({
    slug: file.split("/"),
  }))
}

export default async function WikiPage({ params }: PageProps) {
  const { slug } = await params
  const path = slug.join("/")

  try {
    const content = await getMarkdownContent(path)
    const wikiStructure = await getWikiStructure()
    if (!content) {
      const findDirectory = (pages: any[], targetPath: string): any => {
        for (const page of pages) {
          if (page.path === targetPath && page.type === "directory") {
            return page
          }
          if (page.children) {
            const found = findDirectory(page.children, targetPath)
            if (found) return found
          }
        }
        return null
      }

      const directory = findDirectory(wikiStructure, path)
      if (directory && directory.children) {
        return (
          <div className="max-w-5xl mx-auto">
            <Breadcrumb path={path} />
            <DirectoryListing directory={directory} />
          </div>
        )
      }

      notFound()
    }

    return (
      <div className="max-w-4xl mx-auto">
        <Breadcrumb path={path} />
        <MarkdownRenderer content={content} />
      </div>
    )
  } catch (error) {
    notFound()
  }
}
