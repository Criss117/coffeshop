import { defineCollection } from "astro:content";
import { findOnePage } from "@/api/find-one-page";
import {
  processPageSchema,
  basePageSchema,
  galleryPageSchema,
  type BasePageSchema,
  type ProcessPageSchema,
  type GalleryPageSchema,
} from "./pages.schemas";
import { postSchema } from "./posts.schema";
import { findAllPosts } from "@/api/find-all-posts";
import { findAllCategories } from "@/api/find-all-categories";
import { categorySchema } from "./categories.schema";
import { findAllProducts } from "@/api/find-all-products";
import { productSchema } from "./products.schema";
import { contactPageSchema, type ContactPage } from "./contact.schema";

const aboutPage = defineCollection({
  loader: async () => {
    const pages = await findOnePage<BasePageSchema>("nosotros");

    return pages.map((page) => ({
      ...page,
      id: page.id.toString(),
    }));
  },
  schema: basePageSchema,
});

const processPage = defineCollection({
  loader: async () => {
    const pages = await findOnePage<ProcessPageSchema>("proceso");

    return pages.map((page) => ({
      ...page,
      id: page.id.toString(),
    }));
  },
  schema: processPageSchema,
});

const blogPage = defineCollection({
  loader: async () => {
    const pages = await findOnePage<BasePageSchema>("blog");

    return pages.map((page) => ({
      ...page,
      id: page.id.toString(),
    }));
  },
  schema: basePageSchema,
});

const menuPage = defineCollection({
  loader: async () => {
    const pages = await findOnePage<BasePageSchema>("menu");

    return pages.map((page) => ({
      ...page,
      id: page.id.toString(),
    }));
  },
  schema: basePageSchema,
});

const contactPage = defineCollection({
  loader: async () => {
    const pages = await findOnePage<ContactPage>("contacto");

    return pages.map((page) => ({
      ...page,
      id: page.id.toString(),
    }));
  },
  schema: contactPageSchema,
});

const galleryPage = defineCollection({
  loader: async () => {
    const pages = await findOnePage<GalleryPageSchema>("galeria");

    return pages.map((page) => ({
      ...page,
      id: page.id.toString(),
    }));
  },
  schema: galleryPageSchema,
});

const posts = defineCollection({
  loader: async () => {
    const posts = await findAllPosts();

    return posts.map((post) => ({
      ...post,
      id: post.id.toString(),
    }));
  },
  schema: postSchema,
});

const categories = defineCollection({
  loader: async () => {
    const posts = await findAllCategories();

    return posts.map((post) => ({
      ...post,
      id: post.id.toString(),
    }));
  },
  schema: categorySchema,
});

const products = defineCollection({
  loader: async () => {
    const products = await findAllProducts();

    return products.map((product) => ({
      ...product,
      id: product.id.toString(),
    }));
  },
  schema: productSchema,
});

export const collections = {
  aboutPage,
  processPage,
  blogPage,
  posts,
  categories,
  galleryPage,
  menuPage,
  products,
  contactPage,
};
