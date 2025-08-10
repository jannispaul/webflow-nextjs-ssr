// lib/injectData.js
// export function injectDataIntoTemplate(html, data) {
//   if (!data) return html;
//   return html.replace(/<!--CMS:TITLE-->/g, data.title || "").replace(/<!--CMS:DESCRIPTION-->/g, data.description || "");
// }

export function injectDataIntoTemplate(html, data) {
  if (!data) return html;
  return html.replace(/&lt;!--CMS:DESCRIPTION--&gt;/g, data.description || "").replace(/&lt;!--CMS:TITLE--&gt;/g, data.title || "");
}
