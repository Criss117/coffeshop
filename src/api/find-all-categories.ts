import { WP_URL } from "astro:env/server";
import type { Category as CategoryType } from "@/content/categories.schema";

type Category = Omit<CategoryType, "id"> & { id: number };

export async function findAllCategories() {
  const res: Category[] = await fetch(WP_URL + "/categories").then((res) =>
    res.json()
  );
  return res;
}
