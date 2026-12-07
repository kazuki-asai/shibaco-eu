import { countryName } from '../config/shippingCountries.js'

/** Shown when ShopWorks cannot ship. amount null is not free shipping. */
export const NOT_SHIPPING_MESSAGE = 'Not shipping to this country yet'

/**
 * ShopWorks overseas quote (PR #369).
 * GET /api/overseas_shipping?country_code=XX
 *   { country_code, country_name, amount, available, estimated_days }
 * A country can be ordered only when available is true and amount is an integer >= 0.
 * amount 0 with available true is free shipping. amount null is not.
 */
export function parseAmount(value) {
  if (value == null || value === '') return null
  if (typeof value === 'string' && !/^\d+$/.test(value.trim())) return null
  const n = Number(value)
  if (!Number.isInteger(n) || n < 0) return null
  return n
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
  const amount = parseAmount(payload.amount)
  const shippable = payload.available === true && amount != null

  if (!shippable) {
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
}
