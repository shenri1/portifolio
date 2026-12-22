import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const projects = defineCollection({
  loader: glob({ pattern: '**/[^_]*.mdx', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.date(),
    tags: z.array(z.string()),
    // posição na grade; o primeiro ocupa a linha inteira
    order: z.number(),
    // comando mostrado na miniatura de terminal do card
    command: z.string(),
    repo: z.url(),
  }),
})

export const collections = { projects }
