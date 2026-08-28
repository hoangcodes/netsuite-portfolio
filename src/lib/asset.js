/**
 * Resolve a path to a file in /public against the app's base URL.
 *
 * Vite does NOT rewrite string paths used in JS (unlike imports or
 * index.html), so a bare '/images/x.jpg' would 404 when the site is
 * served from a subpath like /netsuite-portfolio/ on GitHub Pages. Wrap any
 * public-asset path referenced from data/components in asset().
 *
 * asset('/images/avatar.jpg') -> '/netsuite-portfolio/images/avatar.jpg' (prod)
 *                             -> '/images/avatar.jpg'           (dev)
 */
export function asset(path) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '')
  const clean = String(path).replace(/^\//, '')
  return `${base}/${clean}`
}
