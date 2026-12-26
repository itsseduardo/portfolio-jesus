import { stackLayers } from '../../data/portfolio'

export default function StackExplorer({ t, projects }) {
  return (
    <section className="shell split" id="stack">
      <h2>{t('Habilidades', 'Skills')}</h2>
      <div>
        {stackLayers.map((layer, index) => {
          const used = projects.filter(project => project.stack.some(tool => layer.tools.includes(tool)))
          return (
            <details key={layer.id} open={index === 0}>
              <summary><strong>{t(['Interfaz', 'Aplicación', 'Datos', 'Despliegue'][index], layer.label)}</strong></summary>
              <p>{t(layer.builds, ['Responsive interfaces and interactive dashboards.', 'Services, integrations and business logic.', 'Data models and storage for web applications.', 'Deployment and reproducible environments.'][index])}</p>
              <ul className="tags">{layer.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
              {used.length > 0 && <p>{used.map(project => project.title).join(' · ')}</p>}
            </details>
          )
        })}
      </div>
    </section>
  )
}
