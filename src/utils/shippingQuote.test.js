import assert from 'node:assert/strict'
import test from 'node:test'
import { normalizeShippingList, quoteFromPayload } from './shippingQuote.js'

test('a numeric amount with available true is a quote, including zero', () => {
  assert.deepEqual(quoteFromPayload({ country_code: 'de', amount: 1800, available: true, estimated_days: 12 }), {
    status: 'quoted',
    amount: 1800,
    countryCode: 'DE',
    estimatedDays: 12,
    message: null,
  })
  const zero = quoteFromPayload({ country_code: 'FR', amount: 0, available: true })
  assert.equal(zero.status, 'quoted')
  assert.equal(zero.amount, 0)
  assert.equal(zero.estimatedDays, null)
})

test('null amount or available false stops the order', () => {
  const missing = quoteFromPayload({
    country_code: 'DE',
    country_name: 'ドイツ',
    amount: null,
    available: false,
  })
  assert.equal(missing.status, 'unavailable')
  assert.equal(missing.amount, null)
  assert.equal(missing.message, 'Not shipping to this country yet')

  const closed = quoteFromPayload({ country_code: 'DE', amount: 1000, available: false })
  assert.equal(closed.status, 'unavailable')
  assert.equal(closed.amount, null)
})

test('the list keeps the API country-code order and English names', () => {
  const rows = normalizeShippingList([
    { country_code: 'DE', country_name: 'ドイツ', amount: 2000, available: true },
    { country_code: 'FR', country_name: 'フランス', amount: 0, available: true },
    { country_name: 'オーストリア', amount: 1000, available: true },
    { country_code: 'AT', country_name: 'オーストリア', amount: null, available: false },
  ])
  assert.deepEqual(
    rows.map((row) => [row.countryCode, row.countryName, row.status, row.amount]),
    [
      ['DE', 'Germany', 'quoted', 2000],
      ['FR', 'France', 'quoted', 0],
      ['AT', 'Austria', 'unavailable', null],
    ],
  )
})
