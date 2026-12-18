"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Moon, Sun } from "lucide-react"
import { ProfilePhoto } from "@/components/profile-photo"

const routes = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
]

export function Navigation() {
  const pathname = usePathname()
  const { resolvedTheme, setTheme } = useTheme()
  const [isOpen, setIsOpen] = React.useState(false)
  const [hasMounted, setHasMounted] = React.useState(false)

  React.useEffect(() => {
    setHasMounted(true)
  }, [])

  return (
    <header className="site-header sticky top-0 z-50 w-full">
      <nav aria-label="Main navigation" className="mx-auto flex h-[4.5rem] w-full max-w-6xl items-center justify-between px-6 sm:px-10">
        <div className="flex items-center gap-6">
          {pathname !== "/" ? (
            <Link href="/" aria-label="Return to homepage" className="nav-profile-link">
              <ProfilePhoto alt="Obaridormuru" variant="nav" shared />
            </Link>
          ) : null}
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
        </div>
        <div className="ml-auto flex items-center gap-3">
          <Button
            type="button"
            variant="outline"
            className="theme-toggle h-10 rounded-sm px-3"
            aria-label={hasMounted ? `Switch to ${resolvedTheme === "dark" ? "light" : "dark"} mode` : "Change color theme"}
            title={hasMounted ? `Switch to ${resolvedTheme === "dark" ? "light" : "dark"} mode` : "Change color theme"}
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          >
            {hasMounted && resolvedTheme === "light" ? <Moon aria-hidden="true" /> : <Sun aria-hidden="true" />}
            <span>{hasMounted ? `${resolvedTheme === "dark" ? "Dark" : "Light"} mode` : "Theme"}</span>
          </Button>
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className="mobile-menu" aria-label="Open navigation menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="mobile-sheet">
              <SheetTitle className="sr-only">Site navigation</SheetTitle>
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
        </div>
      </nav>
    </header>
  )
}
