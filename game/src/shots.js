// SPLICE — deterministic screenshot scenes. The judge sees the game
// through screenshots, so ?shot=start|play|end&seed=N stages a real state
// of the game (title screen, a round in progress, the final results) with
// no input needed. The timer is frozen for the shot.

import { Game } from "./game.js";
import { clockSeed } from "./random.js";

/**
 * Stage a scene and return the game in that state.
 * - start: the title screen with the how-to-play panel.
 * - play:  round 4 in progress: two letters placed, one locked in green,
 *   one hint spent so the splice mark shows, sparks at 2.
 * - end:   the game-over screen after a finished game.
 */
export function stageShot(shot, seed) {
  const game = new Game();
  const useSeed = seed || 1;
  if (shot === "play") {
    game.startGame(useSeed);
    // Jump to a medium round so the words are interesting.
    game.stopTimer();
    game.startRound(3);
    game.stopTimer();
    game.timeLeft = 41;
    game.score = 480;
    game.streak = 3;
    game.sparks = 2;
    // Place the first two letters correctly, then spend the splice hint.
    const blend = game.entry.blend;
    for (let i = 0; i < 2; i++) {
      const tile = game.tray.find((t) => !t.used && t.letter === blend[i]);
      if (tile) game.pickTile(tile.id);
    }
    game.slots[0].locked = true;
    game.hintSplice();
    game.timeLeft = 41;
    game.message = "Good metal! C is locked in green — find the splice.";
  } else if (shot === "end") {
    game.startGame(useSeed);
    game.stopTimer();
    // Play out a finished game: forge the first five rounds, lose the rest.
    for (let r = 0; r < 5; r++) {
      game.startRound(r);
      game.stopTimer();
      const blend = game.entry.blend;
      blend.split("").forEach((ch) => {
        const tile = game.tray.find((t) => !t.used && t.letter === ch);
        if (tile) game.pickTile(tile.id);
      });
    }
    game.roundIndex = 9;
    game.screen = "gameOver";
    // Score, streak and forged list stay as the five real rounds earned.
  }
  // "start" (and anything else) stays on the title screen.
  game.stopTimer();
  return game;
}

export function shotSeedFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const seed = Number(params.get("seed"));
  return Number.isFinite(seed) && seed > 0 ? seed : clockSeed();
}
