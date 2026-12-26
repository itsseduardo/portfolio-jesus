import { useState } from 'react'
const email = 'jesus.dev8@gmail.com'

export default function Contact({ t }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = 'mailto:' + email
    }
  }

  return (
    <footer className="shell" id="contact">
      <h2>{t('¿Hablamos?', 'Let’s talk')}</h2>
      <a className="email" href={'mailto:' + email}>{email}</a>
      <div className="actions">
        <a className="button primary" href={'mailto:' + email}>{t('Enviar correo', 'Send email')} ↗</a>
        <button className="button" onClick={copy} aria-live="polite">
          {copied ? t('Copiado', 'Copied') : t('Copiar correo', 'Copy email')}
        </button>
      </div>
      <a href="#top">{t('Volver arriba', 'Back to top')} ↑</a>
    </footer>
  )
}
