import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    products: defineCollection({
      label: 'Products',
      body: false,
      titleField: 'nameMr',
      schema: z.object({
        nameMr: z.string().min(1),
        nameEn: z.string().min(1),
        category: z.enum(['khate', 'kitaknashak', 'burshinashak']),
        useMr: fields.textarea(),
        useEn: fields.textarea(),
        nutrient: z.string().default(''),
        pack: z.string().min(1),
        image: fields.image(),
        status: z.enum(['draft', 'published']).default('published'),
      }),
    }),
  },
})
