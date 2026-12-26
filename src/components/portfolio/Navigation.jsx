import { useState } from 'react'

export default function Navigation({ t, light, toggleTheme, toggleLanguage }) {
  const [open, setOpen] = useState(false)
  const links = [
    ['about', t('Sobre mí', 'About')], ['journey', t('Experiencia', 'Experience')],
    ['help', t('Soluciones', 'Solutions')], ['work', t('Proyectos', 'Projects')], ['stack', t('Habilidades', 'Skills')],
    ['education', t('Formación', 'Education')], ['contact', t('Contacto', 'Contact')]
  ]
  return (
    <nav onKeyDown={event => {
      if (event.key === 'Escape') setOpen(false)
    }} aria-label={t('Navegación principal', 'Main navigation')}>
      <div className="shell nav-inner">
        <a className="brand" href="#top" onClick={() => setOpen(false)}><b>JA</b> Jesús E. Aguilar</a>
        <div id="links" className={open ? 'links open' : 'links'}>
          {links.map(([id, label]) => <a key={id} href={'#' + id} onClick={() => setOpen(false)}>{label}</a>)}
        </div>
        <button className="control" onClick={toggleLanguage} aria-label={t('Cambiar a inglés', 'Switch to Spanish')}>{t('EN', 'ES')}</button>
        <button className="control" onClick={toggleTheme} aria-label={light ? t('Tema oscuro', 'Dark theme') : t('Tema claro', 'Light theme')}>{light ? '☾' : '☼'}</button>
        <button className="control menu" aria-controls="links" aria-expanded={open} aria-label={t('Menú', 'Menu')} onClick={() => setOpen(!open)}>{open ? '×' : '☰'}</button>
      </div>
    </nav>
  )
}
