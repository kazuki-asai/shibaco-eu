import assert from 'node:assert/strict'
import test from 'node:test'
import { hreflangLinks, japanPathFor } from './hreflang.js'

test('shared pages point en at the EU host and ja and x-default at Japan', () => {
  const links = hreflangLinks('/shipping')
  assert.deepEqual(links.map((link) => [link.hreflang, link.href]), [
    ['en', 'https://eu.shiba-co.com/shipping'],
    ['ja', 'https://shiba-co.com/shipping'],
    ['x-default', 'https://shiba-co.com/shipping'],
  ])
})

test('a product page does not reuse the EU numeric id on the Japan host', () => {
  assert.equal(japanPathFor('/products/9'), '/products')
  const ja = hreflangLinks('/products/9').find((link) => link.hreflang === 'ja')
  assert.equal(ja.href, 'https://shiba-co.com/products')
})

test('checkout has no language alternate', () => {
  assert.deepEqual(hreflangLinks('/checkout'), [])
})
