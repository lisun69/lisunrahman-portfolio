// Loads your content from the data/ folder.
// Don't edit this file — update products, projects and recommendations in Pages CMS (or in data/*.json).
window.SITE_DATA = Promise.all(
  ['data/products.json', 'data/projects.json', 'data/recommendations.json']
    .map(u => fetch(u, { cache: 'no-cache' }).then(r => r.ok ? r.json() : []).catch(() => []))
);
