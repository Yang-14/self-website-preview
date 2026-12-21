import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { extractLegacy } from './legacy.ts'

if (!process.argv[2]) throw Error('请传入旧页路径')
const html = readFileSync(process.argv[2])
const { data, report } = extractLegacy(html.toString('utf8'))
const sha256 = createHash('sha256').update(html).digest('hex')
mkdirSync('.local/preview', { recursive: true })
for (const [name, content] of Object.entries({ bookmarks: data, report: { sha256, ...report } })) {
  writeFileSync('.local/preview/' + name + '.json', JSON.stringify(content, null, 2) + '\n')
}
console.log('分类数量、总数、HTTP 原 ID', report.counts.map(c => c.count), report.total, report.http)
