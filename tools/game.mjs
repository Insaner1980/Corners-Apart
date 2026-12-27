/* global PIECE_DEFS, BOARD_SIZE, START_CORNERS, currentDifficulty, moveLog, players, trip, stars,
   board, pieceAt, isValidPlacement, playMove, scoreMove, rotateCW, flipH, newMatch, getValidMoves,
   aiPlay, turn, ended, nextTurn, preview, step, firstCorner, starCell, replayFrame,
   seed:writable, routeLayout:writable, fast:writable, initialSeed, peak */
import assert from 'node:assert/strict'

export async function rules(page) {
  const opening = await page.evaluate(() => ({
    size:BOARD_SIZE, corners:START_CORNERS, pieces:PIECE_DEFS.length,
    area:PIECE_DEFS.reduce((n,p) => n+p.cells.length,0),
    score:preview.gain.total, stars:stars.size, moves:moveLog.length,
  }))
  assert.deepEqual(opening,{size:12,corners:[[11,11],[0,11],[0,0],[11,0]],pieces:12,area:44,score:8,stars:8,moves:0})
  const legal = await page.evaluate(() => {
    const single = PIECE_DEFS[0].cells
    const fits = (r,c) => isValidPlacement(single,r,c,0)
    const start = [fits(11,11),fits(0,0),fits(12,11)]
    playMove({pieceIdx:0,cells:single,row:11,col:11})
    return [...start,fits(11,11),fits(11,10),fits(10,10),fits(9,9)]
  })
  assert.deepEqual(legal,[true,false,false,false,false,true,false])
  await assert.rejects(page.evaluate(() => playMove({pieceIdx:0,cells:[[0,0]],row:10,col:10})),/Illegal move/)
  const scores = await page.evaluate(() => {
    const hook = PIECE_DEFS[7].cells
    if (String(rotateCW(rotateCW(rotateCW(rotateCW(hook))))) !== String(hook) ||
        String(flipH(flipH(hook))) !== String(hook)) throw Error('Shape transforms')
    // Two diagonal contacts to the same piece, then to two distinct pieces.
    const move = {pieceIdx:5,cells:PIECE_DEFS[5].cells,row:4,col:4}
    board[3][3] = board[6][6] = 0
    pieceAt[39] = pieceAt[78] = 1
    const same = scoreMove(move,0)
    pieceAt[78] = 2
    const totals = [0,1,2,3].map(chain => {
      players[0].chain = chain
      return scoreMove(move,0).total
    })
    players[0].usedPieces.fill(true)
    players[0].usedPieces[5] = false
    return [same.total,...totals,scoreMove(move,0).finish,scoreMove({...move,row:0,col:0},0).chain]
  })
  assert.deepEqual(scores,[7,11,15,19,19,10,0])
  console.log('Opening, contact rules, used pieces, rotation, flip, star, combo chain and set bonus OK')
}

export async function tutorial(page) {
  const tap = id => page.tap('#'+id)
  const cell = n => page.tap('[data-cell="'+n+'"]')
  await tap('menuButton')
  await tap('skip')
  await tap('action')
  assert.equal(await page.locator('#grid .cell').count(),64)
  await page.tap('[data-id="5"]')
  await cell(0)
  assert.ok(await page.isHidden('#action'))
  await cell(63)
  await tap('action')
  await page.tap('[data-id="0"]')
  for (const n of [63,53]) {
    await cell(n)
    assert.ok(await page.isHidden('#action'))
  }
  const corner = await page.evaluate(() => firstCorner)
  await cell(corner)
  await tap('action')
  await page.tap('[data-id="2"]')
  await cell(corner-17)
  assert.ok(await page.isHidden('#action'))
  await tap('rotate')
  await cell(corner-17)
  await tap('action')
  await tap('hint')
  await cell(await page.evaluate(() => starCell))
  await tap('action')
  assert.deepEqual(await page.evaluate(() => [step,players[0].stars,trip.games,trip.stars,localStorage.length]),[5,3,0,0,0])
  await tap('action')
  assert.equal(await page.locator('#grid .cell').count(),144)
  console.log('8x8 tutorial completed with four placements, no progress written')
}

export async function destinations(page) {
  for (const world of [0,1,2]) {
    const results = await page.evaluate(index => {
      trip.world = index
      return [0,1,2,3].map(layout => {
        routeLayout = layout
        newMatch(false)
        seed = 12345
        if (routeLayout !== layout || currentDifficulty !== index+1 || stars.size !== 8) throw Error('Terrain or difficulty')
        while (!ended) {
          if (moveLog.length >= 48) throw Error('Match did not end')
          const move = turn === 0 ? getValidMoves(0)[0] : aiPlay(turn)
          playMove(move)
          nextTurn()
        }
        return players.every(p => p.passed && p.piecesPlaced > 0 &&
          p.piecesPlaced === p.usedPieces.filter(Boolean).length)
      })
    },world)
    assert.deepEqual(results,[true,true,true,true])
    console.log('Difficulty',world+1,'all four layouts completed against Scout, Striker and Guardian')
  }
}

export async function match(page) {
  const initial = await page.evaluate(() => [initialSeed,[...stars]])
  await page.tap('#action')
  await page.tap('#menuButton')
  await page.waitForTimeout(800)
  assert.deepEqual(await page.evaluate(() => [turn,moveLog.length,players[0].score,fast]),[1,1,8,false])
  await page.evaluate(() => { fast = true })
  await page.tap('#menuDone')
  for (let i=1; i<=12; i++) {
    await page.waitForFunction(() => ended || turn === 0)
    if (await page.evaluate(() => ended)) break
    await page.tap('#hint')
    await page.tap('#action')
  }
  await page.waitForSelector('#results[open]')
  const snapshot = () => page.evaluate(() => [board,moveLog,trip,{...localStorage}])
  const final = await snapshot()
  assert.equal(final[2].games,1)
  await page.tap('#showStats')
  await page.tap('#replay')
  await page.waitForFunction(() => replayFrame?.placed)
  assert.ok(await page.evaluate(() => peak.squares.every(n => replayFrame.cells[n] === 0)))
  await page.keyboard.press('Escape')
  await page.tap('#statsBack')
  assert.deepEqual(await snapshot(),final)
  await page.tap('#rematch')
  assert.deepEqual(await page.evaluate(() => [seed,[...stars]]),initial)
  assert.deepEqual(await page.evaluate(() => [moveLog.length,trip.games]),[0,1])
  console.log('Robot pause/resume, hints, results, replay and rematch OK. Moves:',final[1].length)
}
