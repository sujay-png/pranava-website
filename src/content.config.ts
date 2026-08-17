import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      shortName: z.string(),
      tagline: z.string(),
      status: z.string().default("Completed"),
      location: z.string(),
      area: z.string(), // e.g. "Urwa, Mangaluru"
      category: z.string(), // e.g. "Residential" / "Residential & Commercial"
      floors: z.string(),
      units: z.string(),
      unitTypes: z.string(), // e.g. "3 BHK" or "2 & 3 BHK"
      heroImage: image(),
      heroImageAlt: z.string(),
      cardImage: image().optional(),
      summary: z.string(),
      quickFacts: z.array(z.object({ label: z.string(), value: z.string() })),
      highlightGroups: z.array(
        z.object({
          group: z.string().optional(),
          items: z.array(z.string()),
        })
      ),
      specGroups: z.array(
        z.object({
          group: z.string().optional(),
          items: z.array(z.string()),
        })
      ),
      unitMixGroups: z
        .array(
          z.object({
            group: z.string(),
            rows: z.array(z.object({ sl: z.string(), type: z.string(), area: z.string() })),
            total: z.string().optional(),
          })
        )
        .optional(),
      locationPerks: z
        .array(z.object({ group: z.string(), items: z.array(z.string()) }))
        .optional(),
      gallery: z.array(z.object({ src: image(), alt: z.string() })),
      order: z.number().default(0),
    }),
});

export const collections = { projects };
