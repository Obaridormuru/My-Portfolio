import { Inter } from 'next/font/google'
import "./globals.css"
import { Navigation } from "../components/navigation"
import { ThemeProvider } from "../components/theme-provider"
import { RouteTransition } from "../components/route-transition"
import { LayoutGroup } from "framer-motion"

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "Obaridormuru — UI/UX Designer & Prompt Engineer",
  description: "UI/UX designer and prompt engineer creating intuitive digital experiences and clear, structured prompts for useful, consistent AI outputs.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="bg-background" suppressHydrationWarning>
      <body className={inter.className + " bg-background text-foreground"}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <LayoutGroup id="portfolio-routes">
            <Navigation />
            <main className="min-h-screen bg-background text-foreground"><RouteTransition>{children}</RouteTransition></main>
          </LayoutGroup>
        </ThemeProvider>
      </body>
    </html>
  )
}

