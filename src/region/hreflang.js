export const EU_ORIGIN = 'https://eu.shiba-co.com'
export const JAPAN_ORIGIN = 'https://shiba-co.com'
export const JAPAN_SITE_HREF = `${JAPAN_ORIGIN}/?stay=1`

const SHARED_PATHS = new Set([
  '/',
  '/products',
  '/brand-story',
  '/shipping',
  '/returns',
  '/faq',
  '/privacy-policy',
  '/legal',
  '/contact',
])

function cleanPath(path) {
  const value = String(path || '/')
  const withoutQuery = value.split('?')[0].split('#')[0] || '/'
  if (withoutQuery.length > 1 && withoutQuery.endsWith('/')) return withoutQuery.slice(0, -1)
  return withoutQuery
}

/**
 * Product ids differ between the Japan shop and the EU shop, so a product
 * detail page pairs with the Japan catalogue rather than the same numeric id.
 */
export function japanPathFor(path) {
  const clean = cleanPath(path)
  if (clean.startsWith('/products/')) return '/products'
  return SHARED_PATHS.has(clean) ? clean : null
}

export function hreflangLinks(path) {
  const clean = cleanPath(path)
  const japanPath = japanPathFor(clean)
  if (!japanPath && !SHARED_PATHS.has(clean)) return []
  const enHref = `${EU_ORIGIN}${clean}`
  const jaHref = `${JAPAN_ORIGIN}${japanPath || clean}`
  return [
    { rel: 'alternate', hreflang: 'en', href: enHref },
    { rel: 'alternate', hreflang: 'ja', href: jaHref },
    { rel: 'alternate', hreflang: 'x-default', href: jaHref },
  ]
}
