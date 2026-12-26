import { uid } from '../utils/helpers'

export const SECTION_DEFS = {
  education: {
    title: 'Education', itemName: 'education',
    fields: [
      ['degree', 'Degree', 'BS Computer Science'],
      ['school', 'University or college', 'University name'],
      ['date', 'Years', '2025 - 2029'],
      ['grade', 'GPA or marks', '3.80 / 4.00'],
    ],
  },
  skills: {
    title: 'Skills', itemName: 'skill group',
    fields: [['group', 'Group', 'Frontend'], ['items', 'Skills (comma separated)', 'React, JavaScript, CSS', 'area']],
  },
  projects: {
    title: 'Projects', itemName: 'project',
    fields: [
      ['name', 'Project name', 'Recipe App'],
      ['tech', 'Tech used', 'React, Tailwind CSS'],
      ['link', 'Live or GitHub link', 'github.com/you/project'],
      ['details', 'What you built (one point per line)', 'Built search and filters for 100+ recipes', 'area'],
    ],
  },
  experience: {
    title: 'Experience', itemName: 'experience',
    fields: [
      ['role', 'Role', 'Frontend Intern'],
      ['company', 'Company', 'Company name'],
      ['date', 'Dates', 'Jun 2026 - Aug 2026'],
      ['details', 'What you did (one point per line)', 'Improved page load time', 'area'],
    ],
  },
  certificates: {
    title: 'Certificates', itemName: 'certificate',
    fields: [['name', 'Certificate', 'JavaScript Algorithms'], ['issuer', 'Issued by', 'freeCodeCamp'], ['date', 'Year', '2026']],
  },
}

export const SECTION_KEYS = Object.keys(SECTION_DEFS)
export const PERSONAL_KEYS = ['name', 'title', 'email', 'phone', 'location', 'github', 'linkedin', 'website', 'summary', 'photo']
export const TEMPLATES = [
  { id: 'classic', name: 'Classic', note: 'One column, safest for ATS software' },
  { id: 'modern', name: 'Modern', note: 'Two columns with a colour header' },
  { id: 'minimal', name: 'Minimal', note: 'Headings on the side, lots of space' },
]
export const COLORS = ['#3d3bd6', '#0f766e', '#9f1239', '#1d4ed8', '#7e22ce', '#1f2937']
export const FONTS = {
  sans: "'Plus Jakarta Sans Variable', Arial, sans-serif",
  serif: "'Source Serif 4 Variable', Georgia, serif",
  system: 'Arial, Helvetica, sans-serif',
}

const text = (v) => (typeof v === 'string' ? v : '')

/** Turns any object (imported or stored) into a complete, safe resume. */
export function normalizeResume(raw = {}) {
  const personal = Object.fromEntries(PERSONAL_KEYS.map((k) => [k, text(raw.personal?.[k])]))
  if (!personal.photo.startsWith('data:image/')) personal.photo = ''
  const sections = Object.fromEntries(
    SECTION_KEYS.map((key) => [
      key,
      (Array.isArray(raw.sections?.[key]) ? raw.sections[key] : []).map((item) => ({
        id: uid(),
        ...Object.fromEntries(SECTION_DEFS[key].fields.map(([f]) => [f, text(item?.[f])])),
      })),
    ]),
  )
  const order = (Array.isArray(raw.order) ? raw.order : []).filter((k) => SECTION_KEYS.includes(k))
  const theme = raw.theme ?? {}
  return {
    id: uid(),
    label: text(raw.label) || 'My resume',
    updatedAt: Date.now(),
    personal,
    sections,
    order: [...new Set([...order, ...SECTION_KEYS])],
    theme: {
      template: TEMPLATES.some((t) => t.id === theme.template) ? theme.template : 'classic',
      color: /^#[0-9a-f]{6}$/i.test(theme.color) ? theme.color : COLORS[0],
      font: Object.hasOwn(FONTS, theme.font) ? theme.font : 'sans',
      size: Number(theme.size) >= 9 && Number(theme.size) <= 12 ? Number(theme.size) : 10.5,
    },
  }
}

export const sampleResume = () =>
  normalizeResume({
    label: 'Sample resume',
    personal: {
      name: 'Sana Ahmed', title: 'Frontend Developer', email: 'sana@example.com', phone: '+92 300 0000000',
      location: 'Lahore, Pakistan', github: 'github.com/sana-example', linkedin: 'linkedin.com/in/sana-example',
      summary: 'Computer Science student who builds fast, responsive web apps with React. Looking for a frontend internship where I can ship real features and learn from a team.',
    },
    sections: {
      education: [{ degree: 'BS Computer Science', school: 'Example University', date: '2024 - 2028', grade: 'GPA 3.80 / 4.00' }],
      skills: [
        { group: 'Frontend', items: 'React, JavaScript, Redux Toolkit, Tailwind CSS' },
        { group: 'Tools', items: 'Git, GitHub, Vite, REST APIs' },
      ],
      projects: [
        { name: 'Recipe Finder', tech: 'React, REST API', link: 'github.com/sana-example/recipes', details: 'Built search, category filters and a saved recipes list\nMade every screen work on mobile and desktop' },
        { name: 'Study Planner', tech: 'React, Redux Toolkit', details: 'Created a weekly planner that saves tasks in the browser' },
      ],
      certificates: [{ name: 'Responsive Web Design', issuer: 'freeCodeCamp', date: '2025' }],
    },
  })
