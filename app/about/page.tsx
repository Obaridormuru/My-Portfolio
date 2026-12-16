import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { cms } from "@/lib/cms"

export default async function About() {
  const profile = await cms.getEntry("profile", "obari")
  if (!profile) throw new Error("Portfolio profile content is missing")

  return (
    <div className="container py-12">
      <div className="space-y-6">
        <h1 className="ml-5 text-3xl font-bold">About Me</h1>
        <Card>
          <CardContent className="prose prose-gray p-6 dark:prose-invert">
            <p>{profile.data.aboutIntro}</p>
            <p>{profile.data.promptEngineeringApproach}</p>
            <p>{profile.data.creativeInterests}</p>
            <p>{profile.data.closingStatement}</p>

            <h2 className="mt-6 text-xl font-semibold">UI/UX Design Skills</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {profile.data.uiuxSkills.map((skill) => (
                <Badge key={skill} variant="secondary">{skill}</Badge>
              ))}
            </div>

            <h2 className="mt-6 text-xl font-semibold">Prompt Engineering Skills</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {profile.data.promptEngineeringSkills.map((skill) => (
                <Badge key={skill} variant="secondary">{skill}</Badge>
              ))}
            </div>

            <h2 className="mt-6 text-xl font-semibold">Frontend Skills</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {profile.data.frontendSkills.map((skill) => (
                <Badge key={skill} variant="secondary">{skill}</Badge>
              ))}
            </div>

            <h2 className="mt-6 text-xl font-semibold">General Skills</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {profile.data.generalSkills.map((skill) => (
                <Badge key={skill} variant="secondary">{skill}</Badge>
              ))}
            </div>

            <h2 className="mt-6 text-xl font-semibold">Tools</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {profile.data.tools.map((tool) => (
                <Badge key={tool} variant="secondary">{tool}</Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
