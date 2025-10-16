import { getCollection } from "astro:content";

export async function GET() {
  const products = await getCollection("products").then((res) =>
    res.flatMap((r) => r.data)
  );

  return new Response(JSON.stringify(products));
}
