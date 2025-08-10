// lib/getData.js
import content from "../data/content.json";

export function getPageData(slug) {
  return content.find((item) => item.slug === slug) || null;
}
