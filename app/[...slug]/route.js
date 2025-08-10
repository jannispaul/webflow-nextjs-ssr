export const dynamic = "force-dynamic"; // always fresh

export async function GET(request, { params }) {
  const slugPath = params.slug ? params.slug.join("/") : "";

  const webflowUrl = `https://arise.so/${slugPath}`;

  const res = await fetch(webflowUrl, { cache: "no-store" });

  if (!res.ok) {
    return new Response("Not found", { status: 404 });
  }

  const html = await res.text();

  return new Response(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html",
    },
  });
}
