import assert from 'node:assert/strict'
import {readFileSync, writeFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'

export const game = 'Corners Apart.html'
export const html = readFileSync(new URL('../Corners%20Apart.html', import.meta.url), 'utf8')
export const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/gi)].map(match => match[1])
assert.equal(scripts.length, 2, 'Expected both inline game scripts')
assert.equal(html.match(/<script\b/gi)?.length, scripts.length, 'Unexpected additional script')

// Keep the line layout of each block, but leave binary payloads out of code analysis.
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const source = scripts.join('').replace(/^(const (?:effects|music)Data=")[A-Za-z0-9+/=]+(";)/gm, '$1$2')
  writeFileSync(process.argv[2], source, {flag:'wx'})
  console.log('Extracted both inline scripts from', game, 'to', process.argv[2])
}
