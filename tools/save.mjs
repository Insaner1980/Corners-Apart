/* global trip, record, volumes, players, moveLog, savedTrip, playMove, preview, watchMove,
   finishRound, showResults, ended:writable, saveAudio, saveTrip */
import assert from 'node:assert/strict'

const journey = 'corners-apart-star-journey-v1'
const best = 'corners-apart-star-journey-best12'
const audio = 'corners-apart-robot-club-audio'
const fresh = {stars:0,games:0,wins:[0,0,0],world:0}
const defaults = {music:48,effects:80,muted:false}
const read = page => page.evaluate(() => [trip,record,volumes,moveLog.length])

// Force a controlled final position. A real match is played separately.
async function finish(page, stars, tie, score) {
  await page.evaluate(async ({count,draw,points}) => {
    if (ended) throw Error('Expected a new match')
    const gain = playMove(preview)
    watchMove(0,gain,0)
    players[0].stars = count*3
    if (points) players[0].score = points
    players[1].score = players[0].score + (draw ? 0 : 1)
    ended = true
    await finishRound()
    showResults()
  },{count:stars,draw:tie,points:score})
}

export async function sharedSave(page) {
  await page.evaluate(key => { localStorage[key] = JSON.stringify({stars:3,games:1,wins:[0,0,0],world:0}) },journey)
  await page.reload()
  const other = await page.context().newPage()
  try {
    await other.goto(page.url())
    await page.tap('#hint')
    await finish(page,2,true,55)
    await other.tap('#mapButton')
    await other.tap('#places [data-world="1"]')
    await other.waitForFunction(key => JSON.parse(localStorage[key]).world === 1,journey)
    const stored = () => page.evaluate(([key,high]) => [JSON.parse(localStorage[key]),localStorage[high]],[journey,best])
    assert.deepEqual(await stored(),[{stars:5,games:2,wins:[1,0,0],world:1},'55'])
    await page.reload()
    await page.tap('#hint')
    await other.tap('#hint')
    await Promise.all([finish(page,1,true,65),finish(other,2,true,30)])
    assert.deepEqual(await stored(),[{stars:8,games:4,wins:[1,2,0],world:1},'65'])
    console.log('Two tabs: travel, concurrent finishes, stars, wins and best score OK')
  } finally {
    await other.close()
  }
}

export async function saves(page) {
  assert.deepEqual(await read(page),[fresh,0,defaults,0])
  await page.tap('#sound')
  await page.locator('#music').press('Home')
  await page.tap('#silence')
  await page.tap('#soundDone')
  const muted = {...defaults,music:0,muted:true}
  await finish(page,3,false)
  const first = {...fresh,stars:3,games:1}
  assert.deepEqual(await page.evaluate(() => ({...localStorage})),{
    [journey]:JSON.stringify(first),[best]:'8',[audio]:JSON.stringify(muted),
  })
  await page.tap('#winNext')
  await page.reload()
  assert.deepEqual(await read(page),[{...first,world:1},8,muted,0])
  await page.tap('#hint')
  await page.tap('#action')
  await page.tap('#mapButton')
  await page.tap('#places [data-world="0"]')
  await page.tap('#stay')
  assert.deepEqual(await page.evaluate(() => [trip.world,players[0].piecesPlaced]),[1,1])
  await page.reload()
  assert.deepEqual(await read(page),[{...first,world:1},8,muted,0])
  await page.tap('#hint')
  await finish(page,5,true)
  await page.tap('#winNext')
  await page.reload()
  const progress = {stars:8,games:2,wins:[0,1,0],world:2}
  const [saved,high,settings,moves] = await read(page)
  assert.deepEqual([saved,settings,moves],[progress,muted,0])
  assert.ok(high >= 8)
  const original = await page.evaluate(() => ({...localStorage}))
  await page.addInitScript(() => {
    Storage.prototype.getItem = () => { throw new DOMException('Denied','SecurityError') }
  })
  await page.reload()
  await page.evaluate(async () => { await saveTrip(); saveAudio() })
  await finish(page,1,false)
  assert.deepEqual(await page.evaluate(() => ({...localStorage})),original)
  assert.equal(await page.textContent('#destination'),'Progress lasts only in this tab.')
  console.log('Three save keys, unlocks at 3 and 8, loss, shared win, cancelled travel, reload and failed reads OK')
}

export async function brokenStorage(page) {
  await page.evaluate(([key,score,sound]) => {
    localStorage[key] = JSON.stringify({stars:1,games:1,wins:[0,0,0],world:2})
    localStorage[score] = '-2'
    localStorage[sound] = '{"music":120,"effects":-10,"muted":"yes"}'
  },[journey,best,audio])
  await page.reload()
  assert.deepEqual(await read(page),[fresh,0,{music:100,effects:0,muted:false},0])
  await page.evaluate(key => { localStorage[key] = '{' },journey)
  await page.reload()
  assert.deepEqual((await read(page))[0],fresh)
  const setItem = await page.evaluateHandle(() => Storage.prototype.setItem)
  await page.evaluate(() => {
    Storage.prototype.setItem = () => { throw new DOMException('Full','QuotaExceededError') }
  })
  await finish(page,1,false)
  assert.deepEqual(await page.evaluate(() => [trip.games,savedTrip]),[1,false])
  assert.equal(await page.textContent('#destination'),'Progress lasts only in this tab.')
  await page.evaluate(async original => {
    Storage.prototype.setItem = original
    await saveTrip()
  },setItem)
  assert.equal(await page.evaluate(key => JSON.parse(localStorage[key]).games,journey),1)
  console.log('Locked world, malformed JSON, invalid record, volume limits and quota failure OK')
}
