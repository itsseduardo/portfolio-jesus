import { useEffect, useState } from 'react'

function RoleSwitcher({ t }) {
  const roles = [
    'Fullstack Developer',
    t('Automatización con IA', 'AI automation'),
    t('Integración de APIs', 'API integration'),
    t('Sistemas de gestión', 'Business software'),
  ]
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    if (!playing) return
    const timer = setInterval(() => setIndex(current => (current + 1) % roles.length), 4500)
    return () => clearInterval(timer)
  }, [playing, index, roles.length])

  function advance() {
    setPlaying(false)
    setIndex(current => (current + 1) % roles.length)
  }

  return (
    <div className="role">
      <button className="role-next" onClick={advance} aria-label={roles[index] + ' · ' + t('Siguiente especialidad', 'Next specialty')}>
        <span aria-hidden="true">&gt;</span>
        <span className="role-text" key={roles[index]}>{roles[index]}</span>
      </button>
      <button className="role-toggle" onClick={() => setPlaying(!playing)}
        aria-label={playing ? t('Pausar rotación', 'Pause rotation') : t('Reanudar rotación', 'Resume rotation')}>
        <span aria-hidden="true">{playing ? 'Ⅱ' : '▶'}</span>
      </button>
    </div>
  )
}

export default function Hero({ t, count }) {
  return (
    <header className="hero shell" id="top">
      <div>
        <span className="status">{t('Disponible para proyectos', 'Available for projects')}</span>
        <h1>Jesús E.<br /><span>Aguilar</span></h1>
        <RoleSwitcher t={t} />
        <p className="intro">{t('En ServiHaus München unifiqué la agenda y la asignación de servicios. Para Rica Fruta desarrollé un sistema que permite preparar albaranes sin conexión.', 'At ServiHaus München I brought scheduling and job assignments together. For Rica Fruta I built a system for preparing delivery notes offline.')}</p>
        <div className="actions">
          <a className="button primary" href="#work">{t('Ver proyectos', 'View projects')} ↓</a>
          <a className="button" href="#help">{t('¿Te suena alguna de estas?', 'Sound familiar?')} ↓</a>
          <a className="button" href="#contact">{t('Contactar', 'Get in touch')} ↗</a>
        </div>
        <div className="social">
          <a href="https://github.com/itsseduardo" target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href="https://www.linkedin.com/in/jesusaguilars/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <span>{t('Valencia, España', 'Valencia, Spain')}</span>
        </div>
      </div>
      <div className="portrait">
        <img src="/portrait.webp" alt="Jesús E. Aguilar" width="760" height="852" />
        <a href="#work"><strong>{count}</strong> {t('proyectos', 'projects')}</a>
      </div>
    </header>
  )
}
