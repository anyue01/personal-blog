// Parse frontmatter + content from markdown files
const blogModules = import.meta.glob('/content/blog/*.md', { query: '?raw', import: 'default', eager: true })

function parseFrontmatter(raw) {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!match) return { meta: {}, content: raw }

  const frontmatterStr = match[1]
  const content = match[2]

  const meta = {}
  frontmatterStr.split('\n').forEach(line => {
    const [key, ...rest] = line.split(':')
    if (key && rest.length) {
      let value = rest.join(':').trim()
      // Parse array [tag1, tag2]
      if (value.startsWith('[') && value.endsWith(']')) {
        value = value.slice(1, -1).split(',').map(s => s.trim().replace(/['"]/g, ''))
      }
      // Parse quoted strings
      if (typeof value === 'string' && (value.startsWith("'") || value.startsWith('"'))) {
        value = value.slice(1, -1)
      }
      meta[key.trim()] = value
    }
  })

  return { meta, content }
}

function getSlug(path) {
  return path.split('/').pop().replace('.md', '')
}

export function getAllPosts() {
  return Object.entries(blogModules)
    .map(([path, raw]) => {
      const slug = getSlug(path)
      const { meta, content } = parseFrontmatter(raw)
      return {
        slug,
        title: meta.title || slug,
        date: meta.date || '',
        excerpt: meta.excerpt || content.replace(/[#*`\n]/g, '').slice(0, 120) + '...',
        tags: Array.isArray(meta.tags) ? meta.tags : (meta.tags ? [meta.tags] : []),
        readingTime: meta['reading-time'] || '',
      }
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date))
}

export function getPostMeta(slug) {
  const all = getAllPosts()
  return all.find(p => p.slug === slug) || null
}

export function getPostContent(slug) {
  const path = Object.keys(blogModules).find(p => getSlug(p) === slug)
  if (!path) return ''
  const { content } = parseFrontmatter(blogModules[path])
  return content
}
