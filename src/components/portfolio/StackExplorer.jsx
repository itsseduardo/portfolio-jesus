import Technology from './Technology'
import { stackLayers } from '../../data/portfolio'

export default function StackExplorer({ t, projects }) {
  return (
    <section className="shell" id="stack">
      <h2>{t('Habilidades', 'Skills')}</h2>
      <div className="skills">
        {stackLayers.map((layer, index) => {
          const used = projects.filter(project => project.stack.some(tool => layer.tools.includes(tool)))
          return (
            <article key={layer.label}>
              <h3>{t(layer.label, ['Frontend', 'Backend', 'Data', 'Automation & AI', 'Delivery'][index])}</h3>
              <p>{t(layer.builds, layer.en)}</p>
              <ul className="tags">{layer.tools.map(tool => <Technology key={tool} tool={tool} />)}</ul>
              {used.length > 0 && <small>{used.map(project => project.title).join(' · ')}</small>}
            </article>
          )
        })}
      </div>
    </section>
  )
}
