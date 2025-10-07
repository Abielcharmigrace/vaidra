"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-background/90 backdrop-blur border-b">
      <nav className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <Link href="#" className="flex items-center gap-2">
          <span className={cn("inline-block h-6 w-6 rounded-md bg-primary")} aria-hidden="true" />
          <span className="font-semibold">Vaidra</span>
          <span className="sr-only">Vaidra Home</span>
        </Link>
        <div className="hidden md:flex items-center gap-6">
          <a href="#features" className="hover:underline">
            Features
          </a>
          <a href="#market" className="hover:underline">
            Market
          </a>
          <a href="#pricing" className="hover:underline">
            Pricing
          </a>
          <a href="#team" className="hover:underline">
            Team
          </a>
          <a href="#contact" className="hover:underline">
            Contact
          </a>
        </div>
        <div className="flex items-center gap-2">
          <Button asChild variant="secondary">
            <a href="#hero">Try Demo</a>
          </Button>
          <Button asChild>
            <a href="#contact">Get in touch</a>
          </Button>
        </div>
      </nav>
    </header>
  )
}
