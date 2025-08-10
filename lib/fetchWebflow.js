// lib/fetchWebflow.js
export async function fetchWebflowTemplate(path) {
  const base = process.env.WEBFLOW_BASE || "https://arise.so";
  const url = path ? `${base}/${path}` : `${base}/`;
  const res = await fetch(url, { headers: { "User-Agent": "Next.js SSR proxy" } });
  if (!res.ok) throw new Error(`Failed to fetch Webflow template (${res.status})`);
  return await res.text();
}
