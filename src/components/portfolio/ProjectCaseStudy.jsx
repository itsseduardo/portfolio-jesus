export default function ProjectCaseStudy({ project, t }) {
  return (
    <article>
      <small>{project.category}</small>
      <h2 id="case-title">{project.title}</h2>
      <p>{project.description}</p>
      <div className="actions">
        {project.deployUrl && <a className="button primary" href={project.deployUrl} target="_blank" rel="noreferrer">{t('Visitar sitio', 'Visit site')} ↗</a>}
        {project.githubUrl && <a className="button" href={project.githubUrl} target="_blank" rel="noreferrer">{t('Ver código', 'View code')} ↗</a>}
      </div>
      <img src={project.image} alt={project.image.endsWith('.svg') ? t('Vista conceptual', 'Concept preview') : t('Captura del sitio', 'Website screenshot')} />
      <h3>{t('Desafío', 'Challenge')}</h3>
      <p>{project.challenge}</p>
      <h3>{t('Mi contribución', 'My contribution')}</h3>
      <p>{project.contribution}</p>
      <h3>{t('Resultado', 'Outcome')}</h3>
      <p>{project.result}</p>
      {project.modules?.length > 0 && <>
        <h3>{t('Funcionalidades', 'Features')}</h3>
        <ul className="tags">{project.modules.map(item => <li key={item}>{item}</li>)}</ul>
      </>}
      <ul className="tags">{project.stack.map(tool => <li key={tool}>{tool}</li>)}</ul>
      {project.notice && <aside><h3>{t('Uso responsable', 'Responsible use')}</h3><p>{project.notice}</p></aside>}
    </article>
  )
}
