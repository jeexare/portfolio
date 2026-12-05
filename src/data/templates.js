import { projects, icon, bullets, paragraph, diss, shots, git, demo, themes } from './projects'

export const slugify = (n) => n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

// Every card on the homepage, with the slug it links to
export const cards = projects.map((p) => ({ ...p, featured: !!p.slug, slug: p.slug || slugify(p.name) }))

// Projects without a hand-designed page get a template page, each with its own theme
const plain = projects.filter((p) => !p.slug)
export const templates = Object.fromEntries(
  plain.map((p, i) => [slugify(p.name), { ...p, paragraph: paragraph[p.name], icon: icon[p.name], shots: shots[p.name], bullets: bullets[p.name], diss: diss[p.name], git: git[p.name], demo: demo[p.name] || [], theme: themes[i % themes.length] }])
)
export const templateOrder = Object.keys(templates)
