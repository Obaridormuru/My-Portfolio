import { cms } from "@/lib/cms"
import { AboutSection } from "@/components/portfolio-sections"

export default async function About() {
  const [profile, processEntries, credentials] = await Promise.all([
    cms.getEntry("profile", "obari"),
    cms.getEntries("process"),
    cms.getEntries("credential"),
  ])
  if (!profile) throw new Error("Portfolio profile content is missing")

  const processSteps = processEntries
    .map((entry) => entry.data)
    .sort((first, second) => first.order - second.order)
  const orderedCredentials = credentials
    .map((entry) => entry.data)
    .sort((first, second) => first.order - second.order)

  return <AboutSection profile={profile.data} processSteps={processSteps} credentials={orderedCredentials} />
}
