import type { Post as PostType } from "@/content/posts.schema";
import { WP_URL } from "astro:env/server";

type Post = Omit<PostType, "id"> & { id: number };

export async function findAllPosts() {
  const res = await fetch(WP_URL + "/posts");
  const data = (await res.json()) as Post[];
  return data;
}
