import { WP_URL } from "astro:env/server";

type Page = "nosotros" | "proceso" | "blog" | "galeria" | "menu" | "contacto";

export async function findOnePage<T>(
  slug: Page
): Promise<(Omit<T, "id"> & { id: number })[]> {
  const res = await fetch(WP_URL + "/pages?slug=" + slug);
  const data = (await res.json()) as (Omit<T, "id"> & { id: number })[];
  return data;
}
