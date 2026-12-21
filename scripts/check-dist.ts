import { readFileSync, readdirSync } from 'node:fs'
import { parseCatalog } from '../shared/bookmarks.ts'
import { deepStrictEqual } from 'node:assert'

for (const entry of readdirSync('dist', { recursive: true, withFileTypes: true })) {
  if (entry.isDirectory()) continue
  const path = (entry.parentPath + '/' + entry.name).replaceAll('\\', '/')
  if (!entry.isFile() || !/^dist\/(index\.html|data\/bookmarks\.json|version\.json|assets\/[\w.-]+\.(js|css|svg))$/.test(path)) {
    throw Error('产物中含有未允许的文件')
  }
  if (/-----BEGIN .*PRIVATE KEY|gh[pousr]_[a-z0-9]{30,}|github_pat_|sb_secret_|plant_bioinfo_favorites|SUPABASE_SERVICE_ROLE_KEY|PRIVATE_NOTE_CANARY/i.test(readFileSync(path, 'utf8'))) {
    throw Error('产物中发现敏感特征')
  }
}
const load = (file: string) => JSON.parse(readFileSync(file, 'utf8'))
deepStrictEqual(load('dist/data/bookmarks.json'), parseCatalog(load('data/bookmarks.json')))
console.log('产物路径、敏感特征和公开收藏一致性检查通过')
