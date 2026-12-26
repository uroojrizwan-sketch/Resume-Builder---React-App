export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7)

/** Only http(s) links are allowed, so imported files cannot inject script URLs. */
export function safeUrl(value = '') {
  const v = value.trim()
  if (!v) return ''
  if (/^https?:\/\//i.test(v)) return v
  if (/^[a-z][a-z0-9+.-]*:/i.test(v)) return ''
  return `https://${v}`
}
export const prettyUrl = (v = '') => v.replace(/^https?:\/\//i, '').replace(/\/$/, '')

/** Shrinks a photo so it fits comfortably in localStorage. */
export function resizeImage(file, size = 320) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      const side = Math.min(img.width, img.height)
      const canvas = document.createElement('canvas')
      canvas.width = canvas.height = size
      canvas.getContext('2d').drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, size, size)
      URL.revokeObjectURL(url)
      resolve(canvas.toDataURL('image/jpeg', 0.85))
    }
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Could not read this image')) }
    img.src = url
  })
}

export function downloadJson(data, name) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }))
  const a = Object.assign(document.createElement('a'), { href: url, download: `${name}.json` })
  a.click()
  URL.revokeObjectURL(url)
}

export function scoreResume({ personal: p, sections }) {
  const s = sections
  const checks = [
    [p.name, 10, 'Add your full name'],
    [p.title, 5, 'Add a job title, like "Frontend Developer"'],
    [p.email, 10, 'Add an email address'],
    [p.phone, 5, 'Add a phone number'],
    [p.summary.length >= 80, 15, 'Write a summary of at least 80 characters'],
    [p.github || p.linkedin || p.website, 5, 'Add a GitHub, LinkedIn or website link'],
    [s.education.length, 15, 'Add your education'],
    [s.skills.length, 15, 'Add your skills'],
    [s.projects.length >= 2, 15, 'Show at least 2 projects'],
    [s.experience.length || s.certificates.length, 5, 'Add experience or a certificate'],
  ]
  return {
    score: checks.reduce((sum, [ok, pts]) => sum + (ok ? pts : 0), 0),
    tips: checks.filter(([ok]) => !ok).map(([, , tip]) => tip),
  }
}
