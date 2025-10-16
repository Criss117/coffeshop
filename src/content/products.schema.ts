import { z } from "astro:content";

// Enums
export const AllowSchema = z.enum(["GET"]);

export const HrefSchema = z.enum(["https://api.w.org/{rel}"]);

export const CuryNameSchema = z.enum(["wp"]);

export const TaxonomySchema = z.enum(["products-categories"]);

export const FilterSchema = z.enum(["raw"]);

export const CategoryNameSchema = z.enum(["Café", "Comida"]);

export const SlugSchema = z.enum(["coffe", "food"]);

export const StatusSchema = z.enum(["publish"]);

export const TypeSchema = z.enum(["products"]);

// Nested schemas
export const AboutSchema = z.object({
  href: z.string(),
});

export const CurySchema = z.object({
  name: CuryNameSchema,
  href: HrefSchema,
  templated: z.boolean(),
});

export const TargetHintsSchema = z.object({
  allow: z.array(AllowSchema),
});

export const SelfSchema = z.object({
  href: z.string(),
  targetHints: TargetHintsSchema,
});

export const WpFeaturedmediaSchema = z.object({
  embeddable: z.boolean(),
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
  "wp:featuredmedia": z.array(WpFeaturedmediaSchema),
  "wp:attachment": z.array(AboutSchema),
  "wp:term": z.array(WpTermSchema),
  curies: z.array(CurySchema),
});

export const AcfSchema = z.object({
  description: z.string(),
  price: z.string(),
});

export const CategorySchema = z.object({
  term_id: z.number(),
  name: CategoryNameSchema,
  slug: SlugSchema,
  term_group: z.number(),
  term_taxonomy_id: z.number(),
  taxonomy: TaxonomySchema,
  description: z.string(),
  parent: z.number(),
  count: z.number(),
  filter: FilterSchema,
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

// Main Product schema
export const productSchema = z.object({
  id: z.string(),
  date: z.coerce.date(),
  date_gmt: z.coerce.date(),
  guid: GUIDSchema,
  modified: z.coerce.date(),
  modified_gmt: z.coerce.date(),
  slug: z.string(),
  status: StatusSchema,
  type: TypeSchema,
  link: z.string(),
  title: GUIDSchema,
  featured_media: z.number(),
  template: z.string(),
  "products-categories": z.array(z.number()),
  class_list: z.array(z.string()),
  acf: AcfSchema,
  featured_images: FeaturedImagesSchema,
  category: CategorySchema,
  _links: LinksSchema,
});

export type Product = z.infer<typeof productSchema>;
export type Links = z.infer<typeof LinksSchema>;
export type Acf = z.infer<typeof AcfSchema>;
export type Category = z.infer<typeof CategorySchema>;
export type FeaturedImages = z.infer<typeof FeaturedImagesSchema>;
export type GUID = z.infer<typeof GUIDSchema>;
