// route.js or getServerSideProps
export async function getServerSideProps() {
  const templateHtml = await fetchWebflowPage();
  const injectedHtml = injectDataIntoTemplate(templateHtml, data);
  return { props: { injectedHtml } };
}

// Component
export default function Page({ injectedHtml }) {
  return <div dangerouslySetInnerHTML={{ __html: injectedHtml }} />;
}
