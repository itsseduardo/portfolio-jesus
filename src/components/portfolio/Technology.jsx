const logos = {
  react: new URL('../../../node_modules/devicon/icons/react/react-original.svg', import.meta.url).href,
  nextjs: new URL('../../../node_modules/devicon/icons/nextjs/nextjs-original.svg', import.meta.url).href,
  typescript: new URL('../../../node_modules/devicon/icons/typescript/typescript-original.svg', import.meta.url).href,
  javascript: new URL('../../../node_modules/devicon/icons/javascript/javascript-original.svg', import.meta.url).href,
  tailwindcss: new URL('../../../node_modules/devicon/icons/tailwindcss/tailwindcss-original.svg', import.meta.url).href,
  html5: new URL('../../../node_modules/devicon/icons/html5/html5-original.svg', import.meta.url).href,
  css3: new URL('../../../node_modules/devicon/icons/css3/css3-original.svg', import.meta.url).href,
  nodejs: new URL('../../../node_modules/devicon/icons/nodejs/nodejs-original.svg', import.meta.url).href,
  python: new URL('../../../node_modules/devicon/icons/python/python-original.svg', import.meta.url).href,
  django: new URL('../../../node_modules/devicon/icons/django/django-plain.svg', import.meta.url).href,
  express: new URL('../../../node_modules/devicon/icons/express/express-original.svg', import.meta.url).href,
  fastapi: new URL('../../../node_modules/devicon/icons/fastapi/fastapi-original.svg', import.meta.url).href,
  prisma: new URL('../../../node_modules/devicon/icons/prisma/prisma-original.svg', import.meta.url).href,
  postgresql: new URL('../../../node_modules/devicon/icons/postgresql/postgresql-original.svg', import.meta.url).href,
  mysql: new URL('../../../node_modules/devicon/icons/mysql/mysql-original.svg', import.meta.url).href,
  supabase: new URL('../../../node_modules/devicon/icons/supabase/supabase-original.svg', import.meta.url).href,
  firebase: new URL('../../../node_modules/devicon/icons/firebase/firebase-original.svg', import.meta.url).href,
  n8n: new URL('../../../node_modules/devicon/icons/n8n/n8n-original.svg', import.meta.url).href,
  git: new URL('../../../node_modules/devicon/icons/git/git-original.svg', import.meta.url).href,
  github: new URL('../../../node_modules/devicon/icons/github/github-original.svg', import.meta.url).href,
  docker: new URL('../../../node_modules/devicon/icons/docker/docker-original.svg', import.meta.url).href,
  linux: new URL('../../../node_modules/devicon/icons/linux/linux-original.svg', import.meta.url).href,
  vercel: new URL('../../../node_modules/devicon/icons/vercel/vercel-original.svg', import.meta.url).href,
  amazonwebservices: new URL('../../../node_modules/devicon/icons/amazonwebservices/amazonwebservices-original.svg', import.meta.url).href,
  vitejs: new URL('../../../node_modules/devicon/icons/vitejs/vitejs-original.svg', import.meta.url).href,
}

const names = { Vite: 'vitejs', AWS: 'amazonwebservices' }

export default function Technology({ tool }) {
  const name = names[tool] ?? tool.toLowerCase().replace(/[. ]/g, '')
  return (
    <li>
      {logos[name] && <img className={'logo ' + name} src={logos[name]} alt="" width="24" height="24" />}
      {tool}
    </li>
  )
}
