;(function () {
  'use strict'

  const products = Array.isArray(window.CHEX_PRODUCTS) ? window.CHEX_PRODUCTS : []
  const industries = [...new Set(products.flatMap((product) => product.industries || []))]

  const ticker = document.querySelector('[data-supply-ticker]')
  if (ticker && industries.length) {
    const industryLabels = {
      Detergent: 'Detergents',
      Food: 'Food & Beverage',
      Paints: 'Paints & Coatings'
    }
    const names = industries
      .map((industry) => industryLabels[industry] || industry)
      .sort((a, b) => a.localeCompare(b))

    for (let copy = 0; copy < 2; copy += 1) {
      const group = document.createElement('div')
      group.className = 'home-supply-group'
      if (copy > 0) group.setAttribute('aria-hidden', 'true')

      names.forEach((name) => {
        const item = document.createElement('span')
        item.className = 'home-supply-item'
        item.textContent = name
        group.append(item)
      })

      ticker.append(group)
    }
  }
})()
