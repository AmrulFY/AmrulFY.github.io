import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// One step on a route trace. `llm` marks a step that calls an LLM.
// `variants` turns the step into a fork: one label per route.
const step = z.object({
  label: z.string(),
  llm: z.boolean().default(false),
  variants: z
    .array(
      z.object({
        route: z.string(),
        label: z.string(),
        llm: z.boolean().default(false),
      })
    )
    .optional(),
});

// A number pinned to the step it measures (`at` is 1-based).
// `flat` marks a result that did not improve: shown in ink, not the accent.
const metric = z.object({
  at: z.number().int().positive(),
  label: z.string(),
  from: z.string().optional(),
  to: z.string(),
  note: z.string(),
  route: z.string().optional(),
  flat: z.boolean().default(false),
});

// One entry per project. Featured entries render as case studies with a
// route trace; the rest as one line in the index. Numbers come only from
// docs/Master_Dokumentasi_Proyek_v2.md (kept local, not committed).
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    year: z.number(),
    kind: z.string(), // "Work", "Work, with team", "Personal", "IDCamp course"
    status: z.string(),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    summary: z.string().optional(), // one sentence, featured only
    stack: z.array(z.string()).default([]),
    trace: z
      .object({
        routes: z
          .array(z.object({ id: z.string(), label: z.string() }))
          .optional(),
        steps: z.array(step).min(2),
        metrics: z.array(metric).default([]),
      })
      .optional(),
    link: z.string().url().optional(),
  }),
});

export const collections = { projects };
