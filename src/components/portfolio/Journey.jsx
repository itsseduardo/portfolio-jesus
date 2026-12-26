import { experience } from '../../data/portfolio'
import { summaries } from '../../data/english'

export default function Journey({ t }) {
  return (
    <section className="shell split" id="journey">
      <h2>{t('Experiencia', 'Experience')}</h2>
      <div>
        {experience.map((job, index) => (
          <details key={job.company} open={index === 0}>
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
