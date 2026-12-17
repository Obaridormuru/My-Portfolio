import { z } from "zod"
import { defineCollection, defineConfig, fields } from "v0-cms/config"

export default defineConfig({
  collections: {
    profile: defineCollection({
      label: "Portfolio Profile",
      body: false,
      titleField: "name",
      schema: z.object({
        name: z.string().min(1),
        displayName: z.string().min(1),
        heroEyebrow: fields.textarea(),
        heroDescription: fields.textarea(),
        aboutIntro: fields.textarea(),
        promptEngineeringApproach: fields.textarea(),
        creativeInterests: fields.textarea(),
        closingStatement: fields.textarea(),
        uiuxSkills: z.array(z.string()),
        promptEngineeringSkills: z.array(z.string()),
        frontendSkills: z.array(z.string()),
        generalSkills: z.array(z.string()),
        tools: z.array(z.string()),
      }),
    }),
    process: defineCollection({
      label: "Design Process",
      body: false,
      titleField: "title",
      schema: z.object({
        order: z.number().int().min(1),
        title: z.string().min(1),
        description: fields.textarea(),
      }),
    }),
    credential: defineCollection({
      label: "Education & Certifications",
      body: false,
      titleField: "title",
      schema: z.object({
        order: z.number().int().min(1),
        category: z.enum(["Education", "Certification"]),
        title: z.string().min(1),
        period: z.string().min(1),
        institution: z.string().min(1),
      }),
    }),
    project: defineCollection({
      label: "UI/UX Projects",
      body: false,
      titleField: "title",
      schema: z.object({
        title: z.string().min(1),
        description: fields.textarea(),
        role: z.string().min(1),
        tools: z.array(z.string()),
        designUrl: z.string().optional(),
        liveUrl: z.string().optional(),
        image: fields.image().optional(),
      }),
    }),
    prompt: defineCollection({
      label: "AI Prompt Templates",
      body: false,
      titleField: "title",
      schema: z.object({
        title: z.string().min(1),
        category: z.string().min(1),
        useCase: fields.textarea(),
        prompt: fields.textarea(),
      }),
    }),
  },
})
