"use server"

import emojiRegex from "emoji-regex"
import fs from "fs"
import path from "path"

const CONTENT_DIR = path.join(process.cwd(), "content")

export interface WikiPage {
  title: string
  path: string
  type: "file" | "directory"
  children?: WikiPage[]
  icon?: string
}

export async function getAllMarkdownFiles(): Promise<string[]> {
  const files: string[] = []

  function scanDirectory(dir: string, relativePath = "") {
    if (!fs.existsSync(dir)) {
      return
    }

    const items = fs.readdirSync(dir)

    for (const item of items) {
      const fullPath = path.join(dir, item)
      const itemRelativePath = relativePath ? `${relativePath}/${item}` : item

      if (fs.statSync(fullPath).isDirectory()) {
        scanDirectory(fullPath, itemRelativePath)
      } else if (item.endsWith(".md")) {
        // Remove .md extension for the route
        const routePath = itemRelativePath.replace(/\.md$/, "")
        files.push(routePath)
      }
    }
  }

  scanDirectory(CONTENT_DIR)
  return files
}

export async function getMarkdownContent(slug: string): Promise<string | null> {
  try {
    const filePath = path.join(CONTENT_DIR, `${slug}.md`)

    if (!fs.existsSync(filePath)) {
      return null
    }

    const content = fs.readFileSync(filePath, "utf8")
    return content
  } catch (error) {
    console.error("Error reading markdown file:", error)
    return null
  }
}

export async function getWikiStructure(): Promise<WikiPage[]> {
  async function buildStructure(dir: string, relativePath = ""): Promise<WikiPage[]> {
    if (!fs.existsSync(dir)) {
      return []
    }

    const items = fs.readdirSync(dir)
    const structure: WikiPage[] = []

    for (const item of items) {
      const fullPath = path.join(dir, item)
      const itemRelativePath = relativePath ? `${relativePath}/${item}` : item

      if (fs.statSync(fullPath).isDirectory()) {
        const children = await buildStructure(fullPath, itemRelativePath)
        structure.push({
          title: item,
          path: itemRelativePath,
          type: "directory",
          children: children.length > 0 ? children : undefined,
        })
      } else if (item.endsWith(".md")) {
        const routePath = itemRelativePath.replace(/\.md$/, "")
        const content = await getMarkdownContent(routePath)
        const regex = emojiRegex()

        const match = content?.match(regex);
        structure.push({
          title: item.replace(/\.md$/, ""),
          path: routePath,
          icon: match ? match[0] : undefined,
          type: "file",
        })
      }
    }

    return structure.sort((a, b) => {
      // Directories first, then files
      if (a.type !== b.type) {
        return a.type === "directory" ? -1 : 1
      }
      return a.title.localeCompare(b.title)
    })
  }

  return await buildStructure(CONTENT_DIR)
}

export async function getDirectoryStructure(dirPath = CONTENT_DIR, relativePath = ""): Promise<any> {
  const structure: any = {}

  if (!fs.existsSync(dirPath)) {
    return structure
  }

  const items = fs.readdirSync(dirPath)

  for (const item of items) {
    const fullPath = path.join(dirPath, item)
    const itemRelativePath = relativePath ? `${relativePath}/${item}` : item

    if (fs.statSync(fullPath).isDirectory()) {
      structure[item] = {
        type: "directory",
        children: getDirectoryStructure(fullPath, itemRelativePath),
      }
    } else if (item.endsWith(".md")) {
      const routePath = itemRelativePath.replace(/\.md$/, "")
      structure[item.replace(/\.md$/, "")] = {
        type: "file",
        path: routePath,
      }
    }
  }

  return structure
}
