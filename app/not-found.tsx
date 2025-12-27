"use client"

import Link from "next/link"
import { FileQuestion, Home, Search, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center max-w-2xl w-full">
        {/* 404 Icon with glow effect */}
        <div className="relative mb-8 flex justify-center">
          <div className="absolute -inset-4 bg-gradient-to-r from-primary/10 to-blue-500/10 rounded-full blur-md" />
          <div className="relative w-24 h-24 bg-gradient-to-br from-primary to-blue-600 rounded-full flex items-center justify-center shadow-lg">
            <FileQuestion className="h-12 w-12 text-white" />
          </div>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
          <span className="bg-gradient-to-r from-primary to-blue-500 bg-clip-text text-transparent">
            Oops! Page Not Found
          </span>
        </h1>
        <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-xl mx-auto">
          The page you're looking for doesn't exist or may have been moved. Let's get you back on track.
        </p>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <Button
            asChild
            size="lg"
            className="group bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90 text-primary-foreground"
          >
            <Link href="/">
              <Home className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-border hover:bg-muted/50"
          >
            <Link href="/general/getting-started">
              <Search className="mr-2 h-4 w-4" />
              Start Documentation
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>

        {/* Help text */}
        <div className="text-sm text-muted-foreground bg-muted/30 rounded-xl p-6 border border-border">
          <p className="mb-3 font-medium text-foreground">Need help finding something?</p>
          <ul className="text-left space-y-2 max-w-md mx-auto">
            <li className="flex items-start">
              <span className="mr-2 text-primary">•</span>
              <span>Check the URL for typos.</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2 text-primary">•</span>
              <span>Browse our <Link href="/guides" className="text-primary hover:underline">Guides</Link> or <Link href="/reference" className="text-primary hover:underline">Reference</Link> sections.</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2 text-primary">•</span>
              <span>Use the search bar at the top of the page.</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2 text-primary">•</span>
              <span>Still can't find it? <Link href="https://iumproject.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Contact us</Link> for support.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}