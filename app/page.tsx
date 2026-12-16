import Image from "next/image"
import { ArrowDownRight, ArrowUpRight } from "lucide-react"
import { cms } from "@/lib/cms"
import { AboutSection, ProjectsSection } from "@/components/portfolio-sections"
import { ContactSection } from "@/components/contact-form"

export default async function Home() {
  const [profile, projectEntries, promptEntries] = await Promise.all([
    cms.getEntry("profile", "obari"),
    cms.getEntries("project"),
    cms.getEntries("prompt"),
  ])
  if (!profile) throw new Error("Portfolio profile content is missing")

  const projects = projectEntries.map((entry) => entry.data)
  const prompts = promptEntries.map((entry) => entry.data)

  return (
    <div className="portfolio-home">
      <section id="home" className="hero mx-auto flex min-h-[calc(100svh-4.5rem)] w-full max-w-6xl flex-col items-center justify-center px-6 py-12 text-center sm:px-10 scroll-mt-20">
        <div className="hero-content flex w-full flex-col items-center">
          <div className="avatar-frame mb-8">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ECB18472-6B65-40E0-A85F-3480990A76C3-cAgSB9Lz1zXziLq9tM554XmvOxhMsN.jpg"
              alt={`Portrait of ${profile.data.name}`}
              width={160}
              height={160}
              priority
              sizes="(max-width: 640px) 112px, 160px"
              className="avatar-image"
            />
          </div>
          <p className="eyebrow mb-5">{profile.data.heroEyebrow}</p>
          <h1 className="hero-title text-balance">Hi, I&apos;m <span>{profile.data.displayName}</span></h1>
          <p className="hero-description mt-6 max-w-2xl text-pretty">{profile.data.heroDescription}</p>
          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
            <a className="button-primary" href="#projects">Explore my work <ArrowDownRight aria-hidden="true" size={17} /></a>
            <a className="button-secondary" href="#contact">Get in touch <ArrowDownRight aria-hidden="true" size={17} /></a>
          </div>
        </div>
        <a className="scroll-link mt-10" href="#about"><ArrowDownRight aria-hidden="true" size={15} /><span>A LITTLE ABOUT ME</span></a>
      </section>
      <AboutSection profile={profile.data} />
      <ProjectsSection projects={projects} prompts={prompts} />
      <ContactSection />
      <footer className="site-footer"><span>© {new Date().getFullYear()} {profile.data.displayName}</span><a href="#home">Back to top <ArrowUpRight aria-hidden="true" /></a></footer>
    </div>
  )
}
