export async function fetchAPI(query, variables = {}) {
  const headers = { 'Content-Type': 'application/json' };
  
  if (import.meta.env.WORDPRESS_APP_PASSWORD) {
    headers['Authorization'] = 'Basic ' + btoa(
      import.meta.env.WORDPRESS_USER + ':' + import.meta.env.WORDPRESS_APP_PASSWORD
    );
  }

  const res = await fetch(import.meta.env.WORDPRESS_API_URL, {
    method: 'POST',
    headers,
    body: JSON.stringify({ query, variables }),
  });

  const json = await res.json();
  return json.data;
}
