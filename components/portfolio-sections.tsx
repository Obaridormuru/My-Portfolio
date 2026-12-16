import Image from "next/image"
import Link from "next/link"
import { ArrowDownRight, ArrowUpRight, ExternalLink } from "lucide-react"
import { Badge } from "@/components/ui/badge"

type Project = {
  title: string
  description: string
  role: string
  tools: string[]
  designUrl?: string
  liveUrl?: string
  image?: string
}

type Prompt = {
  title: string
  category: string
  useCase: string
  prompt: string
}

type Profile = {
  displayName: string
  aboutIntro: string
  promptEngineeringApproach: string
  uiuxSkills: string[]
  promptEngineeringSkills: string[]
}

export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="project-grid">
      {projects.map((project, index) => (
        <article className="project-card" key={project.title}>
          <div className="project-preview" aria-label={`${project.title} project preview`}>
            {project.image ? (
              <Image className="project-preview-image" src={project.image} alt={`${project.title} interface preview`} width={900} height={560} loading="lazy" />
            ) : (
              <div className="preview-window" aria-hidden="true">
                <div className="preview-window-bar"><span /><span /><span /><i>{project.tools.slice(0, 2).join(" · ")}</i></div>
                <div className="preview-window-body">
                  <div className="preview-window-sidebar"><b>{project.title.slice(0, 1)}</b><span /><span /><span /></div>
                  <div className="preview-window-content"><small>PROJECT / {String(index + 1).padStart(2, "0")}</small><strong>{project.title.split("–")[0].split("-")[0]}</strong><div className="preview-lines"><span /><span /><span /></div><div className="preview-window-blocks"><span /><span /><span /></div></div>
                </div>
              </div>
            )}
          </div>
          <div className="project-card-copy">
            <p className="project-index">CASE STUDY / {String(index + 1).padStart(2, "0")}</p>
            <h3>{project.title}</h3>
            <p className="project-description">{project.description}</p>
            <dl className="project-meta">
              <div><dt>Role</dt><dd>{project.role}</dd></div>
              <div><dt>Tools</dt><dd className="flex flex-wrap gap-2">{project.tools.map((tool) => <Badge key={tool} variant="secondary">{tool}</Badge>)}</dd></div>
            </dl>
            <div className="project-actions">
              {project.designUrl ? <a href={project.designUrl} target="_blank" rel="noreferrer">View design <ExternalLink aria-hidden="true" /></a> : <span className="project-unavailable">Design link coming soon</span>}
              {project.liveUrl ? <a href={project.liveUrl} target="_blank" rel="noreferrer">Visit website <ExternalLink aria-hidden="true" /></a> : null}
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}

export function PromptGrid({ prompts }: { prompts: Prompt[] }) {
  return (
    <div className="prompt-grid">
      {prompts.map((item, index) => (
        <article className="prompt-card" key={item.title}>
          <p className="project-index">PROMPT / {String(index + 1).padStart(2, "0")} · {item.category}</p>
          <h3>{item.title}</h3>
          <p className="project-description">{item.useCase}</p>
          <blockquote>{item.prompt}</blockquote>
        </article>
      ))}
    </div>
  )
}

export function ProjectsSection({ projects, prompts }: { projects: Project[]; prompts: Prompt[] }) {
  return (
    <section id="projects" className="portfolio-section projects-section scroll-mt-20">
      <div className="section-inner">
        <div className="section-heading">
          <div><p className="section-kicker">SELECTED WORK</p><h2>Projects shaped around people.</h2></div>
          <p className="section-intro">A selection of digital products, interfaces, and prompt systems built with clarity at the center.</p>
        </div>
        <h3 className="subsection-title">UI/UX design</h3>
        <ProjectGrid projects={projects} />
        <div id="prompts" className="prompt-section scroll-mt-24">
          <div className="section-heading prompt-heading"><div><p className="section-kicker">PROMPT LIBRARY</p><h2>Thoughtful inputs. Better outputs.</h2></div><p className="section-intro">Reusable starting points for clearer, more consistent AI-assisted work.</p></div>
          <PromptGrid prompts={prompts} />
        </div>
        <div className="section-end-link"><Link href="/projects">View all work <ArrowUpRight aria-hidden="true" /></Link></div>
      </div>
    </section>
  )
}

export function AboutSection({ profile }: { profile: Profile }) {
  return (
    <section id="about" className="portfolio-section about-section scroll-mt-20">
      <div className="section-inner about-inner">
        <div><p className="section-kicker">A LITTLE ABOUT ME</p><h2>Design with clarity.<br />Prompts with purpose.</h2></div>
        <div className="about-copy">
          <p className="about-name">{profile.displayName}</p>
          <p>{profile.aboutIntro}</p>
          <p>{profile.promptEngineeringApproach}</p>
          <div className="skill-pills">{[...profile.uiuxSkills.slice(0, 3), ...profile.promptEngineeringSkills.slice(0, 3)].map((skill) => <Badge key={skill} variant="secondary">{skill}</Badge>)}</div>
          <Link className="text-link" href="/about">More about my approach <ArrowDownRight aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  )
}
