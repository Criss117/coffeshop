import { getCollection } from "astro:content";

export async function GET() {
  const categories = await getCollection("blogPage").then((res) =>
    res.flatMap((r) => r.data)
  );

  return new Response(JSON.stringify(categories));
}
