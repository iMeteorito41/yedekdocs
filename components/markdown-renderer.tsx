"use client"

import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import rehypeRaw from "rehype-raw"
import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import { LinkPreview } from "./ui/link-preview"

interface MarkdownRendererProps {
  content: string
}

// GitBook tarzı hint bloklarını HTML'ye dönüştür
const processGitBookHints = (content: string): string => {
  // {% hint style="type" %} ... {% endhint %} formatını işle
  const hintRegex = /\{%\s*hint\s+style="(success|warning|info|danger)"\s*%\}([\s\S]*?)\{%\s*endhint\s*%\}/gi

  return content.replace(hintRegex, (match, type, innerContent) => {
    const trimmedContent = innerContent.trim()

    const hintConfig: Record<string, { icon: string; borderColor: string; bgColor: string; iconColor: string; textColor: string; strokeColor: string }> = {
      success: {
        icon: `<svg xmlns="http://www.w3.org/2000/svg" style="width:20px;height:20px;min-width:20px;" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
        borderColor: 'border-l-emerald-500',
        bgColor: 'bg-emerald-500/10',
        iconColor: 'text-emerald-500',
        textColor: 'text-emerald-100',
        strokeColor: '#10b981'
      },
      warning: {
        icon: `<svg xmlns="http://www.w3.org/2000/svg" style="width:20px;height:20px;min-width:20px;" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
        borderColor: 'border-l-amber-500',
        bgColor: 'bg-amber-500/10',
        iconColor: 'text-amber-500',
        textColor: 'text-amber-100',
        strokeColor: '#f59e0b'
      },
      info: {
        icon: `<svg xmlns="http://www.w3.org/2000/svg" style="width:20px;height:20px;min-width:20px;" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
        borderColor: 'border-l-blue-500',
        bgColor: 'bg-blue-500/10',
        iconColor: 'text-blue-400',
        textColor: 'text-blue-100',
        strokeColor: '#3b82f6'
      },
      danger: {
        icon: `<svg xmlns="http://www.w3.org/2000/svg" style="width:20px;height:20px;min-width:20px;" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>`,
        borderColor: 'border-l-red-500',
        bgColor: 'bg-red-500/10',
        iconColor: 'text-red-500',
        textColor: 'text-red-100',
        strokeColor: '#ef4444'
      }
    }

    const config = hintConfig[type.toLowerCase()] || hintConfig.info

    // SVG'ye stroke rengini ekle
    const iconWithColor = config.icon.replace('fill="none"', `fill="none" stroke="${config.strokeColor}"`)

    return `<div class="gitbook-hint ${config.bgColor} ${config.borderColor} border-l-4 rounded-lg my-4 p-4 flex items-start gap-3">
      <span class="hint-icon-wrapper flex-shrink-0 mt-0.5">${iconWithColor}</span>
      <div class="hint-content ${config.textColor} text-sm leading-relaxed flex-1">${trimmedContent}</div>
    </div>`
  })
}

const childrenToString = (children: any): string => {
  if (typeof children === "string") return children
  if (Array.isArray(children)) return children.map(childrenToString).join("")
  if (children?.props) return childrenToString(children.props.children)
  return String(children)
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  if (!mounted) {
    return <div className="animate-pulse bg-background border rounded-lg h-96" />
  }

  const copyToClipboard = (text: string, button: HTMLButtonElement) => {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        button.innerHTML = `
          <svg class="w-4 h-4 mr-1 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
          </svg>
          Copied!
        `
        setTimeout(() => {
          button.innerHTML = `
            <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
            </svg>
            Copy
          `
        }, 2000)
      })
      .catch(() => {
        button.innerHTML = `
          <svg class="w-4 h-4 mr-1 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
          Error!
        `
        setTimeout(() => {
          button.innerHTML = `
            <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
            </svg>
            Copy
          `
        }, 2000)
      })
  }

  return (
    <div className="max-w-none prose prose-gray dark:prose-invert prose-headings:font-semibold prose-a:text-primary hover:prose-a:text-primary/80">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw]}
        components={{
          // Temel biçimlendirme (Discord tarzı)
          em: ({ children }) => <em className="italic">{children}</em>,
          strong: ({ children }) => <strong className="font-bold">{children}</strong>,
          del: ({ children }) => <del className="line-through">{children}</del>,

          // Özel uyarı blokları
          blockquote: ({ children }) => {
            const childString = childrenToString(children)
            if (childString.includes("**💡 Info**")) {
              const content = childString.replace("**💡 Info**", "").trim()
              return (
                <div className="my-6 rounded-lg border border-blue-200 bg-blue-50 p-4 dark:border-blue-800/50 dark:bg-blue-900/20">
                  <div className="flex items-start">
                    <svg className="mt-0.5 mr-3 h-5 w-5 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <h3 className="mb-1 text-sm font-semibold text-blue-900 dark:text-blue-200">💡 Info</h3>
                      <p className="text-sm text-blue-800 dark:text-blue-300">{content}</p>
                    </div>
                  </div>
                </div>
              )
            } else if (childString.includes("**⚠️ Warning**") || childString.includes("**⚠️ Security**")) {
              const content = childString.replace("**⚠️ Warning**", "").replace("**⚠️ Security**", "").trim()
              return (
                <div className="my-6 rounded-lg border border-yellow-200 bg-yellow-50 p-4 dark:border-yellow-800/50 dark:bg-yellow-900/20">
                  <div className="flex items-start">
                    <svg className="mt-0.5 mr-3 h-5 w-5 text-yellow-600 dark:text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.664-.833-2.464 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z" />
                    </svg>
                    <div>
                      <h3 className="mb-1 text-sm font-semibold text-yellow-900 dark:text-yellow-200">⚠️ Warning</h3>
                      <p className="text-sm text-yellow-800 dark:text-yellow-300">{content}</p>
                    </div>
                  </div>
                </div>
              )
            } else if (childString.includes("**✅ Success**") || childString.includes("**❌ Error**")) {
              const isSuccess = childString.includes("**✅ Success**")
              const content = childString.replace("**✅ Success**", "").replace("**❌ Error**", "").trim()
              return (
                <div className={`my-6 rounded-lg p-4 ${isSuccess ? "border-green-200 bg-green-50 dark:border-green-800/50 dark:bg-green-900/20" : "border-red-200 bg-red-50 dark:border-red-800/50 dark:bg-red-900/20"}`}>
                  <div className="flex items-start">
                    <svg className={`mt-0.5 mr-3 h-5 w-5 ${isSuccess ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isSuccess ? "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" : "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.664-.833-2.464 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z"} />
                    </svg>
                    <div>
                      <h3 className={`mb-1 text-sm font-semibold ${isSuccess ? "text-green-900 dark:text-green-200" : "text-red-900 dark:text-red-200"}`}>{isSuccess ? "✅ Success" : "❌ Error"}</h3>
                      <p className={`text-sm ${isSuccess ? "text-green-800 dark:text-green-300" : "text-red-800 dark:text-red-300"}`}>{content}</p>
                    </div>
                  </div>
                </div>
              )
            }
            return <blockquote className="border-l-4 border-primary pl-6 italic text-foreground/80 my-6">{children}</blockquote>
          },

          // 🎯 KOD BLOKLARI – EN KRİTİK KISIM
          code({ node, inline, className, children, ...props }) {
            const childString = String(children).replace(/\n$/, "")
            const match = /language-(\w+)/.exec(className || "")
            const language = match ? match[1] : ""

            // Özel "oneline" desteği
            if (childString.startsWith("oneline")) {
              return (
                <code className="relative rounded bg-muted px-1.5 py-0.5 font-mono text-sm" {...props}>
                  {childString.replace("oneline", "").trim()}
                </code>
              )
            }

            // 🔥 Satır içi kod kontrolü – Discord tarzı `kod`
            const isInline = inline || (
              !className &&
              !Array.isArray(children) &&
              childString.indexOf('\n') === -1
            )

            if (isInline) {
              return (
                <code className="relative rounded bg-muted px-1.5 py-0.5 font-mono text-sm" {...props}>
                  {children}
                </code>
              )
            }

            // Çok satırlı kod bloğu
            return (
              <div className="my-6">
                <div className="rounded-lg border border-border bg-background">
                  <div className="flex items-center justify-between px-4 py-2.5 border-b border-border bg-muted">
                    <span className="text-xs font-medium text-foreground/80">{language || "Code"}</span>
                    <button
                      onClick={(e) => copyToClipboard(childString, e.currentTarget)}
                      className="flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-foreground/70 hover:bg-accent hover:text-foreground transition-colors"
                    >
                      <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      Copy
                    </button>
                  </div>
                  <pre className="overflow-x-auto p-4">
                    <code className="block font-mono text-sm leading-relaxed">{children}</code>
                  </pre>
                </div>
              </div>
            )
          },

          // Başlıklar
          h1: ({ children }) => <h1 className="text-4xl font-bold mt-10 mb-6 first:mt-0">{children}</h1>,
          h2: ({ children }) => <h2 className="text-3xl font-bold mt-10 mb-5">{children}</h2>,
          h3: ({ children }) => <h3 className="text-2xl font-semibold mt-8 mb-4">{children}</h3>,
          h4: ({ children }) => <h4 className="text-xl font-semibold mt-6 mb-3">{children}</h4>,

          // Paragraf ve listeler
          p: ({ children }) => <p className="text-foreground mb-6 leading-relaxed">{children}</p>,
          ul: ({ children }) => <ul className="my-4 ml-6 list-disc space-y-1 text-foreground">{children}</ul>,
          ol: ({ children }) => <ol className="my-4 ml-6 list-decimal space-y-1 text-foreground">{children}</ol>,
          li: ({ children }) => <li className="pl-1">{children}</li>,

          // Tablolar
          table: ({ children }) => (
            <div className="my-6 overflow-x-auto rounded border border-border">
              <table className="min-w-full border-collapse">{children}</table>
            </div>
          ),
          th: ({ children }) => (
            <th className="border border-border bg-muted px-4 py-2 text-left font-semibold">{children}</th>
          ),
          td: ({ children }) => <td className="border border-border px-4 py-2">{children}</td>,

          // Bağlantılar
          a: ({ href, children }) => (
            <LinkPreview
              url={href || "https://iumproject.com"}
              className="text-primary underline-offset-4 hover:underline"
            >
              {children}
            </LinkPreview>
          ),

          // Görseller
          img: ({ src, alt }) => (
            <img src={src} alt={alt} className="my-6 rounded-lg border border-border shadow-sm max-w-full" />
          ),
        }}
      >
        {processGitBookHints(content)}
      </ReactMarkdown>
    </div>
  )
}