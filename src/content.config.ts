import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// One entry per project. Featured entries render as case studies (§1),
// the rest as rows in the index table (§2). Numbers come only from
// docs/Master_Dokumentasi_Proyek_v2.md (kept local, not committed).
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    year: z.number(),
    period: z.string().optional(), // case-study meta line, e.g. "Jan to Jun 2026"
    kind: z.string(), // "Work", "Work, with team", "Personal", "IDCamp course"
    status: z.string(),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    stack: z.array(z.string()).default([]),
    // "Measured" table: baseline vs result. `best` marks the one accented cell.
    measured: z
      .array(
        z.object({
          label: z.string(),
          baseline: z.string(),
          result: z.string(),
          best: z.boolean().default(false),
        })
      )
      .optional(),
    // Single headline figure for smaller case studies.
    figure: z
      .object({
        before: z.string().optional(),
        after: z.string(),
        label: z.string().optional(),
        note: z.string(),
      })
      .optional(),
    note: z.string().optional(),
    link: z.string().url().optional(),
  }),
});

export const collections = { projects };
