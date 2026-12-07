export const REGION_COOKIE_NAME = 'shibaco_region'
export const REGION_STAY_VALUE = 'stay'
export const REGION_MAX_AGE_SECONDS = 60 * 60 * 24 * 30

export function stayCookie(stayParam) {
  if (String(stayParam ?? '') !== '1') return null
  return `${REGION_COOKIE_NAME}=${REGION_STAY_VALUE}; Max-Age=${REGION_MAX_AGE_SECONDS}; Path=/; SameSite=Lax`
}

export function applyStayFromSearch(search, writeCookie) {
  const stay = new URLSearchParams(String(search || '')).get('stay')
  const cookie = stayCookie(stay)
  if (!cookie) return false
  writeCookie(cookie)
  return true
}
