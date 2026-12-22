# Sudharsan Balaji — Portfolio

My personal portfolio site: experience, projects, skills and resume in one place.

**Live:** https://sudh-balaji.github.io/Sudh-Balaji/

## Tech stack

- [React 18](https://react.dev/) + [Vite 5](https://vitejs.dev/)
- [Tailwind CSS 3](https://tailwindcss.com/)
- [react-icons](https://react-icons.github.io/react-icons/)
- Hosted on GitHub Pages, deployed with GitHub Actions

## Getting started

Requires Node.js 18 or later.

```bash
npm install
npm run dev       # start the dev server at http://localhost:5173/Sudh-Balaji/
npm run build     # production build into dist/
npm run preview   # serve the production build locally
npm run lint      # run ESLint
```

## Project structure

```
src/
├── data.js              # all site content: profile, experience, projects, skills, education
├── App.jsx              # page layout
├── components/
│   ├── Header.jsx       # sticky nav with mobile menu
│   ├── Hero.jsx         # intro, photo and social links
│   ├── Experience.jsx   # work history timeline
│   ├── Projects.jsx     # project cards and "More on GitHub" links
│   ├── Skills.jsx       # skills, education and certifications
│   ├── Contact.jsx      # contact section
│   └── Section.jsx      # shared section wrapper
└── assets/
    ├── Me.jpg           # profile photo (4:5 portrait)
    └── Resume.pdf       # resume linked from the nav and hero
```

## Updating content

- **Text** (summary, jobs, projects, skills, education): edit `src/data.js`. The components read everything from there, so no layout changes are needed.
- **Resume:** replace `src/assets/Resume.pdf`, keeping the same file name.
- **Photo:** replace `src/assets/Me.jpg`. A 4:5 portrait (for example 800×1000) fits the frame without cropping.

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes `dist/` to the `gh-pages` branch. GitHub Pages serves the site from that branch.

The site is served under `/Sudh-Balaji/`, set by `base` in `vite.config.js`. If the repository is renamed, update `base` and the favicon path in `index.html` to match.
