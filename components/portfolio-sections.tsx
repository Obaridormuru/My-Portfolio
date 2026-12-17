import Image from "next/image"
import { Download, ExternalLink } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { CopyPromptButton } from "@/components/copy-prompt-button"
import { ProfilePhoto } from "@/components/profile-photo"
import { CV_DOWNLOAD_PATH } from "@/lib/portfolio-assets"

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

type ProcessStep = {
  order: number
  title: string
  description: string
}

type Credential = {
  order: number
  category: "Education" | "Certification"
  title: string
  period: string
  institution: string
}

type Profile = {
  name: string
  displayName: string
  aboutIntro: string
  promptEngineeringApproach: string
  creativeInterests: string
  closingStatement: string
  uiuxSkills: string[]
  promptEngineeringSkills: string[]
  frontendSkills: string[]
  generalSkills: string[]
  tools: string[]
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
          <div className="prompt-card-top">
            <p className="project-index">PROMPT / {String(index + 1).padStart(2, "0")} · {item.category}</p>
            <CopyPromptButton prompt={item.prompt} title={item.title} />
          </div>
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
      </div>
    </section>
  )
}

export function AboutSection({ profile, processSteps, credentials }: { profile: Profile; processSteps: ProcessStep[]; credentials: Credential[] }) {
  const skillGroups = [
    { label: "UI/UX design", skills: profile.uiuxSkills },
    { label: "Prompt engineering", skills: profile.promptEngineeringSkills },
    { label: "Frontend", skills: profile.frontendSkills },
    { label: "Tools & collaboration", skills: [...profile.tools, ...profile.generalSkills] },
  ]

  return (
    <section id="about" className="portfolio-section about-section about-page scroll-mt-20">
      <div className="section-inner about-page-inner">
        <section className="about-profile" aria-labelledby="about-title">
          <div className="about-portrait-wrap">
            <ProfilePhoto alt={`Portrait of ${profile.name}`} variant="about" />
          </div>
          <div className="about-introduction">
            <p className="section-kicker">A LITTLE ABOUT ME</p>
            <h1 id="about-title">Designing with clarity. <span>Building for people.</span></h1>
            <p>{profile.aboutIntro}</p>
            <p>{profile.promptEngineeringApproach}</p>
          </div>
        </section>

        <section className="about-process" aria-labelledby="process-title">
          <div className="about-process-heading">
            <p className="section-kicker">HOW I WORK</p>
            <h2 id="process-title">A thoughtful process, from intent to iteration.</h2>
          </div>
          <div className="about-process-grid">
            {processSteps.map((step) => (
              <article className="about-process-step" key={step.order}>
                <p className="project-index">STAGE / {String(step.order).padStart(2, "0")}</p>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about-inspiration" aria-labelledby="inspiration-title">
          <div className="about-inspiration-heading">
            <p className="section-kicker">BEYOND THE SCREEN</p>
            <h2 id="inspiration-title">A little room for play and imagination.</h2>
          </div>
          <p className="about-inspiration-copy">{profile.creativeInterests}</p>
        </section>

        <section className="about-skills" aria-labelledby="skills-title">
          <div className="about-section-heading">
            <p className="section-kicker">WHAT I BRING</p>
            <h2 id="skills-title">A practice built across disciplines.</h2>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article className="skill-group" key={group.label}>
                <h3>{group.label}</h3>
                <div className="skill-pills">
                  {group.skills.map((skill) => <Badge key={skill} variant="secondary">{skill}</Badge>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about-credentials" aria-labelledby="credentials-title">
          <div className="about-section-heading">
            <p className="section-kicker">EDUCATION & CERTIFICATIONS</p>
            <h2 id="credentials-title">Learning, applied.</h2>
          </div>
          <div className="credential-grid">
            {credentials.map((credential) => (
              <article className="credential-item" key={credential.order}>
                <div className="credential-item-heading">
                  <p className="project-index">{credential.category}</p>
                  <p className="credential-period">{credential.period}</p>
                </div>
                <h3>{credential.title}</h3>
                <p className="credential-institution">{credential.institution}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about-cv" aria-labelledby="cv-title">
          <div>
            <p className="section-kicker">THE FULL STORY</p>
            <h2 id="cv-title">Experience, in detail.</h2>
            <p>{profile.closingStatement}</p>
          </div>
          <a className="button-primary cv-download" href={CV_DOWNLOAD_PATH} download>
            Download CV <Download aria-hidden="true" size={17} />
          </a>
        </section>
      </div>
    </section>
  )
}
