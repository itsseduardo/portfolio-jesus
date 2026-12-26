import { useState } from 'react'

export default function Conversation({ t }) {
  const [selected, setSelected] = useState(null)
  const messages = [
    t('Cada semana copiamos los mismos datos para preparar las facturas.', 'Every week we copy the same data to prepare invoices.'),
    t('Para saber quién atiende un servicio hay que preguntar en tres chats.', 'We check three group chats to find out who is handling a job.'),
    t('Tenemos varias hojas de cálculo y nadie sabe cuál está actualizada.', 'We have several spreadsheets and nobody knows which one is current.'),
    t('Los clientes nos preguntan siempre lo mismo por correo.', 'Customers keep emailing us the same questions.'),
    t('Cada persona del equipo necesita permisos distintos.', 'Everyone on the team needs different permissions.'),
    t('El sistema que usamos ya se nos ha quedado pequeño.', 'We have outgrown our current system.')
  ]
  const replies = [
    t('Una plantilla conectada a tus clientes y productos puede rellenar cada borrador automáticamente.', 'A template connected to your clients and products can fill each draft automatically.'),
    t('Un calendario compartido puede mostrar el responsable y el estado de cada servicio.', 'A shared calendar can show the owner and status of each job.'),
    t('Podemos centralizar los registros y mostrar quién hizo el último cambio.', 'We can centralize records and show who last updated them.'),
    t('Un flujo con n8n puede clasificar consultas y preparar respuestas para que tu equipo las revise.', 'An n8n workflow can classify requests and draft replies for your team to review.'),
    t('Podemos definir permisos por rol y limitar el acceso a los datos que cada persona necesita.', 'We can define roles and limit access to the data each person needs.'),
    t('Revisaría qué tareas se han vuelto difíciles y priorizaría los cambios con tu equipo.', 'I would review the tasks that have become difficult and prioritize changes with your team.')
  ]
  const subject = t('Consulta sobre automatización', 'Workflow enquiry')
  const body = selected === null ? '' : messages[selected] + '\n\n' + t('Así trabajamos actualmente', 'How we work today') + '\n'
  const mail = 'mailto:jesus.dev8@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)

  return (
    <section id="help" className="shell">
      <h2>{t('¿Te suena alguna de estas?', 'Sound familiar?')}</h2>
      <div className="thread">
        <span>{t('Elige una situación para ver cómo la abordaría.', 'Choose a situation to see how I would approach it.')}</span>
        <ul>
          {messages.map((message, index) => (
            <li key={message}>
              <button aria-pressed={selected === index} onClick={() => setSelected(index)}>
                {message} <span aria-hidden="true">{selected === index ? '✓' : '↗'}</span>
              </button>
            </li>
          ))}
        </ul>
        <p aria-live="polite">{replies[selected] ?? t('Cuéntame cómo trabajáis hoy y vemos qué tareas podemos simplificar.', 'Tell me how your team works today and let’s see what we can simplify.')}</p>
        <a className="button primary" href={mail}>{t('Hablemos de tu proceso', 'Discuss your workflow')} ↗</a>
      </div>
    </section>
  )
}
