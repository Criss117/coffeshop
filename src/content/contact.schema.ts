import { z } from "astro:content";

// Helper schemas
const CenterSchema = z.object({
  lat: z.number(),
  lng: z.number(),
});

const BboxSchema = z.object({
  _southWest: CenterSchema,
  _northEast: CenterSchema,
});

const PropertiesAddressSchema = z.object({
  town: z.string().optional(),
  state_district: z.string().optional(),
  state: z.string().optional(),
  "ISO3166-2-lvl4": z.string().optional(),
  region: z.string().optional(),
  country: z.string().optional(),
  country_code: z.string().optional(),
  building: z.string().optional(),
  road: z.string().optional(),
  house_number: z.string().optional(),
  postcode: z.string().optional(),
  city: z.string().optional(),
  village: z.string().optional(),
  hamlet: z.string().optional(),
});

const PropertiesSchema = z.object({
  place_id: z.number(),
  licence: z.string(),
  osm_type: z.string(),
  osm_id: z.number(),
  lat: z.string(),
  lon: z.string(),
  class: z.string(),
  type: z.string(),
  place_rank: z.number(),
  importance: z.number(),
  addresstype: z.string(),
  name: z.string(),
  display_name: z.string(),
  address: PropertiesAddressSchema,
  boundingbox: z.array(z.union([z.number(), z.string()])),
});

const GeocodeSchema = z.object({
  name: z.string(),
  html: z.string(),
  bbox: BboxSchema,
  center: CenterSchema,
  properties: PropertiesSchema,
});

const MarkerSchema = z.object({
  label: z.string(),
  default_label: z.string(),
  lat: z.number(),
  lng: z.number(),
  geocode: z.array(GeocodeSchema),
  uuid: z.string(),
});

const AcfAddressSchema = z.object({
  lat: z.number(),
  lng: z.number(),
  zoom: z.number(),
  markers: z.array(MarkerSchema),
  address: z.string(),
  layers: z.array(z.string()),
  version: z.string(),
  center_lat: z.number(),
  center_lng: z.number(),
});

const AcfSchema = z.object({
  address: AcfAddressSchema,
  subtitle: z.string(),
});

const FullSchema = z.object({
  url: z.string(),
  width: z.number(),
  height: z.number(),
});

const FeaturedImagesSchema = z.object({
  thumbnail: FullSchema,
  medium: FullSchema,
  medium_large: FullSchema,
  large: FullSchema,
  full: FullSchema,
});

const ContentSchema = z.object({
  rendered: z.string(),
  protected: z.boolean(),
});

const GUIDSchema = z.object({
  rendered: z.string(),
});

const MetaSchema = z.object({
  _acf_changed: z.boolean(),
  footnotes: z.string(),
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

// Main schema
export const contactPageSchema = z.object({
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
  gallery: z.array(z.any()),
  _links: LinksSchema,
});

// Type inference
export type ContactPage = z.infer<typeof contactPageSchema>;
