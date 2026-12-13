import assert from 'node:assert/strict'
import test from 'node:test'
import { hreflangLinks, japanPathFor } from './hreflang.js'

test('shared pages point ja at Japan and x-default at the EU page', () => {
  const links = hreflangLinks('/shipping')
  assert.deepEqual(links.map((link) => [link.hreflang, link.href]), [
    ['en', 'https://eu.shiba-co.com/shipping'],
    ['ja', 'https://shiba-co.com/shipping'],
    ['x-default', 'https://eu.shiba-co.com/shipping'],
  ])
})

test('a product page has no hreflang', () => {
  assert.equal(japanPathFor('/products/9'), null)
  assert.deepEqual(hreflangLinks('/products/9'), [])
})

test('checkout has no language alternate', () => {
  assert.deepEqual(hreflangLinks('/checkout'), [])
})
