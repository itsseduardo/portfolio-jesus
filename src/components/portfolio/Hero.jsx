export default function Hero({ t, count }) {
  return (
    <header className="hero shell" id="top">
      <div>
        <span className="status">{t('Disponible para proyectos', 'Available for projects')}</span>
        <h1>Jesús E.<br /><span>Aguilar</span></h1>
        <p className="role">{t('Desarrollador de software', 'Software developer')}</p>
        <p className="intro">{t('Construyo sistemas de gestión para empresas y herramientas web para comunidades.', 'I build business management systems and web tools for communities.')}</p>
        <div className="actions">
          <a className="button primary" href="#work">{t('Ver proyectos', 'View projects')} ↓</a>
          <a className="button" href="#contact">{t('Contactar', 'Get in touch')} ↗</a>
        </div>
        <div className="social">
          <a href="https://github.com/itsseduardo" target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href="https://www.linkedin.com/in/jesusaguilars/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <span>{t('Valencia, España', 'Valencia, Spain')}</span>
        </div>
      </div>
      <div className="portrait">
        <img src="/portrait.webp" alt="Jesús E. Aguilar" width="800" height="1067" />
        <a href="#work"><strong>{count}</strong> {t('proyectos', 'projects')}</a>
      </div>
    </header>
  )
}
