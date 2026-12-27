import assert from 'node:assert/strict'
import {mkdirSync, writeFileSync} from 'node:fs'
import convert from 'v8-to-istanbul'
import {scripts} from './source.mjs'

const blocks = scripts.map(s => s.replaceAll('\r\n','\n'))
const lines = new Map()
const seen = new Set()

export async function collect(page) {
  for (const {source,functions} of await page.coverage.stopJSCoverage()) {
    const index = blocks.indexOf(source?.replaceAll('\r\n','\n'))
    if (index < 0) continue
    seen.add(index)
    const offset = index === 0 ? 0 : blocks[0].split('\n').length-1
    const converter = convert('game.js',0,{source})
    await converter.load()
    converter.applyCoverage(functions)
    const [file] = Object.values(converter.toIstanbul())
    for (const [id,count] of Object.entries(file.s)) {
      const row = offset + file.statementMap[id].start.line
      lines.set(row,(lines.get(row) ?? 0)+count)
    }
    converter.destroy()
  }
}

export function report() {
  assert.equal(seen.size,blocks.length,'Missing coverage for an inline script')
  assert.ok(lines.size)
  const data = [...lines].sort(([a],[b]) => a-b).map(([row,hits]) => 'DA:'+row+','+hits)
  mkdirSync('reports/web/coverage',{recursive:true})
  writeFileSync('reports/web/coverage/lcov.info',['SF:reports/web/sonar-game.js',...data,'end_of_record',''].join('\n'))
  console.log('V8 line coverage recorded for both game scripts:',lines.size,'lines')
}
