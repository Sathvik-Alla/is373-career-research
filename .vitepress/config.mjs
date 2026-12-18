import { defineConfig } from 'vitepress'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const repository = 'https://github.com/Sathvik-Alla/is373-career-research'
const groups = [
  [
    "employers",
    "Employer postings",
    [
      "Employer postings"
    ]
  ],
  [
    "directions",
    "Career directions",
    [
      "Career directions"
    ]
  ],
  [
    "portfolio",
    "Portfolio plan",
    [
      "Portfolio decision",
      "Responsibilities and work evidence",
      "Layout options",
      "Public page outline"
    ]
  ],
  [
    "checks",
    "Checks and rubric",
    [
      "Portfolio actual checks",
      "Plan rubric review"
    ]
  ]
]
const folder = new URL('../.site-content/', import.meta.url)
const source = readFileSync(new URL('../research.md', import.meta.url), 'utf8')
const sections = new Map()
for (const match of source.matchAll(/^### (.+)\r?\n([\s\S]*?)(?=^### |$(?![\s\S]))/gm)) {
  sections.set(match[1], match[2].trim())
}

const slug = heading => heading.toLowerCase().replace(/[^a-z0-9 ]/g, '').replaceAll(' ', '-')
const destinations = new Map()
for (const [page, , headings] of groups) {
  for (const heading of headings) destinations.set(slug(heading), page)
}


function renderLinks(markdown, page) {
  return markdown
    .replace(/\]\(#([\w-]+)\)/g, (_, anchor) => {
      const target = destinations.get(anchor)
      if (!target) throw new Error(`Unknown research heading: ${anchor}`)
      return `](${target === page ? '' : target + '.md'}#${anchor})`
    })
    .replaceAll('](check_baseline.py)', `](${repository}/blob/main/check_baseline.py)`)
}

mkdirSync(folder, { recursive: true })
const write = (name, content) => writeFileSync(new URL(`${name}.md`, folder), content)
write('index', readFileSync(new URL('../site-home.md', import.meta.url), 'utf8'))
write('contact', readFileSync(new URL('../contact-page.md', import.meta.url), 'utf8'))
for (const page of ['planner', 'final-products', 'portfolio-article', 'rag-article', 'linux-help-assistant', 'demo-guide']) {
  write(page, readFileSync(new URL(`../${page}-page.md`, import.meta.url), 'utf8'))
}
const overview = source.split(/\r?\n### /, 1)[0].replace(/^# .+/, '# Overview')
write('overview', renderLinks(overview, 'overview') + '\n\n[Combined Individual Plan](https://github.com/Sathvik-Alla/is373-career-research/blob/main/PROJECT_RECORD.md)\n')
for (const [page, title, headings] of groups) {
  const body = headings.map(heading => {
    if (!sections.has(heading)) throw new Error(`Missing research section: ${heading}`)
    return `## ${heading}\n\n${sections.get(heading).replace(/^#### /gm, '### ')}`
  }).join('\n\n')
  write(page, `# ${title}\n\n${renderLinks(body, page)}\n`)
}

const pages = [{ text: 'Portfolio', link: '/' }, { text: 'Overview', link: '/overview' },
  ...groups.map(([page, title]) => ({ text: title, link: '/' + page }))]

const homepageNav = [
  { text: 'Final Products', link: '/final-products' },
  { text: 'About', link: '/#about' },
  { text: 'Projects', link: '/#projects' },
  { text: 'Group Work', link: '/#linux-help-assistant' },
  { text: 'Research', link: '/#how-employer-research-shaped-this-portfolio' },
  { text: 'Contact', link: '/#contact' },
]

export default defineConfig({
  appearance: false,
  head: [['link', { rel: 'icon', href: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"%3E%3Ccircle cx="20" cy="20" r="20" fill="%23153d32"/%3E%3Ctext x="6" y="27" font-size="20" fill="white"%3ESA%3C/text%3E%3C/svg%3E' }]],
  title: 'Sathvik Alla | Portfolio',
  description: "Sathvik Alla · Entry-level IT and web development portfolio for hiring managers and technical recruiters, with project code, tests and observations.",
  base: '/is373-career-research/',
  srcDir: fileURLToPath(folder),
  vite: { publicDir: fileURLToPath(new URL('../public/', import.meta.url)) },
  outDir: '.vitepress/dist',
  themeConfig: {
    nav: homepageNav,
    sidebar: [{ text: 'Career Research', items: pages }],
    outline: [2, 3],
    search: { provider: 'local' },
    socialLinks: [{ icon: 'github', link: repository }],
    footer: { copyright: 'Sathvik Alla · NJIT IS373 · Fall 2026' },
  },
})
