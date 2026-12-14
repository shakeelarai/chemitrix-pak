class IronboundHeader extends HTMLElement {
  connectedCallback() {
    const assetPrefix = location.pathname.includes('/products/') ? '../' : ''
    this.innerHTML = `
      <div class="topbar">
        <div class="container topbar-inner">
          <p class="topbar-item">Industrial &amp; laboratory chemical supplier</p>
          <p class="topbar-item topbar-mid"> </p>
          <p class="topbar-item topbar-end">
            <a href="mailto:chemitrixpakistan@gmail.com">chemitrixpakistan@gmail.com</a>
            <a href="tel:+923710151430">+923710151430</a>
          </p>
        </div>
      </div>
      <header class="site-header" id="top">
        <div class="container nav-wrap">
          <a href="${assetPrefix}index.html" class="brand">
            <img src="${assetPrefix}assets/img/logo1-removebg-preview.png" alt="Chemitrix Pakistan">
          </a>
          <button class="nav-toggle" aria-label="Toggle menu" aria-expanded="false" aria-controls="site-nav">&#9776;</button>
          <nav class="nav-links" id="site-nav" aria-label="Primary">
            <a href="${assetPrefix}index.html" class="nav-link">Home</a>
            <a href="${assetPrefix}about.html" class="nav-link">About</a>
            <a href="${assetPrefix}service.html" class="nav-link">Services</a>
            <a href="${assetPrefix}project.html" class="nav-link">Products</a>
            <a href="${assetPrefix}blog.html" class="nav-link">Insights</a>
            <a href="${assetPrefix}contact.html" class="nav-link">Contact</a>
            <a href="${assetPrefix}quote.html" class="nav-cta">Request a Quote</a>
          </nav>
        </div>
      </header>
      <a class="floating-whatsapp" href="https://wa.me/923710151430" target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp">
        <img src="${assetPrefix}assets/img/whatsapp-icon.png" alt="" aria-hidden="true">
        <span>Chat on WhatsApp</span>
      </a>
    `

    const page = location.pathname.split('/').pop() || 'index.html'
    this.querySelectorAll('.nav-link, .nav-cta').forEach((link) => {
      const active = link.pathname.split('/').pop() === page
      link.classList.toggle('active', active)
      if (active) link.setAttribute('aria-current', 'page')
    })
  }
}

customElements.define('site-header', IronboundHeader)
