import { experience } from '../../data/portfolio'
import { summaries } from '../../data/english'

export default function Journey({ t }) {
  return (
    <section className="shell split" id="journey">
      <h2>{t('Experiencia', 'Experience')}</h2>
      <div>
        <details open>
          <summary>
            <small>{t('Septiembre de 2025 – Actualidad', 'September 2025 – Present')}</small>
            <strong>Lead Software Developer · Freelance</strong>
            ServiHaus München · {t('Remoto, Alemania', 'Remote, Germany')}
          </summary>
          <p>{t('Lidero el desarrollo y despliegue de una plataforma que reúne clientes, empleados, servicios, contratos y materiales. Diseño los flujos de trabajo y los permisos de administradores, empleados y clientes, desde la interfaz hasta la base de datos.', 'I lead development and deployment of a platform for clients, employees, services, contracts and materials. I design workflows and permissions for administrators, employees and clients, from the interface to the database.')}</p>
          <a href="https://www.servihausmunchen.de/" target="_blank" rel="noreferrer">ServiHaus München ↗</a>
        </details>
        {experience.map((job, index) => (
          <details key={job.company}>
            <summary><small>{job.date} · {t(job.range, ['Jan – Aug', 'May – Dec', 'Jul – Mar', 'Jan – Jun'][index])}</small>
              <strong>{job.role}</strong>
              {t(job.company, job.company.split(' · ')[0] + ' · ' + ['USA', 'Ireland', 'Canada', 'Germany'][index])}
            </summary>
            <p>{t(job.summary, summaries[index])}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
