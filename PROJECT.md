# Corners Apart

[Open the current game and source file, Corners Apart.html](./Corners%20Apart.html)

Corners Apart is a single-player strategy game about making room for your next move. You play turquoise against three robots. Each piece must meet your own color at a corner, so a gap you leave open now can become a valuable connection later. Cover stars to score points and unlock new destinations, even when you lose.

The game opens directly into a match. It has a 12 × 12 board, an optional 8 × 8 tutorial, three destinations, a shelf of 12 pieces per player and a best-move replay. All player-facing text is in English.

## Contents

- [Getting started](#getting-started)
- [Board and pieces](#board-and-pieces)
- [Controls](#controls)
- [Scoring](#scoring)
- [Destinations](#destinations)
- [Results and replay](#results-and-replay)
- [Robot opponents](#robot-opponents)
- [Source guide](#source-guide)
- [Artwork and sound](#artwork-and-sound)
- [Saved data](#saved-data)
- [Verification checklist](#verification-checklist)

## Getting started

Open `Corners Apart.html` in a modern browser with JavaScript enabled. The file contains the game, graphics, music and sound effects. It runs offline without a build step, package manager, account or server. Sound starts after the first pointer or keyboard interaction.

### Your first two moves

1. On a fresh profile, the game previews a five-square piece over the bottom-right corner and a star. Choose **Place piece** to take the suggested move for 8 points. You can also pick a different piece.
2. Wait for Scout, Striker and Guardian. The game suggests the square piece for your second move if it fits. Tap a dot to see how its corner meets your first piece.
3. Check the preview and choose **Place piece**. To explore other options, pick another piece or use **Hint** before confirming.

The opening suggestions appear until you finish your first match. A preview never spends a turn. A confirmed move cannot be undone.

### Practice with Bolt

Open **Menu** and choose **Tutorial**, or open **Help** and choose **Start tutorial**. If a match is underway, the game asks before discarding it.

| Exercise | What to do |
| --- | --- |
| Your corner | Choose one of three pieces and cover the bottom-right square. |
| Join corners | Place the single square diagonally next to your first piece. The examples show which contacts are allowed. |
| Turn it upright | Rotate the three-square line to fit the dashed outline. |
| Catch the star | Cover the star while touching your own corner. Use **Hint** to mark a position. |

Confirm each exercise with **Place piece**. **Skip** starts a match. At the end, choose **Practice again** or **Play the robots**. Practice does not affect your record, wins or collected stars.

## Board and pieces

Each player starts with an identical set of 12 pieces covering a total of 44 squares. The four players take turns in this order.

| Player | Color | Starting corner |
| --- | --- | --- |
| You | Turquoise | Bottom right |
| Scout | Orange | Top right |
| Striker | Violet | Top left |
| Guardian | Lime | Bottom left |

The first piece must cover the player's starting corner. Every later piece must touch at least one earlier piece of the same color diagonally. Two separate pieces of the same color can never share an edge. Different colors may touch along edges or at corners. All squares must be empty and inside the board.

| Squares per piece | Shelf order and shapes |
| --- | --- |
| 1 | `1` single square |
| 2 | `2` domino |
| 3 | `I3` straight line, `V3` small corner |
| 4 | `I4` straight line, `O4` square, `T4` tee, `L4` hook, `S4` zigzag |
| 5 | `L5` long hook, `P5` square with a tail, `V5` large corner |

Each piece can be played once. A check mark replaces a used piece. A piece with no legal placement is disabled during your turn. If no piece fits in any orientation, the game skips that player for the rest of the match. The match ends when no one can move. The highest score wins.

## Controls

| Action | Mouse or touch | Keyboard |
| --- | --- | --- |
| Choose a piece | Select it on the shelf. | Tab to the piece and press Enter or Space. |
| Rotate clockwise | Choose **Rotate**. | R |
| Mirror left to right | Choose **Flip** during a match. | F |
| Preview a placement | Tap a dot or drag a piece from the shelf onto the board during a match. | Right or Down for the next placement, Left or Up for the previous one. |
| Change a preview | Tap a covered square again to cycle through fits that include it. | Use the arrow keys to cycle through all fits in the current orientation. |
| Confirm | Choose **Place piece**. | The arrow keys focus the confirmation button. Press Enter to play. |
| Cancel | Drop outside the board to cancel a drag. | Escape cancels a drag, clears the selection or leaves a replay. |

A **ring** on an empty square offers a shortcut when nothing is selected. Tap it to preview the highest-scoring move through that corner. **Hint** compares all legal moves across the shelf and previews the highest immediate score. Neither action commits the move or costs points.

A **gold outline** on a shelf piece signals an available combo. Selecting the piece favors an orientation that can make the combo. Gold dots identify the corresponding placements. A high-scoring move can still close off useful space, so check which corners will remain open.

## Scoring

| Source | Points |
| --- | --- |
| Placed squares | 1 per square |
| Stars covered | 3 extra per star |
| Corner combo | 4 for each distinct earlier piece of your color connected beyond the first |
| Consecutive combos | Multiply the combo bonus by 2 on your second consecutive combo and by 3 from the third onward |
| Completing the set | 10 extra on the move that uses your twelfth piece |

A move that touches the same earlier piece at two corners still connects to only one piece. A move without a combo resets your streak. Robot turns do not break your streak.

A four-square piece covers one star and connects two earlier pieces. It earns 4 + 3 + 4 = **11 points**. If it is your second consecutive combo, it earns 4 + 3 + 8 = **15 points**. Only the combo bonus doubles.

## Destinations

Open the destination name above the board to see your map. Each destination sets both the scenery and the robot difficulty. Unlocks use the total number of stars you have collected across completed matches. Traveling never spends stars.

| Destination | Stars needed | Difficulty |
| --- | ---: | --- |
| Sunbeam Cove | 0 | Easy |
| Cherry Clouds | 3 | Medium |
| Aurora Harbor | 8 | Hard |

There are eight stars on a match board. Each one you cover adds three match points and one journey star. The map counter includes stars from the current match. The map separates these from stars already saved. A destination becomes available once you finish the match that reaches its threshold, even if you lose.

Switching destinations after a move asks for confirmation. **Continue match** keeps the current board. **Start a new match** discards unfinished progress. Once all three destinations are open, the results screen shows how many you have won in.

## Results and replay

The first results screen shows your finish, score, stars and journey progress. A tie for first counts as a win for the destination. Select **Results** for the four-player podium, pieces used, stars, combos, awards and a tip or personal best.

| Award | Requirement |
| --- | --- |
| New record | Beat a previously recorded personal best. |
| Perfect fit | Place all 12 pieces. |
| Star hunter | Cover at least five stars in one match. |
| Corner master | Make at least three combos in consecutive turns of your own. |
| From last to first | Fall behind all three robots, then take the lead and finish alone in first. |
| Precision play | Earn at least 15 points in a single move. |
| Last word | Take the lead on your last placement and finish alone in first. |
| Triple link | Connect at least three distinct earlier pieces of your color in one move. |

**Best move** replays your highest-scoring placement. The earliest move wins a tie. **Back to results** returns to the podium. Closing the results lets you inspect the final board. Use **Results** to reopen it.

**Rematch** restores the same star layout and initial robot random seed. Playing different moves can change the robots' replies. **New board** starts a fresh match in the current destination. When a destination unlocks, the main button offers to play there.

## Robot opponents

All three robots use the same legal moves, pieces and scoring rules as the human player. They evaluate placements locally in the browser.

- **Scout** spreads out to claim territory and create new corners.
- **Striker** favors central control and blocking. When choosing a target, Striker prioritizes opponents who can still move, then considers score, available corners and pieces placed.
- **Guardian** prefers compact placements, protects open corners and tends to stay closer to home.

`aiPlay()` samples legal moves, evaluates positions, filters weak choices and makes a weighted random selection among the leading candidates. Each robot keeps its personality as difficulty rises. The candidate limit controls how many placements it considers. Lower temperature concentrates the choice on higher-rated moves.

| Difficulty | Candidate limit | Temperature | Chance to skip the strategy filter | Weight on star and combo points |
| --- | ---: | ---: | ---: | ---: |
| Easy | 15 | 2.4 | 60% | 0.6 |
| Medium | 80 | 1.0 | 10% | 1.4 |
| Hard | 200 | 0.3 | 0% | 2.2 |

The strategy filter operates on legal moves only. On Easy, robots also favor familiar shapes and look near their previous placement first. The evaluation switches from opening to midgame once that robot has placed five pieces.

If you run out of moves before the robots, choose **Speed up** to watch the remaining turns faster. **Normal speed** restores the usual pace.

## Source guide

The entire playable game fits in one HTML file. The repository also contains documentation and automated checks.

| File | Purpose |
| --- | --- |
| `Corners Apart.html` | The playable game and its complete source, including artwork and audio. Edit this file directly and reload it in a browser to test changes. |
| `PROJECT.md` | This guide to the rules, controls, implementation and testing. |
| [package.json](./package.json) | Development dependencies for browser testing and the `npm run test:coverage` command. |
| [tools/corners-check.mjs](./tools/corners-check.mjs) | Runs the Playwright suites in [game.mjs](./tools/game.mjs), [save.mjs](./tools/save.mjs) and [browser.mjs](./tools/browser.mjs) against a temporary copy of the game. |
| [tools/web-check.config.psd1](./tools/web-check.config.psd1) | Maps the shared Web-check PowerShell commands to this game's test suites. |

To run the basic checks with Node.js and Chrome installed, run `npm ci` in the repository root, then `node tools/corners-check.mjs tc`. On a machine with the shared Web-check runner, `tc -Full` also covers complete matches, saved data, layouts and offline distribution. Run `a11y` through Web-check so the runner supplies its axe-core script as the final argument.

The separate [DeepSec workspace](./.deepsec/package.json) is for security reviews. On Windows, its patched Codex runner uses the MXC sandbox, so those reviews require a host with MXC support.

The game uses CSS, inline SVG, two plain JavaScript blocks and browser APIs. It requires no dependency installation or build step. It makes no external asset requests and uses no remote services or analytics. There is no account system or online multiplayer.

The first script contains board rules, robot strategy, match state and sound. The second connects the game to the interface and starts it with `prepare(6)`. Search the file by symbol to locate each system.

| Area | Main symbols | Responsibility |
| --- | --- | --- |
| Setup | `prepare`, `newMatch`, `makeTerrain` | Reset transient state, choose the board size and difficulty, initialize the layout and seed. |
| Shapes | `PIECE_DEFS`, `normalize`, `rotateCW`, `flipH`, `getAllOrientations` | Store cell offsets, transform them and cache unique orientations. |
| Legal moves | `isValidPlacement`, `getCornerPositions`, `getValidMoves`, `hasValidMove` | Check boundaries, occupancy and contact rules. Find placements and detect passes. |
| Turn execution | `scoreMove`, `playMove`, `nextTurn`, `scheduleBot` | Preview gains, validate and apply moves, advance play and schedule robots. |
| Robot decisions | `AI_PERSONALITIES`, `DIFFICULTY_PARAMS`, `evaluateMove`, `aiPlay` | Define preferences, difficulty and selection. |
| Player input | `choose`, `transform`, `aim`, `hint`, `command` | Select, orient, preview and confirm a move. |
| Display | `refresh`, `prepareRoutes`, `buildControls`, `render`, `draw` | Recalculate valid choices, build the shelf, update cues and draw the board. |
| Practice | `shapes`, `instructions`, `target` | Restrict moves and show the next exercise. |
| Progress | `worlds`, `trip`, `openJourney`, `travel`, `saveTrip` | Handle map selection, unlocks and persistence. |
| Results | `watchMove`, `finishRound`, `accolades`, `showResults`, `review` | Track lead changes, save the outcome, present awards and replay the best move. |

### State and turn sequence

- `step` is 0 for Bolt's introduction, 1–4 for the exercises, 5 for practice completion and 6 for a match. Only a match advances the journey.
- `board[row][column]` holds −1 for an empty square or player index 0–3. Coordinates are zero-based internally. The flat cell index is `row * BOARD_SIZE + column`.
- `pieceAt` maps each occupied cell to its entry in `moveLog`. Each entry records the player, covered squares, combo bonus and streak. The entry index makes it possible to count distinct connected pieces.
- `players` holds each player's used pieces, placement count, score, star points, streak, combos and pass status. `players[i].stars` stores **points**. `trip.stars` stores **stars**. At the end of a match the game divides the human player's star points by three before adding them to the journey.
- `refresh()` computes legal moves and their gains for the active human turn. `availablePieces` counts shapes that still fit in at least one orientation. The shelf can contain more unused shapes than this count.
- A confirmation triggers `playMove()` and invalidates the corner cache. `nextTurn()` skips players with no moves. `scheduleBot()` queues one robot at a time. Opening a menu or hiding the tab pauses pending robot turns.
- `finishRound()` saves the result once. `review()` rebuilds the position before the best move in a separate array, then shows the placement. Replay leaves the final board and saved totals intact.

### Layout generation

`makeTerrain()` creates two groups of four stars by rotating two coordinates through quarter turns about the board center. The outer starting coordinate depends on the layout. The inner coordinate depends on the destination.

| Group | Zero-based row and column |
| --- | --- |
| Outer layouts 0–3 | (2, 2), (2, 3), (3, 2), (1, 3) |
| Inner group in destination order | (4, 4), (4, 5), (4, 3) |

Before the first completed game the outer layout is 0. A new board then picks one of the other three layouts. A rematch preserves the layout and resets the robot random generator to `initialSeed`. Robot decisions use `randomTurn()`.

### Display and accessibility

The board uses HTML buttons arranged in a CSS grid. On an interactive turn, `draw()` compares cell markup with `previousCells` and updates changed cells. The shelf uses four columns and three rows or six columns and two rows depending on the viewport. Each shape scales to the available width and height. During rotation, `pulseShape()` also accounts for the diagonal so tall pieces stay between shelves.

Cell labels give a one-based row and column, followed where applicable by the occupant, star or availability. Piece buttons expose their selection and combo opportunities. The confirmation button includes the points breakdown in its accessible name. Instructions use a polite live region. Native dialogs handle help, sound, the map, the menu and results.

The game responds to `prefers-reduced-motion` by reducing animations and removing the wait before a replayed placement. Dragging starts after seven pixels of movement. Pointer cancellation, window blur or hiding the tab clears an active drag.

## Artwork and sound

The three WebP images and two MP3 streams are embedded as Base64 data in the HTML. The browser loads all artwork and sound directly from this file.

| Embedded artwork | Dimensions | Use |
| --- | ---: | --- |
| `.pilot` | 2172 × 724 | Four robot portraits in a horizontal strip with SVG facial expressions |
| `#view`, map scenes and results | 1024 × 1536 | Three vertically stacked destination backgrounds selected by `--scene-pos` |
| `img.logo` | 2172 × 724 | Corners Apart wordmark |

CSS draws the tiles, board frame and shelf. Inline SVG supplies stars, controls, corner decorations and robot expressions. `decorateBoard()` selects details for the active destination.

### Audio playback

`startAudio()` creates a Web Audio context on user interaction. Music and effects have separate gain controls. Hiding the tab suspends audio. The game remains playable if audio is unavailable.

| Section of `musicData` | Playback |
| --- | --- |
| 0–60 seconds | Match and practice loop |
| 60–90 seconds | Endgame loop when the player has at most three playable pieces left or has passed |
| From 90 seconds | Results music, played once |

The match and endgame share a 96 BPM pulse. `setMusic()` aligns the switch with the next beat. The `clips` table defines the start time and duration of each sound in `effectsData`. It includes selection, rotation, placement, robot turns, star and combo sounds, and the three robot reactions. Changing the embedded recordings requires keeping those timings aligned.

Open **Sound settings** for separate **Music** and **Sound effects** sliders from 0 to 100. **Mute all** keeps the slider values. Moving either slider unmutes playback. If both are at zero, **Unmute** restores the defaults.

## Saved data

The game uses browser `localStorage`. Progress belongs to the browser profile and storage location. Opening the file at another address or in another browser may start a separate save.

| Key | Initial value or format | When it changes |
| --- | --- | --- |
| `corners-apart-star-journey-v1` | `{"stars":0,"games":0,"wins":[0,0,0],"world":0}` | Match completion and destination changes |
| `corners-apart-star-journey-best12` | Positive integer stored as text, default score 0 | A new personal best across all destinations |
| `corners-apart-robot-club-audio` | `{"music":48,"effects":80,"muted":false}` | Volume and mute changes |

The `world` index and `wins` array follow map order, starting at zero. The game validates journey counts and checks that the saved destination is unlocked before restoring it. The game always uses English, regardless of browser language or previous preferences.

The current board, move history, random seed, practice step and replay are held in memory. Reloading starts a new match. If the browser blocks storage, play can continue in the open tab. The results screen warns when journey progress cannot be saved.

## Verification checklist

Use a separate browser profile for fresh starts and storage tests so existing progress stays intact.

1. Open the HTML directly with the network offline. Check the wordmark, four robots, eight stars, twelve pieces and the opening preview. Repeat with a browser configured for a language other than English.
2. Open **Tutorial**. Try an occupied square and an edge contact, complete all four exercises and verify that the practice star does not enter the journey.
3. Check taps, dragging, rotation, flipping, hints, arrow keys and cancellation. Rotate the longest pieces in portrait and landscape. Verify that only confirmation commits a move.
4. Check a star, a combo and a consecutive combo against the scoring table. Confirm that a non-combo resets the multiplier. Open a dialog during a robot turn and check that play resumes on close.
5. Finish matches across both unlock thresholds. Reload after traveling. Check saved stars, destination, wins, personal best and audio settings. Cancel a destination change during a match and verify the board is intact.
6. Review a win, loss and shared first place. Compare **Best move** with the final board. Check that replay never adds stars twice and **Rematch** restores the original star positions.
7. Test a narrow phone layout, a short landscape layout and a desktop window. Check reduced motion, tab visibility, sound controls and the transition from match to endgame and results.
