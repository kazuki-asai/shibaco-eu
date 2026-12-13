export const REGION_COOKIE_NAME = 'shibaco_region'
export const REGION_STAY_VALUE = 'stay'
export const REGION_MAX_AGE_SECONDS = 60 * 60 * 24 * 30

function sharesShibaDomain(hostname) {
  const host = String(hostname || '').toLowerCase()
  return host === 'shiba-co.com' || host.endsWith('.shiba-co.com')
}

export function stayCookie(stayParam, hostname) {
  if (String(stayParam ?? '') !== '1') return null
  const domain = sharesShibaDomain(hostname) ? '; Domain=shiba-co.com' : ''
  return `${REGION_COOKIE_NAME}=${REGION_STAY_VALUE}; Max-Age=${REGION_MAX_AGE_SECONDS}; Path=/; SameSite=Lax${domain}`
}

export function applyStayFromSearch(search, writeCookie, hostname) {
  const stay = new URLSearchParams(String(search || '')).get('stay')
  const cookie = stayCookie(stay, hostname)
  if (!cookie) return false
  writeCookie(cookie)
  return true
}
