import { z } from "astro:schema";

// Helper Schemas
const AboutSchema = z.object({
  href: z.string().url(),
});

const CurySchema = z.object({
  name: z.string(),
  href: z.string().url(),
  templated: z.boolean(),
});

const TargetHintsSchema = z.object({
  allow: z.array(z.string()),
});

const SelfSchema = z.object({
  href: z.string().url(),
  targetHints: TargetHintsSchema,
});

// Main Links Schema
export const LinksSchema = z.object({
  self: z.array(SelfSchema),
  collection: z.array(AboutSchema),
  about: z.array(AboutSchema),
  "wp:post_type": z.array(AboutSchema),
  curies: z.array(CurySchema),
});

// Main Category Schema
export const categorySchema = z.object({
  id: z.string(),
  count: z.number().int().nonnegative(),
  description: z.string(),
  link: z.string().url(),
  name: z.string(),
  slug: z.string(),
  taxonomy: z.string(),
  parent: z.number().int().nonnegative(),
  meta: z.array(z.any()), // Assuming meta can be an array of anything for flexibility
  acf: z.array(z.any()), // Assuming acf can be an array of anything for flexibility
  _links: LinksSchema,
});

export type Category = z.infer<typeof categorySchema>;
