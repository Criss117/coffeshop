import { getCollection } from "astro:content";

export async function GET() {
  const data = await getCollection("posts").then((res) =>
    res.flatMap((r) => r.data)
  );

  return new Response(JSON.stringify(data));
}
