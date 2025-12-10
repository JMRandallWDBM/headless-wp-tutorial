export async function getSeoHead(slug) {
  // We ask SEOPress: "Give me the head tags for this post"
  const res = await fetch(`https://admin.syncshepherd.org/wp-json/seopress/v1/posts/slug/${slug}`);
  
  if (!res.ok) return '';

  const data = await res.json();
  // The API returns the full HTML string for the <head>
  return data.head_html;
}