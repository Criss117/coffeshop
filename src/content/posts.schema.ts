import { z } from "astro:content";

export const TaxonomySchema = z.enum(["category", "post_tag"]);

export const AboutSchema = z.object({
  href: z.string(),
});

export const AuthorSchema = z.object({
  embeddable: z.boolean(),
  href: z.string(),
});

export const CurySchema = z.object({
  name: z.string(),
  href: z.string(),
  templated: z.boolean(),
});

export const PredecessorVersionSchema = z.object({
  id: z.number(),
  href: z.string(),
});

export const TargetHintsSchema = z.object({
  allow: z.array(z.string()),
});

export const SelfSchema = z.object({
  href: z.string(),
  targetHints: TargetHintsSchema,
});

export const VersionHistorySchema = z.object({
  count: z.number(),
  href: z.string(),
});

export const WpTermSchema = z.object({
  taxonomy: TaxonomySchema,
  embeddable: z.boolean(),
  href: z.string(),
});

export const LinksSchema = z.object({
  self: z.array(SelfSchema),
  collection: z.array(AboutSchema),
  about: z.array(AboutSchema),
  author: z.array(AuthorSchema),
  replies: z.array(AuthorSchema),
  "version-history": z.array(VersionHistorySchema),
  "predecessor-version": z.array(PredecessorVersionSchema),
  "wp:featuredmedia": z.array(AuthorSchema),
  "wp:attachment": z.array(AboutSchema),
  "wp:term": z.array(WpTermSchema),
  curies: z.array(CurySchema),
});

export const ContentSchema = z.object({
  rendered: z.string(),
  protected: z.boolean(),
});

export const FullSchema = z.object({
  url: z.string(),
  width: z.number(),
  height: z.number(),
});

export const FeaturedImagesSchema = z.object({
  thumbnail: FullSchema,
  medium: FullSchema,
  medium_large: FullSchema,
  large: FullSchema,
  full: FullSchema,
});

export const GUIDSchema = z.object({
  rendered: z.string(),
});

export const MetaSchema = z.object({
  _acf_changed: z.boolean(),
  footnotes: z.string(),
});

export const CategoryDetail = z.object({
  id: z.number(),
  name: z.string(),
  slug: z.string(),
});

export const postSchema = z.object({
  id: z.string(),
  date: z.coerce.date(),
  date_gmt: z.coerce.date(),
  guid: GUIDSchema,
  modified: z.coerce.date(),
  modified_gmt: z.coerce.date(),
  slug: z.string(),
  status: z.string(),
  type: z.string(),
  link: z.string(),
  title: GUIDSchema,
  content: ContentSchema,
  excerpt: ContentSchema,
  author: z.number(),
  featured_media: z.number(),
  comment_status: z.string(),
  ping_status: z.string(),
  sticky: z.boolean(),
  template: z.string(),
  format: z.string(),
  meta: MetaSchema,
  categories: z.array(z.number()),
  category_details: z.array(CategoryDetail),
  tags: z.array(z.any()),
  class_list: z.array(z.string()),
  acf: z.array(z.any()),
  featured_images: FeaturedImagesSchema,
  _links: LinksSchema,
});

export type Post = z.infer<typeof postSchema>;
