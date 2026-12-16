import { cms } from "@/lib/cms"
import { ProjectsSection } from "@/components/portfolio-sections"

export default async function Projects() {
  const [projectEntries, promptEntries] = await Promise.all([
    cms.getEntries("project"),
    cms.getEntries("prompt"),
  ])

  return (
    <main className="projects-page">
      <ProjectsSection
        projects={projectEntries.map((entry) => entry.data)}
        prompts={promptEntries.map((entry) => entry.data)}
      />
    </main>
  )
}
