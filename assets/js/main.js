;(function () {
  'use strict'
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target) }
      })
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
  )
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
  const toggle = document.querySelector('.nav-toggle')
  const links = document.querySelector('.nav-links')
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = !links.classList.contains('open')
      links.classList.toggle('open', open)
      toggle.classList.toggle('open', open)
      toggle.setAttribute('aria-expanded', open)
    })
    document.addEventListener('click', (e) => {
      if (!toggle.contains(e.target) && !links.contains(e.target)) {
        links.classList.remove('open'); toggle.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false')
      }
    })
  }
  const page = location.pathname.split('/').pop() || 'index.html'
  document.querySelectorAll('.nav-link').forEach((a) => {
    a.classList.toggle('active', a.pathname.split('/').pop() === page)
  })
  const yearEl = document.querySelector('[data-year]')
  if (yearEl) yearEl.textContent = new Date().getFullYear()
  const btt = document.querySelector('.back-to-top')
  if (btt) {
    window.addEventListener('scroll', () => btt.classList.toggle('show', window.scrollY > 400), { passive: true })
    btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }))
  }
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href')
      if (id === '#') return
      const t = document.querySelector(id)
      if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }) }
    })
  })
  const heroImgs = document.querySelectorAll('.hero-bg img')
  if (heroImgs.length > 1) {
    let i = 0
    setInterval(() => {
      heroImgs[i].classList.remove('active')
      i = (i + 1) % heroImgs.length
      heroImgs[i].classList.add('active')
    }, 6000)
  }
  document.querySelectorAll('[data-form]').forEach((form) => {
    const ok = form.querySelector('.form-ok')
    const err = form.querySelector('.form-err')
    const whatsappLink = form.querySelector('[data-whatsapp-link]')
    const status = form.querySelector('[data-submit-status]')
    const messageField = form.querySelector('[data-whatsapp-message]')
    const copyButton = form.querySelector('[data-copy-whatsapp]')

    if (copyButton && messageField && status) {
      copyButton.addEventListener('click', async () => {
        if (!navigator.clipboard?.writeText) {
          status.textContent = 'Clipboard access is unavailable. Select and copy the enquiry details below.'
          messageField.focus()
          messageField.select()
          return
        }
        try {
          await navigator.clipboard.writeText(messageField.value)
          status.textContent = 'Enquiry details copied. Paste them into WhatsApp and tap Send.'
        } catch {
          status.textContent = 'Clipboard access was blocked. Select and copy the enquiry details below.'
          messageField.focus()
          messageField.select()
        }
      })
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault()
      if (ok) ok.classList.remove('show')
      if (err) err.classList.remove('show')
      if (!form.checkValidity()) {
        if (err) err.classList.add('show')
        form.querySelector(':invalid')?.focus()
        return
      }

      const fields = Array.from(form.querySelectorAll('input[name], textarea[name], select[name]'))
        .map((field) => {
          const label = field.labels?.[0]?.textContent.replace(/\s*\*$/, '').trim() || field.name
          return `${label}: ${field.value.trim() || 'Not provided'}`
        })
      const pageName = location.pathname.endsWith('quote.html') ? 'Quote page' : 'Home page'
      const message = [`Bulk enquiry from ${pageName}`, '', ...fields].join('\n')
      const whatsappUrl = 'https://wa.me/923710151430'
      if (whatsappLink) whatsappLink.href = whatsappUrl
      if (messageField) {
        messageField.value = message
        messageField.hidden = false
      }
      if (copyButton) copyButton.hidden = false
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
      if (ok) ok.classList.add('show')

      if (!navigator.clipboard?.writeText) {
        if (status) status.textContent = 'WhatsApp opened. Select and copy the enquiry details below, then paste them into the chat and tap Send.'
        return
      }
      try {
        await navigator.clipboard.writeText(message)
        if (status) status.textContent = 'Enquiry details copied. WhatsApp opened; paste the message and tap Send to submit.'
      } catch {
        if (status) status.textContent = 'WhatsApp opened, but automatic copying was blocked. Copy the enquiry details below, then paste them into the chat and tap Send.'
      }
    })
  })
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'))
  }
})()
