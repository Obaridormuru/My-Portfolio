import Image from "next/image"
import Link from "next/link"
import { ArrowDownRight, ArrowUpRight } from "lucide-react"
import { cms } from "@/lib/cms"

export default async function Home() {
  const profile = await cms.getEntry("profile", "obari")
  if (!profile) throw new Error("Portfolio profile content is missing")

  return (
    <div className="portfolio-home">
      <section className="hero mx-auto flex min-h-[calc(100svh-5rem)] w-full max-w-6xl flex-col items-center justify-center px-6 py-16 text-center sm:px-10">
        <div className="hero-content flex w-full flex-col items-center">
          <div className="avatar-frame mb-8">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ECB18472-6B65-40E0-A85F-3480990A76C3-cAgSB9Lz1zXziLq9tM554XmvOxhMsN.jpg"
              alt={`Portrait of ${profile.data.name}`}
              width={160}
              height={160}
              priority
              className="avatar-image"
            />
          </div>
          <p className="eyebrow mb-5">{profile.data.heroEyebrow}</p>
          <h1 className="hero-title text-balance">
            Hi, I&apos;m <span>{profile.data.displayName}</span>
          </h1>
          <p className="hero-description mt-6 max-w-2xl text-pretty">
            {profile.data.heroDescription}
          </p>
          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
            <Link className="button-primary" href="/projects">
              Explore my work <ArrowUpRight aria-hidden="true" size={17} />
            </Link>
            <Link className="button-secondary" href="/contact">
              Get in touch <ArrowUpRight aria-hidden="true" size={17} />
            </Link>
          </div>
        </div>
        <Link className="scroll-link mt-14" href="/about">
          <ArrowDownRight aria-hidden="true" size={15} />
          <span>A LITTLE MORE ABOUT ME</span>
        </Link>
      </section>
    </div>
  )
}
