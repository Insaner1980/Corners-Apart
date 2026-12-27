/* global turn, moveLog, musicBuffer, effectsBuffer, players, preview */
import assert from 'node:assert/strict'
import {html} from './source.mjs'

export async function build(page) {
  assert.equal(await page.title(),'Corners Apart')
  assert.equal(await page.locator('html').getAttribute('lang'),'en')
  assert.equal(await page.locator('#scores .player').count(),4)
  assert.equal(await page.locator('#grid .star').count(),8)
  assert.equal(await page.locator('#tray .slot').count(),12)
  const pictures = html.match(/data:image\/webp;base64,[\w+/=]+/g)
  assert.equal(pictures.length,3)
  const dimensions = await page.evaluate(async images => {
    const sizes = []
    for (const data of images) {
      const image = new Image()
      image.src = data
      await image.decode()
      sizes.push([image.naturalWidth,image.naturalHeight])
    }
    return sizes
  },pictures)
  assert.deepEqual(dimensions,[[2172,724],[1024,1536],[2172,724]])
  await page.tap('#sound')
  await page.waitForFunction(() => musicBuffer?.duration > 90)
  assert.ok(await page.evaluate(async () => (await effectsBuffer)?.duration > 0))
  await page.tap('#soundDone')
  console.log('Offline HTML, English UI, portraits, backgrounds, logo and both audio streams decoded')
}

export async function release(page) {
  await build(page)
  await page.keyboard.press('ArrowRight')
  assert.equal(await page.evaluate(() => document.activeElement.id),'action')
  await page.keyboard.press('Enter')
  await page.waitForFunction(() => turn === 0 && moveLog.length === 4)
  assert.deepEqual(await page.evaluate(() => moveLog.map(m => m.player)),[0,1,2,3])
  await page.tap('#hint')
  await page.tap('#action')
  assert.equal(await page.evaluate(() => players[0].piecesPlaced),2)
  await page.reload()
  assert.deepEqual(await page.evaluate(() => [moveLog.length,preview.gain.total]),[0,8])
  console.log('Standalone file: keyboard, first robot round, touch, second move and reload OK')
}

export async function layout(page) {
  const failures = []
  for (const [width,height] of [[320,568],[390,844],[844,390],[768,1024],[1024,768],[1440,900]]) {
    await page.setViewportSize({width,height})
    await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))))
    const bad = await page.evaluate(() => {
      const controls = '#grid,#scores .player,#tray button,#rotate,#flip,#hint,#action,#mapButton,#menuButton,#sound,#help'
      const elements = [...document.querySelectorAll(controls)]
      if (elements.length !== 25) throw Error('Expected the board, four players, twelve pieces and eight controls')
      return elements.flatMap(el => {
        const {x,y,right,bottom,width:w,height:h} = el.getBoundingClientRect()
        if (w && h && x>=-1 && y>=-1 && right<=innerWidth+1 && bottom<=innerHeight+1) return []
        return [{id:el.id || el.ariaLabel || el.className,x,y,right,bottom}]
      })
    })
    if (bad.length) failures.push({width,height,bad})
    await page.tap('#menuButton')
    await page.tap('#menuDone')
    await page.tap('#mapButton')
    await page.tap('#stay')
    console.log(width+'x'+height,'menu and map OK, out-of-bounds controls:',bad.length)
  }
  assert.deepEqual(failures,[])
}

export async function performanceTest(page) {
  const session = await page.context().newCDPSession(page)
  const heap = async () => ((await session.send('Runtime.getHeapUsage')).usedSize/1048576).toFixed(1)
  const before = await heap()
  const ready = await page.evaluate(() => performance.getEntriesByType('navigation')[0].loadEventEnd)
  const sample = page.evaluate(() => new Promise(done => {
    const frames = []
    function frame(t) {
      frames.push(t)
      if (turn === 0 && moveLog.length >= 4 || t-frames[0]>10000) done(frames)
      else requestAnimationFrame(frame)
    }
    requestAnimationFrame(frame)
  }))
  await page.tap('#action')
  const times = await sample
  assert.equal(await page.evaluate(() => moveLog.length),4)
  const gaps = times.slice(1).map((t,i) => t-times[i]).sort((a,b) => a-b)
  assert.ok(ready>0 && gaps.length)
  console.log('Load (ms)',Math.round(ready),'FPS',(1000*gaps.length/(times.at(-1)-times[0])).toFixed(1),
    'p95 frame (ms)',gaps[Math.floor(gaps.length*.95)].toFixed(1),'JS heap before/after (MiB)',before,await heap())
}

export async function accessibility(page) {
  await page.addScriptTag({path:process.argv[3]})
  let violations = 0
  for (const [button,dialog] of [['','game'],['menuButton','menuBox'],['sound','audioBox'],['mapButton','journey'],['help','rulesBox']]) {
    if (button) {
      await page.focus('#'+button)
      await page.keyboard.press('Enter')
      await page.waitForSelector('#'+dialog+'[open]')
      assert.equal(await page.evaluate(() => document.activeElement.closest('dialog')?.id),dialog)
    }
    const result = await page.evaluate(async () => {
      const {passes,incomplete,violations} = await window.axe.run(document,{
        runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']},
      })
      return {passed:passes.length,review:incomplete.map(r=>r.id),
        failed:violations.map(r=>({rule:r.id,nodes:r.nodes.map(n=>[n.target,n.failureSummary])}))}
    })
    console.log(dialog,JSON.stringify(result))
    assert.ok(result.passed)
    violations += result.failed.length
    if (button) {
      await page.keyboard.press('Escape')
      await page.waitForSelector('dialog[open]',{state:'hidden'})
      assert.equal(await page.evaluate(() => document.activeElement.id),button)
    }
  }
  assert.equal(violations,0,'axe violations across all screens')
}
