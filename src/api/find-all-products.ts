import type { Product } from "@/content/products.schema";
import { WP_URL } from "astro:env/server";

type ProductSchema = Omit<Product, "id"> & { id: number };

export async function findAllProducts() {
  const res: ProductSchema[] = await fetch(
    WP_URL + "/products?per_page=100"
  ).then((res) => res.json());
  return res;
}
