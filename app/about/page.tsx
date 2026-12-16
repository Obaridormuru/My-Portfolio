import { cms } from "@/lib/cms"
import { AboutSection } from "@/components/portfolio-sections"

export default async function About() {
  const profile = await cms.getEntry("profile", "obari")
  if (!profile) throw new Error("Portfolio profile content is missing")

  return <AboutSection profile={profile.data} />
}
