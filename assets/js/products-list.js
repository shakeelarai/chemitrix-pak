;(function () {
  'use strict'

  const products = Array.isArray(window.CHEX_PRODUCTS) ? window.CHEX_PRODUCTS : []
  const catalog = document.querySelector('#products-catalog')
  const heroSearch = document.querySelector('#products-hero-search')
  const toolbarSearch = document.querySelector('#products-toolbar-search')
  const count = document.querySelector('#products-count')
  const letters = document.querySelector('#product-letters')
  const noResults = document.querySelector('#products-no-results')
  const clearButton = document.querySelector('#products-clear-search')
  let searchTimer

  function matchesSearch(product, term) {
    if (!term) return true
    const text = [product.name, product.cas, product.formula, product.short, product.description, ...(product.uses ? [product.uses] : [])].join(' ').toLowerCase()
    return text.includes(term)
  }

  function makeCard(product) {
    const article = document.createElement('article')
    article.className = 'product-card reveal'

    const name = document.createElement('h3')
    name.textContent = product.name

    const cas = document.createElement('p')
    cas.className = 'product-cas'
    cas.textContent = `CAS: ${product.cas}`
    cas.hidden = !product.cas

    const short = document.createElement('p')
    short.className = 'product-short'
    short.textContent = product.short

    const link = document.createElement('a')
    link.className = 'product-card-link'
    link.href = `products/detail.html?slug=${encodeURIComponent(product.slug)}`
    link.textContent = 'View Details & Enquire →'

    article.append(name, cas, short, link)
    return article
  }

  function render(term) {
    catalog.replaceChildren()
    noResults.hidden = true

    const filtered = products.filter(product => matchesSearch(product, term.toLowerCase().trim()))
    count.textContent = `${filtered.length} product${filtered.length === 1 ? '' : 's'}`

    if (!filtered.length) {
      noResults.hidden = false
      letters.replaceChildren()
      return
    }

    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
    const available = new Set(filtered.map(product => product.name[0].toUpperCase()).filter(letter => alphabet.includes(letter)))
    letters.replaceChildren()

    alphabet.filter(letter => available.has(letter)).forEach(letter => {
      const button = document.createElement('button')
      button.type = 'button'
      button.className = 'product-letter'
      button.textContent = letter
      button.dataset.letter = letter
      button.addEventListener('click', () => {
        const target = document.querySelector(`[data-letter-group="${letter}"]`)
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
      letters.appendChild(button)
    })

    const groups = {}
    filtered.forEach(product => {
      const letter = product.name[0].toUpperCase()
      if (!groups[letter]) groups[letter] = []
      groups[letter].push(product)
    })

    Object.keys(groups).sort().forEach(letter => {
      const group = document.createElement('section')
      group.className = 'product-letter-group'
      group.dataset.letterGroup = letter

      const heading = document.createElement('div')
      heading.className = 'product-group-heading'
      const title = document.createElement('h2')
      title.textContent = letter
      const groupCount = document.createElement('span')
      groupCount.textContent = `${groups[letter].length} product${groups[letter].length === 1 ? '' : 's'}`
      heading.append(title, groupCount)

      const divider = document.createElement('div')
      divider.className = 'product-group-divider'

      const grid = document.createElement('div')
      grid.className = 'product-card-grid'
      groups[letter].forEach(product => grid.appendChild(makeCard(product)))

      group.append(heading, divider, grid)
      catalog.appendChild(group)
    })

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          document.querySelectorAll('.product-letter').forEach(button => {
            button.classList.toggle('active', button.dataset.letter === entry.target.dataset.letterGroup)
          })
        }
      })
    }, { rootMargin: '-180px 0px -55% 0px', threshold: 0 })

    document.querySelectorAll('.product-letter-group').forEach(group => observer.observe(group))

    document.querySelectorAll('.product-card.reveal').forEach(card => card.classList.add('visible'))
  }

  function applySearch(term) {
    if (heroSearch) heroSearch.value = term
    toolbarSearch.value = term
    clearTimeout(searchTimer)
    searchTimer = setTimeout(() => render(term), 150)
  }

  toolbarSearch.addEventListener('input', event => applySearch(event.target.value))
  clearButton.addEventListener('click', () => applySearch(''))
  heroSearch.closest('form').addEventListener('submit', event => {
    event.preventDefault()
    applySearch(heroSearch.value)
    document.querySelector('#products-catalog-section').scrollIntoView({ behavior: 'smooth', block: 'start' })
  })

  render('')
})()
