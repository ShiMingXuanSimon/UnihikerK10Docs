import fs from 'node:fs/promises'
import fsSync from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const URLS_FILE = path.join(ROOT, 'urls.json')
const OUT = path.join(ROOT, 'docs', '.vitepress', 'sidebar.mts')
const EXTRA_DIR = path.join(ROOT, 'docs', 'wiki', 'k10', 'extra')
const MP_DIR = path.join(EXTRA_DIR, 'micropython')
const CPP_DIR = path.join(EXTRA_DIR, 'cpp')

function toLink(it) {
  const link = it.slug ? `/wiki/k10/${it.slug}` : '/wiki/k10/'
  return { text: it.title, link }
}

// 解析 frontmatter 里的 title 字段，兼容带引号/不带引号
function parseFrontmatterTitle(content) {
  const m = content.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  if (!m) return null
  const line = m[1].match(/^title\s*:\s*(.*)$/m)
  if (!line) return null
  let v = line[1].trim()
  if (!v) return null
  if (v.startsWith('"') && v.endsWith('"')) {
    try { v = JSON.parse(v) } catch { v = v.slice(1, -1) }
  } else if (v.startsWith("'") && v.endsWith("'")) {
    v = v.slice(1, -1).replace(/''/g, "'")
  }
  return v.trim() || null
}

async function readDirItems(dir, baseLink) {
  if (!fsSync.existsSync(dir)) return []
  const files = (await fs.readdir(dir))
    .filter(f => f.endsWith('.md') && f !== 'index.md')
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))

  const items = []
  for (const f of files) {
    const full = path.join(dir, f)
    const content = await fs.readFile(full, 'utf8')
    const title = parseFrontmatterTitle(content) || f.replace(/\.md$/, '')
    const slug = f.replace(/\.md$/, '')
    items.push({ text: title, link: `${baseLink}/${slug}` })
  }
  return items
}

// 空组在 VitePress 里不会渲染，所以自动建一个占位页
async function ensurePlaceholder(dir, title) {
  await fs.mkdir(dir, { recursive: true })
  const file = path.join(dir, 'index.md')
  if (!fsSync.existsSync(file)) {
    const content = `---\ntitle: ${JSON.stringify(title)}\n---\n\n# ${title}\n\n> 暂无文章，欢迎补充。\n`
    await fs.writeFile(file, content, 'utf8')
  }
}

async function main() {
  let sidebar = []

  if (fsSync.existsSync(URLS_FILE)) {
    const urls = JSON.parse(await fs.readFile(URLS_FILE, 'utf8'))
    for (const it of urls.items) {
      if (it.type === 'link' || !it.items) sidebar.push(toLink(it))
      else sidebar.push({ text: it.title, collapsed: false, items: it.items.map(toLink) })
    }
  } else {
    console.warn(`[警告] 找不到 ${URLS_FILE},生成空侧边栏`)
  }

  // 底部组 1：MicroPython API 汇总
  const mpItems = await readDirItems(MP_DIR, '/wiki/k10/extra/micropython')
  if (mpItems.length) {
    sidebar.push({
      text: 'MicroPython API汇总（非官方）',
      collapsed: false,
      items: mpItems
    })
  } else {
    await ensurePlaceholder(MP_DIR, 'MicroPython API汇总（非官方）')
    sidebar.push({
      text: 'MicroPython API汇总（非官方）',
      collapsed: false,
      items: [{ text: '暂无文章（待补充）', link: '/wiki/k10/extra/micropython/' }]
    })
  }

  // 底部组 2：上传模式 C++ API 汇总（暂时没有文章）
  const cppItems = await readDirItems(CPP_DIR, '/wiki/k10/extra/cpp')
  if (cppItems.length) {
    sidebar.push({
      text: '上传模式 c++ API汇总（非官方）',
      collapsed: false,
      items: cppItems
    })
  } else {
    await ensurePlaceholder(CPP_DIR, '上传模式 c++ API汇总（非官方）')
    sidebar.push({
      text: '上传模式 c++ API汇总（非官方）',
      collapsed: false,
      items: [{ text: '暂无文章（待补充）', link: '/wiki/k10/extra/cpp/' }]
    })
  }

  const content = `// 自动生成,勿手改\nexport const sidebarK10 = ${JSON.stringify(sidebar, null, 2)}\n`
  await fs.writeFile(OUT, content, 'utf8')
  console.log(`[完成] 侧边栏 ${sidebar.length} 项 → ${OUT}`)
}

main().catch(e => { console.error(e); process.exit(1) })