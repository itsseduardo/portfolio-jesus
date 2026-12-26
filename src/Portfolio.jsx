import { useState } from 'react'
import Navigation from './components/portfolio/Navigation'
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
          {[...new Set(cases.flatMap(project => project.stack))].map(tool => <li key={tool}>{tool}</li>)}
        </ul>
        <section id="about" className="shell split">
          <h2>{t('Sobre mí', 'About me')}</h2>
          <div>
            <p>{t('Nací en Colombia y vivo en Valencia. Empecé en administración y soporte técnico, donde aprendí a entender cómo trabaja cada equipo antes de diseñar una solución.', 'I was born in Colombia and live in Valencia. Working in administration and technical support taught me to understand how teams work before designing a solution.')}</p>
            <p>{t('Hoy desarrollo aplicaciones web, desde la interfaz hasta las API. He colaborado a distancia con equipos de Alemania, Canadá, Irlanda y Estados Unidos.', 'I build web applications from the interface to the APIs. I have worked remotely with teams in Germany, Canada, Ireland and the United States.')}</p>
          </div>
        </section>
        <Journey t={t} />
        <section id="help" className="shell">
          <h2>{t('¿Te suena alguna de estas?', 'Sound familiar?')}</h2>
          <div className="thread">
            <ul>
              {[
                t('Cada semana copiamos los mismos datos para preparar las facturas.', 'Every week we copy the same data to prepare invoices.'),
                t('Para saber quién atiende un servicio hay que preguntar en tres chats.', 'We check three group chats to find out who is handling a job.'),
                t('Tenemos varias hojas de cálculo y nadie sabe cuál está actualizada.', 'We have several spreadsheets and nobody knows which one is current.'),
                t('Los clientes nos preguntan siempre lo mismo por correo.', 'Customers keep emailing us the same questions.'),
                t('Cada persona del equipo necesita permisos distintos.', 'Everyone on the team needs different permissions.'),
                t('El sistema que usamos ya se nos ha quedado pequeño.', 'We have outgrown our current system.')
              ].map(message => <li key={message}>{message}</li>)}
            </ul>
            <p>{t('Cuéntame cómo trabajáis hoy y vemos qué tareas podemos simplificar.', 'Tell me how your team works today and let’s see what we can simplify.')}</p>
            <a className="button primary" href="mailto:jesus.dev8@gmail.com">{t('Hablemos de tu proceso', 'Discuss your workflow')} ↗</a>
          </div>
        </section>
        <ProjectExplorer t={t} projects={cases} />
        <StackExplorer t={t} projects={cases} />
        <section id="education" className="shell split">
          <h2>{t('Formación', 'Education')}</h2>
          <div><h3>{t('Desarrollo de software', 'Software development')}</h3><p>Universidad Tecnológica de Pereira · Colombia</p></div>
        </section>
      </main>
      <Contact t={t} />
    </div>
  )
}
