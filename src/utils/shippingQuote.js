import { countryName } from '../config/shippingCountries.js'

/** Shown when ShopWorks has no rate, or available is false. Not a free-shipping offer. */
export const NOT_SHIPPING_MESSAGE = 'Not shipping to this country yet'

/**
 * ShopWorks overseas quote.
 * GET /api/overseas_shipping?country_code=XX
 *   { country_code, amount, available, estimated_days? }
 * amount is an integer yen value from the shop. This file never invents one.
 * amount null, or available false, means the country cannot be ordered.
 */
export function parseAmount(value) {
  if (value == null || value === '') return null
  const n = Number(value)
  if (!Number.isFinite(n) || n < 0) return null
  return Math.round(n)
}

function parseEstimatedDays(payload) {
  const raw = payload?.estimated_days ?? payload?.estimatedDays
  if (raw == null || raw === '') return null
  const n = Number(raw)
  if (!Number.isInteger(n) || n <= 0) return null
  return n
}

export function quoteFromPayload(payload) {
  if (!payload || typeof payload !== 'object') {
    return {
      status: 'error',
      amount: null,
      countryCode: '',
      estimatedDays: null,
      message: 'Could not retrieve shipping cost.',
    }
  }

  const countryCode = String(payload.country_code ?? payload.countryCode ?? '')
    .trim()
    .toUpperCase()
  const amount = parseAmount(payload.amount ?? payload.shipping_amount ?? payload.shipping_fee ?? payload.fee)
  const unavailable = payload.available === false || payload.unavailable === true || amount == null

  if (unavailable) {
    return {
      status: 'unavailable',
      amount: null,
      countryCode,
      estimatedDays: null,
      message: NOT_SHIPPING_MESSAGE,
    }
  }

  return {
    status: 'quoted',
    amount,
    countryCode,
    estimatedDays: parseEstimatedDays(payload),
    message: null,
  }
}

export function normalizeShippingList(data) {
  const list = Array.isArray(data)
    ? data
    : Array.isArray(data?.overseas_shippings)
      ? data.overseas_shippings
      : Array.isArray(data?.data)
        ? data.data
        : []

  return list
    .map((item) => {
      const quote = quoteFromPayload(item)
      if (!quote.countryCode) return null
      return {
        ...quote,
        countryName: countryName(quote.countryCode),
      }
    })
    .filter(Boolean)
    .sort((a, b) => a.countryName.localeCompare(b.countryName, 'en'))
}
