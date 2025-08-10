import fs from "fs";
import path from "path";

// Fetch template at build time, store in memory
let templateHtml = null;

async function getTemplate() {
  if (!templateHtml) {
    console.log("Fetching Webflow template once...");
    const res = await fetch("https://arise.so/test", { cache: "force-cache" });
    templateHtml = await res.text();
  }
  return templateHtml;
}

// Generate static params for all products
export async function generateStaticParams() {
  const dataPath = path.join(process.cwd(), "data/items.json");
  const items = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  return items.map((item) => ({ slug: item.slug }));
}

// Page component
export default async function Page({ params }) {
  const dataPath = path.join(process.cwd(), "data/items.json");
  const items = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  const item = items.find((i) => i.slug === params.slug);

  if (!item) {
    return <h1>404 - Not Found</h1>;
  }

  const webflowHtml = await getTemplate();

  // Replace placeholder markers from Webflow embed
  const injectedHtml = webflowHtml.replace("&lt;!--CMS:TITLE--&gt;", item.title).replace("&lt;!--CMS:DESCRIPTION--&gt;", item.description);

  return <div dangerouslySetInnerHTML={{ __html: injectedHtml }} />;
}

// Optional: revalidate every X seconds (0 = only rebuild on deploy)
export const revalidate = 0;
