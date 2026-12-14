;(function () {
  'use strict'

  const form = document.querySelector('#contact-enquiry')
  if (!form) return

  const errorMessage = form.querySelector('.contact-form-error')
  const successMessage = form.querySelector('.contact-form-success')
  const status = form.querySelector('[data-contact-status]')
  const messageField = form.querySelector('[data-contact-message]')
  const whatsappLink = form.querySelector('[data-contact-whatsapp]')
  const copyButton = form.querySelector('[data-copy-contact]')
  const whatsappNumber = '923710151430'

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

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    errorMessage.hidden = true
    successMessage.hidden = true

    if (!form.checkValidity()) {
      errorMessage.hidden = false
      form.reportValidity()
      return
    }

    const values = new FormData(form)
    const fields = [
      ['Full Name', values.get('name')],
      ['Company Name', values.get('company')],
      ['Email', values.get('email')],
      ['Phone / WhatsApp', values.get('phone')],
      ['Area of Interest', values.get('product')],
      ['Message', values.get('message')]
    ].filter(([, value]) => String(value || '').trim())

    const message = fields.map(([label, value]) => `${label}: ${String(value).trim()}`).join('\n')
    if (messageField) {
      messageField.value = message
      messageField.hidden = false
    }
    if (whatsappLink) whatsappLink.href = `https://wa.me/${whatsappNumber}`
    if (copyButton) copyButton.hidden = false
    window.open(`https://wa.me/${whatsappNumber}`, '_blank', 'noopener,noreferrer')
    successMessage.hidden = false

    if (!navigator.clipboard?.writeText) {
      if (status) status.textContent = 'WhatsApp opened. Select and copy the enquiry details below, then paste them into the chat and tap Send.'
      return
    }
    navigator.clipboard.writeText(message).then(
      () => {
        if (status) status.textContent = 'Enquiry details copied. WhatsApp opened; paste the message and tap Send to submit.'
      },
      () => {
        if (status) status.textContent = 'WhatsApp opened, but automatic copying was blocked. Copy the enquiry details below, then paste them into the chat and tap Send.'
      }
    )
  })
})()
