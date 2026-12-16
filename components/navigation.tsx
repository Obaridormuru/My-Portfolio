"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu } from "lucide-react"

const routes = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
]

export function Navigation() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <header className="site-header sticky top-0 z-50 w-full">
      <nav aria-label="Main navigation" className="mx-auto flex h-[4.5rem] w-full max-w-6xl items-center justify-between px-6 sm:px-10">
        <Link href="/" aria-label="Obaridormuru, home" className="brand-mark">
          <span className="brand-initials" aria-hidden="true">O.</span>
          <span className="brand-name">OBARIDORMURU</span>
        </Link>
        <div className="hidden items-center gap-8 md:flex">
          {routes.map((route) => (
            <Link
              key={route.href}
              href={route.href}
              aria-current={pathname === route.href ? "page" : undefined}
              className={cn("nav-link", pathname === route.href && "nav-link-active")}
            >
              {route.label}
            </Link>
          ))}
        </div>
        <Link href="/contact" className="header-contact hidden md:inline-flex">
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </Link>
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" className="mobile-menu" aria-label="Open navigation menu">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="mobile-sheet">
            <nav aria-label="Mobile navigation" className="grid gap-2 py-8">
              {routes.map((route) => (
                <Link
                  key={route.href}
                  href={route.href}
                  aria-current={pathname === route.href ? "page" : undefined}
                  className={cn("mobile-nav-link", pathname === route.href && "nav-link-active")}
                  onClick={() => setIsOpen(false)}
                >
                  {route.label}
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  )
}
