# Portfolio — Jesús E. Aguilar

Portfolio construido con React, Vite y Tailwind CSS. El contenido de proyectos está separado de la interfaz para que pueda crecer sin crear nuevas páginas ni componentes.

## Desarrollo

```bash
npm install
npm run dev
```

## Cómo añadir un proyecto

1. Añade una captura optimizada en `public/projects/` (WebP, AVIF o SVG; proporción recomendada 16:10).
2. Añade un objeto a `src/data/projects.js`. La galería y la ficha se generan automáticamente. Para traducir la ficha al inglés, añade los textos en `src/data/english.js` bajo la misma clave `slug`.

```js
{
  id: '09',
  slug: 'mi-proyecto',
  title: 'Mi proyecto',
  category: 'Categoría · Tipo',
  headline: 'Una frase breve que explique su valor.',
  description: 'Descripción verificable del producto.',
  challenge: 'El problema que debía resolverse.',
  contribution: 'Qué construiste o aportaste.',
  result: 'Resultado verificable, sin métricas inventadas.',
  stack: ['React', 'Node.js'],
  modules: ['Módulo uno', 'Módulo dos'],
  color: '#b9ff66',
  image: '/projects/mi-proyecto.webp',
  deployUrl: 'https://example.com',
  githubUrl: 'https://github.com/usuario/repo',
  featured: false,
}
```

El contrato TypeScript está en `src/types/portfolio.d.ts`; el archivo de datos usa ese tipo mediante JSDoc sin obligar a migrar la app JavaScript existente.

Las vistas previas se guardan en `public/projects/`. Koki Zeit usa su logotipo. Los paneles de Saldo y Rica Fruta V2 muestran datos de demostración.
