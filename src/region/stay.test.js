import assert from 'node:assert/strict'
import test from 'node:test'
import { REGION_MAX_AGE_SECONDS, applyStayFromSearch, stayCookie } from './stay.js'

test('stay=1 sets a 30-day region cookie shared on shiba-co.com', () => {
  assert.equal(
    stayCookie('1', 'eu.shiba-co.com'),
    `shibaco_region=stay; Max-Age=${REGION_MAX_AGE_SECONDS}; Path=/; SameSite=Lax; Domain=shiba-co.com`,
  )
  assert.equal(
    stayCookie('1', 'localhost'),
    `shibaco_region=stay; Max-Age=${REGION_MAX_AGE_SECONDS}; Path=/; SameSite=Lax`,
  )
  assert.equal(REGION_MAX_AGE_SECONDS, 2592000)
})

test('other values do not set the cookie', () => {
  assert.equal(stayCookie(null), null)
  assert.equal(stayCookie('0'), null)
  const writes = []
  assert.equal(applyStayFromSearch('?stay=0', (value) => writes.push(value)), false)
  assert.deepEqual(writes, [])
  assert.equal(applyStayFromSearch('?stay=1', (value) => writes.push(value)), true)
  assert.equal(writes.length, 1)
})
