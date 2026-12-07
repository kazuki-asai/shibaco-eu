/**
 * ShopWorks joins prefecture + address1 + address2 with no separator.
 * The overseas checkout example is:
 * prefecture: "Germany, "
 * address1: "Torstrasse 1, Berlin, 10119, "
 * address2: ""
 * country_code is sent on the checkout body, not inside customer.
 */
export function buildCheckoutCustomer(form, country) {
  const street = String(form.address1 || '').trim()
  const city = String(form.city || '').trim()
  const extra = String(form.address2 || '').trim()
  const zip = String(form.zip || '').trim()
  const locality = [street, city, zip].filter(Boolean).join(', ')

  return {
    lastName: String(form.lastName || '').trim(),
    firstName: String(form.firstName || '').trim(),
    email: String(form.email || '').trim(),
    phone: String(form.phone || '').trim(),
    zip,
    prefecture: `${country.name}, `,
    address1: locality ? `${locality}, ` : '',
    address2: extra,
  }
}
