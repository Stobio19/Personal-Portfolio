# Samuel Tobío — Portfolio

**English** · [Español](#español)

Personal portfolio of Samuel Tobío, Systems & Computer Engineer and software developer working with React, Django, Python and data automation.

**Live site:** https://personal-portfolio-samuel-leonardo-tobio-florezs-projects.vercel.app/

## Features

- Minimal, responsive design with light and dark themes (follows the system setting and remembers your choice)
- Sections for experience, projects, education, certifications and skills
- All content in one file, [`src/app/data/profile.ts`](src/app/data/profile.ts), so it can be updated without touching the components
- Privacy-conscious: no phone number or documents are published, and the email address is not in the static HTML
- Statically rendered for fast load times

## Tech stack

| Tool | Purpose |
| --- | --- |
| [Next.js 15](https://nextjs.org) (App Router) | React framework and static rendering |
| [React 19](https://react.dev) | UI |
| [TypeScript](https://www.typescriptlang.org) | Static typing |
| [Tailwind CSS 3](https://tailwindcss.com) | Styling |
| [Simple Icons](https://simpleicons.org) | Technology logos |
| [Vercel](https://vercel.com) | Hosting and deployment |

## Getting started

Requires [Node.js](https://nodejs.org) 18.18 or later.

```bash
git clone https://github.com/Stobio19/Personal-Portfolio.git
cd Personal-Portfolio
npm ci
npm run dev
```

Then open http://localhost:3000.

`npm ci` installs the exact versions in `package-lock.json`. To also block install scripts from dependencies, use `npm ci --ignore-scripts`.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Project structure

```
src/app/
├── Components/      UI sections (Nav, Experience, Projects, Education, Skills, Footer…)
│   └── icons/       Inline SVG icons
├── data/profile.ts  All portfolio content
├── icon.svg         Favicon
├── layout.tsx       Root layout, fonts, metadata and theme script
└── page.tsx         Home page
```

## Deployment

The site is deployed on Vercel. Every push to `main` triggers a new production deployment.

## Contact

- LinkedIn: [samuel-leonardo-tobio-florez](https://www.linkedin.com/in/samuel-leonardo-tobio-florez)
- Email: available on the [live site](https://personal-portfolio-samuel-leonardo-tobio-florezs-projects.vercel.app/#contact)

## License

[Apache License 2.0](LICENSE)

---

## Español

[English](#samuel-tobío--portfolio) · **Español**

Portafolio personal de Samuel Tobío, Ingeniero de Sistemas y Computación y desarrollador de software que trabaja con React, Django, Python y automatización de datos.

**Sitio en vivo:** https://personal-portfolio-samuel-leonardo-tobio-florezs-projects.vercel.app/

### Características

- Diseño minimalista y responsivo con tema claro y oscuro (sigue la configuración del sistema y recuerda tu elección)
- Secciones de experiencia, proyectos, educación, certificaciones y habilidades
- Todo el contenido está en un solo archivo, [`src/app/data/profile.ts`](src/app/data/profile.ts), para actualizarlo sin tocar los componentes
- Cuida la privacidad: no publica teléfono ni documentos, y el correo no aparece en el HTML estático
- Renderizado estático para cargar rápido

### Tecnologías

Next.js 15, React 19, TypeScript, Tailwind CSS 3, Simple Icons y Vercel.

### Cómo ejecutarlo

Requiere [Node.js](https://nodejs.org) 18.18 o superior.

```bash
git clone https://github.com/Stobio19/Personal-Portfolio.git
cd Personal-Portfolio
npm ci
npm run dev
```

Luego abre http://localhost:3000.

`npm ci` instala las versiones exactas de `package-lock.json`. Para bloquear además los scripts de instalación de las dependencias, usa `npm ci --ignore-scripts`.

### Despliegue

El sitio está desplegado en Vercel. Cada push a `main` publica automáticamente una nueva versión.

### Contacto

- LinkedIn: [samuel-leonardo-tobio-florez](https://www.linkedin.com/in/samuel-leonardo-tobio-florez)
- Correo: disponible en el [sitio en vivo](https://personal-portfolio-samuel-leonardo-tobio-florezs-projects.vercel.app/#contact)

### Licencia

[Apache License 2.0](LICENSE)
