'use client'

import { Heart } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-8 px-6 bg-foreground/5 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="text-foreground font-semibold mb-1">Kriti Priya</p>
            <p className="text-sm text-muted-foreground">
              Community Builder | Project Manager | Marketing Strategist
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Designed with</span>
            <Heart className="w-4 h-4 text-accent fill-accent" />
            <span>© {currentYear}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
