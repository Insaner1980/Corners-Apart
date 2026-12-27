import assert from 'node:assert/strict'
import {copyFileSync, mkdirSync, mkdtempSync, realpathSync, rmdirSync, unlinkSync} from 'node:fs'
import {join, resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {chromium} from 'playwright'
import {game} from './source.mjs'
import {rules, tutorial, destinations, match} from './game.mjs'
import {saves, brokenStorage, sharedSave} from './save.mjs'
import {build, release, layout, performanceTest, accessibility} from './browser.mjs'

const check = process.argv[2]
const suites = {
  bc:[build], tc:[rules,tutorial], gc:[rules,tutorial,destinations,match],
  save:[saves,brokenStorage,sharedSave], ui:[layout], rs:[release], perf:[performanceTest], a11y:[accessibility],
  full:[destinations,match,saves,brokenStorage,sharedSave,layout,release],
}
suites.coverage = [...suites.tc,...suites.full]
assert.ok(Object.hasOwn(suites,check))
const coverage = check === 'coverage' ? await import('./coverage.mjs') : null
mkdirSync('reports/web',{recursive:true})
assert.equal(realpathSync('reports/web'),resolve('reports/web'))
const dir = mkdtempSync(resolve('reports/web/corners-'))
const file = join(dir,game)
const url = pathToFileURL(file).href
try {
  copyFileSync(game,file)
  const browser = await chromium.launch({channel:process.env.BROWSER || 'chrome',args:['--mute-audio']})
  try {
    for (const test of suites[check]) {
      const context = await browser.newContext({offline:true,locale:'fi-FI',hasTouch:true,viewport:{width:390,height:844},
        reducedMotion:check === 'perf' ? 'no-preference' : 'reduce'})
      try {
        const page = await context.newPage()
        page.setDefaultTimeout(12000)
        const errors = []
        page.on('pageerror',err => errors.push(err.message))
        page.on('request',req => {
          if (req.url() !== url && !req.url().startsWith('data:')) errors.push('External resource: '+req.url())
        })
        if (coverage) await page.coverage.startJSCoverage({resetOnNavigation:false})
        await page.goto(url)
        await page.waitForSelector('#grid .cell')
        await test(page)
        if (coverage) await coverage.collect(page)
        assert.deepEqual(errors,[])
      } finally {
        await context.close()
      }
    }
    coverage?.report()
  } finally {
    await browser.close()
  }
} finally {
  assert.equal(realpathSync(dir),dir)
  unlinkSync(file)
  rmdirSync(dir)
}
