import { useState, useRef } from 'react'
import ProjectCaseStudy from './ProjectCaseStudy'

export default function ProjectExplorer({ t, projects }) {
  const [slug, select] = useState(null)
  const dialog = useRef(null)
  const selected = projects.find(project => project.slug === slug)

  function openCase(project) {
    select(project.slug)
    dialog.current.showModal()
    dialog.current.scrollTop = 0
  }

  return (
    <section className="shell" id="work">
      <h2>{t('Proyectos', 'Projects')}</h2>
      <div className="gallery">
        {projects.map(project => (
          <button key={project.id} className="card" data-project={project.slug} aria-haspopup="dialog" onClick={() => openCase(project)}>
            <img src={project.image} alt="" loading="lazy" />
            <span className="card-copy">
              <small>{project.category}</small>
              <strong>{project.title}</strong>
              <span>{project.result}</span>
              {project.stack.length > 0 && <span className="card-tools">{project.stack.slice(0, 4).join(' · ')}</span>}
              <b>{t('Ver proyecto', 'View project')}</b>
            </span>
          </button>
        ))}
      </div>
      <dialog ref={dialog} aria-labelledby="case-title" onClose={() => select(null)}
        onClick={event => {
          if (event.target === dialog.current) dialog.current.close()
        }}>
        <div className="dialog-content">
          <button className="control close" onClick={() => dialog.current.close()} aria-label={t('Cerrar', 'Close')}>×</button>
          {selected && <ProjectCaseStudy t={t} project={selected} />}
        </div>
      </dialog>
    </section>
  )
}
