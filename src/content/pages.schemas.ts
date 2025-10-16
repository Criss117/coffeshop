import { z } from "astro:schema";

const GUIDSchema = z.object({
  rendered: z.string(),
});

const ContentSchema = z.object({
  rendered: z.string(),
  protected: z.boolean(),
});

const MetaSchema = z.object({
  _acf_changed: z.boolean(),
  footnotes: z.string(),
});

const AcfSchema = z.object({
  subtitle: z.string(),
});

const ImageSchema = z.object({
  url: z.string(),
  width: z.number(),
  height: z.number(),
});

const FeaturedImagesSchema = z.object({
  thumbnail: ImageSchema,
  medium: ImageSchema,
  medium_large: ImageSchema,
  large: ImageSchema,
  full: ImageSchema,
});

const AboutSchema = z.object({
  href: z.string(),
});

const AuthorSchema = z.object({
  embeddable: z.boolean(),
  href: z.string(),
});

const CurySchema = z.object({
  name: z.string(),
  href: z.string(),
  templated: z.boolean(),
});

const PredecessorVersionSchema = z.object({
  id: z.number(),
  href: z.string(),
});

const TargetHintsSchema = z.object({
  allow: z.array(z.string()),
});

const SelfSchema = z.object({
  href: z.string(),
  targetHints: TargetHintsSchema,
});

const VersionHistorySchema = z.object({
  count: z.number(),
  href: z.string(),
});

const LinksSchema = z.object({
  self: z.array(SelfSchema),
  collection: z.array(AboutSchema),
  about: z.array(AboutSchema),
  author: z.array(AuthorSchema),
  replies: z.array(AuthorSchema),
  "version-history": z.array(VersionHistorySchema),
  "predecessor-version": z.array(PredecessorVersionSchema),
  "wp:featuredmedia": z.array(AuthorSchema),
  "wp:attachment": z.array(AboutSchema),
  curies: z.array(CurySchema),
});

export const processSchema = z.object({
  title: z.string(),
  description: z.string(),
  image: z.string(),
});

export const gallerySchema = z.object({
  id: z.number(),
  full: ImageSchema,
  large: ImageSchema,
});

export const basePageSchema = z.object({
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
  parent: z.number(),
  menu_order: z.number(),
  comment_status: z.string(),
  ping_status: z.string(),
  template: z.string(),
  meta: MetaSchema,
  class_list: z.array(z.string()),
  acf: AcfSchema,
  featured_images: FeaturedImagesSchema,
  _links: LinksSchema,
});

export const processPageSchema = basePageSchema.extend({
  acf: AcfSchema.catchall(processSchema),
});

export const galleryPageSchema = basePageSchema.extend({
  gallery: z.array(gallerySchema),
});

export type BasePageSchema = z.infer<typeof basePageSchema>;
export type ProcessPageSchema = z.infer<typeof processPageSchema>;
export type GalleryPageSchema = z.infer<typeof galleryPageSchema>;
