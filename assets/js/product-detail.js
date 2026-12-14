;(function () {
  'use strict'

  const root = document.querySelector('[data-product-detail]')
  const products = Array.isArray(window.CHEX_PRODUCTS) ? window.CHEX_PRODUCTS : []
  if (!root) return

  const slug = new URLSearchParams(window.location.search).get('slug') || root.dataset.productDetail
  const product = products.find(item => item.slug === slug)
  if (!product) {
    root.textContent = 'Product not found.'
    return
  }

  document.title = `${product.name} — Chemitrix Pakistan`

  function setText(selector, value) {
    root.querySelectorAll(selector).forEach(element => {
      element.textContent = value
    })
  }

  setText('[data-product-name]', product.name)
  setText('[data-product-cas]', product.cas)
  setText('[data-product-formula]', product.formula)
  setText('[data-product-description]', product.description)
  setText('[data-product-uses]', product.uses)
  setText('[data-product-safety]', product.safety)
  setText('[data-product-supply]', product.supplyType)
  setText('[data-product-min-order]', product.minOrder)

  root.querySelectorAll('[data-product-cas]').forEach(element => {
    const casContainer = element.closest('.detail-chip, .detail-info-row')
    if (!product.cas && casContainer) casContainer.hidden = true
  })
  root.querySelectorAll('[data-product-formula]').forEach(element => {
    const formulaContainer = element.closest('.detail-chip, .detail-info-header')
    if (!product.formula && formulaContainer) formulaContainer.hidden = true
  })

  // TODO: Replace if separate wholesale and retail WhatsApp numbers are added later.
  const phone = '923710151430'
  const wholesaleText = `Hi, I want a wholesale quote for ${product.name}`
  const retailText = `Hi, I want a retail quote for ${product.name}`
  root.querySelector('[data-wholesale-link]').href = `https://wa.me/${phone}?text=${encodeURIComponent(wholesaleText)}`
  root.querySelector('[data-retail-link]').href = `https://wa.me/${phone}?text=${encodeURIComponent(retailText)}`

  const phoneLink = root.querySelector('[data-phone-link]')
  phoneLink.textContent = '+923710151430'
  phoneLink.href = 'tel:+923710151430'

  const related = products.filter(item => item.slug !== product.slug).slice(0, 10)
  const relatedGrid = root.querySelector('[data-related-products]')
  relatedGrid.replaceChildren()
  related.forEach(item => {
    const link = document.createElement('a')
    link.className = 'detail-related-card'
    link.href = `detail.html?slug=${encodeURIComponent(item.slug)}`

    const title = document.createElement('strong')
    title.textContent = item.name
    const use = document.createElement('span')
    use.textContent = item.short

    link.append(title, use)
    relatedGrid.appendChild(link)
  })
})()
