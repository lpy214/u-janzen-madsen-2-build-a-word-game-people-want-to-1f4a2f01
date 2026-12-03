# SPLICE — Forge New Words

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/lpy214/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/lpy214/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

SPLICE is an original word game about **portmanteaus** — two ordinary words
melted into one brand-new word. Each round shows two source words with short
definitions (BREAKFAST + LUNCH…) and a tray of letter tiles: the answer's
letters plus three decoys. Spell the new word (BRUNCH!) before the forge
cools. It runs entirely from static files in `game/`, with keyboard and
mouse controls, synthesized sound effects, and no network requests.

## The twist

Most word games ask you to guess a word you already know. SPLICE asks you
to *invent* one: the answer is a word made by welding two words together,
and the fun is the "aha" when the weld clicks — SMOG is SMOKE + FOG,
a SPORK is a SPOON + FORK. Fifty blends across three difficulty tiers,
from BRUNCH to MOCKUMENTARY.

## How to play

- Read the two source words and their definitions.
- Click letter tiles (or type letters) to spell the new word in the slots.
- Fill every slot: letters in the right place lock in green; the rest bounce
  back to the tray. A wrong tile costs one of your 3 sparks per round.
- Beat the timer for a time bonus; chain forged rounds to grow your streak
  multiplier. Hints cost points: show the splice point (-15) or light up
  one letter (-20).
- 10 rounds per game — short blends first, long blends last — then the
  forge closes and shows your score, best streak, accuracy and every word
  you forged.

## Controls

- Click tiles or type letters to place them; Backspace undoes a letter.
- Enter starts / continues; R restarts; M mutes the sound.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in desktop Chrome. Or open
`game/index.html` directly from any static server.

## Layout

- `game/` — the playable game: `index.html`, `style.css`, plus `src/`
  (`words.js` the blend lexicon, `game.js` the rules and rounds,
  `render.js` the screens, `input.js` keyboard and mouse, `audio.js`
  synthesized sounds, `random.js` the seeded RNG, `shots.js` the
  screenshot scenes, `main.js` the bootstrap)
- `screenshots/` — real renders of the game: title and how-to-play, a round
  in progress, the final results
- `main.ts` — the hand-in program: copies `game/` and `screenshots/` and
  writes `dossier.json` with the vendored make.fun library
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged

## Built with

Built for the [Build a Word Game People Want to Play](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
bounty on [make.fun](https://make.fun). Try make.fun yourself with my referral
link: https://make.fun/r/g0cnq9c3

---

<sub>Entered on [make.fun](https://make.fun/?ref=g0cnq9c3&utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
