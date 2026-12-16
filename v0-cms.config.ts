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
  },
})
