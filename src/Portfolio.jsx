import { useState } from 'react'
import Navigation from './components/portfolio/Navigation'
import Conversation from './components/portfolio/Conversation'
import Technology from './components/portfolio/Technology'
import Hero from './components/portfolio/Hero'
import ProjectExplorer from './components/portfolio/ProjectExplorer'
import Journey from './components/portfolio/Journey'
import StackExplorer from './components/portfolio/StackExplorer'
import Contact from './components/portfolio/Contact'
import { projects } from './data/projects'
import { english } from './data/english'

export default function Portfolio() {
  const [en, setEnglish] = useState(false)
  const [light, setLight] = useState(false)
  const t = (es, translation) => en ? translation : es
  const cases = projects.map(project => en ? { ...project, ...english[project.slug] } : project)

  function toggleLanguage() {
    document.documentElement.lang = en ? 'es' : 'en'
    setEnglish(!en)
  }

  return (
    <div className={light ? 'site light' : 'site'}>
      <a className="skip-link" href="#work">{t('Ir a proyectos', 'Skip to projects')}</a>
      <Navigation t={t} light={light} toggleTheme={() => setLight(!light)} toggleLanguage={toggleLanguage} />
      <main>
        <Hero t={t} count={cases.length} />
        <ul className="tool-strip" aria-label={t('Tecnologías de mis proyectos', 'Project technologies')}>
          {['React', 'Next.js', 'TypeScript', 'Python', 'Django', 'PostgreSQL', 'Supabase', 'n8n', 'Docker', 'Vercel'].map(tool => <Technology key={tool} tool={tool} />)}
        </ul>
        <Conversation t={t} />
        <section id="about" className="shell split">
          <h2>{t('Sobre mí', 'About me')}</h2>
          <div>
            <p>{t('Nací en Colombia y vivo en Valencia. Empecé en administración y soporte técnico, donde aprendí a entender cómo trabaja cada equipo antes de diseñar una solución.', 'I was born in Colombia and live in Valencia. Working in administration and technical support taught me to understand how teams work before designing a solution.')}</p>
            <p>{t('Hoy desarrollo aplicaciones web, desde la interfaz hasta las API. He colaborado a distancia con equipos de Alemania, Canadá, Irlanda y Estados Unidos.', 'I build web applications from the interface to the APIs. I have worked remotely with teams in Germany, Canada, Ireland and the United States.')}</p>
            <p>{t('Automatizo tareas con n8n y webhooks. También desarrollo prototipos de agentes de IA que conectan modelos de lenguaje con APIs y flujos de trabajo.', 'I automate tasks with n8n and webhooks and prototype AI agents that connect language models with APIs and workflows.')}</p>
            <p>{t('Español nativo · Inglés B2 · Alemán A2', 'Native Spanish · English B2 · German A2')}</p>
          </div>
        </section>
        <Journey t={t} />
        <ProjectExplorer t={t} projects={cases} />
        <StackExplorer t={t} projects={cases} />
        <section id="education" className="shell split">
          <h2>{t('Formación', 'Education')}</h2>
          <div className="education">
            <h3>{t('Tecnología en Desarrollo de Software', 'Software Development Technologist')}</h3>
            <p>Universidad Tecnológica de Pereira · Colombia</p>
            <h3>AI Cybersecurity and Governance</h3>
            <p>Columbia University · Columbia Engineering Executive Education / Columbia+</p>
            <p>{t('Certificado de curso en línea · 26 de diciembre de 2026', 'Online course certificate · December 26, 2026')}</p>
            <a href="https://badges.plus.columbia.edu/dd4bf2cb-f2e7-4809-aaa9-9a242ef0f64a#acc.6wyloEuL" target="_blank" rel="noreferrer">{t('Ver certificado', 'View certificate')} ↗</a>
          </div>
        </section>
      </main>
      <Contact t={t} />
    </div>
  )
}
