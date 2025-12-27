import Link from "next/link"
import { ArrowRight, BookOpen, MessageSquare } from "lucide-react" // Code kaldırıldı
import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function HomePage() {
  return (
    <div className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Dark Mode Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background to-muted/30 z-0" />

      <div className="relative z-10 text-center max-w-4xl mx-auto px-4 py-12">
        {/* Logo & Başlık */}
        <div className="mb-10">
          <div className="w-24 h-24 mx-auto mb-6 relative">
            <Image
              src="/logo.png"
              alt="iumProject Logo"
              fill
              className="object-contain rounded-full"
            />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
            <span className="bg-gradient-to-r from-primary to-blue-500 bg-clip-text text-transparent">
              ium Wiki
            </span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Official documentation for iumProject products. Learn how to install, configure, and extend our solutions with ease.
          </p>
        </div>

        {/* Primary CTA */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Button
            asChild
            size="lg"
            className="group bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90 text-primary-foreground"
          >
            <Link href="/general/getting-started">
              Get Started
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-border hover:bg-muted/50"
          >
            <Link href="https://iumproject.com">Official Website</Link>
          </Button>
        </div>

        {/* Features Grid - API Bölümü Kaldırıldı */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto"> {/* Burada sütun sayısı 2'ye düştü */}
          <div className="p-6 rounded-xl border border-border bg-card hover:bg-muted/30 transition-colors">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 mx-auto">
              <BookOpen className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Comprehensive Guides</h3>
            <p className="text-muted-foreground text-sm">
              Step-by-step tutorials for every product, from setup to advanced configuration.
            </p>
          </div>

          {/* Developer API Bölümü Silindi */}

          <div className="p-6 rounded-xl border border-border bg-card hover:bg-muted/30 transition-colors">
            <div className="w-12 h-12 rounded-lg bg-green-500/10 flex items-center justify-center mb-4 mx-auto">
              <MessageSquare className="h-6 w-6 text-green-500" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Community & Support</h3>
            <p className="text-muted-foreground text-sm">
              Join our Discord, ask questions, and get real-time help from our team and users.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}