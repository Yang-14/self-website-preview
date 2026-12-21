import { execFileSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'

const rev = (name: string) => execFileSync('git', ['rev-parse', name], { encoding: 'utf8' }).trim()
writeFileSync('dist/version.json', JSON.stringify({
  commitSha: rev('HEAD'), blobSha: rev('HEAD:data/bookmarks.json'),
}))
