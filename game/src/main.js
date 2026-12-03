// SPLICE — bootstrap. Wires the game, the renderer and the input, then
// either stages a screenshot scene (?shot=...) or opens the title screen.

import { Game } from "./game.js";
import { render, patchTimer } from "./render.js";
import { bindInput } from "./input.js";
import { stageShot, shotSeedFromUrl } from "./shots.js";
import { clockSeed } from "./random.js";
import * as sfx from "./audio.js";

const root = document.getElementById("app");
const params = new URLSearchParams(window.location.search);
const shot = params.get("shot");

const game = shot ? stageShot(shot, shotSeedFromUrl()) : new Game();

// Best score, kept on this machine only; a missing store just means 0.
try {
  game.bestScore = Number(window.localStorage.getItem("splice-best")) || 0;
} catch {
  game.bestScore = 0;
}

let lastScreen = "";
let lastSecond = -1;

game.onUpdate = () => {
  const second = game.screen === "play" ? game.timeLeft : -1;
  if (game.screen !== lastScreen) {
    render(game, root);
    lastScreen = game.screen;
    lastSecond = second;
  } else if (second !== lastSecond) {
    // Same screen, clock ticked: patch the timer bar in place.
    patchTimer(game, root);
    lastSecond = second;
    const msg = root.querySelector(".message");
    if (msg) msg.textContent = game.message;
  } else {
    render(game, root);
    lastSecond = second;
  }
  if (game.screen === "gameOver" && game.score > (game.bestScore || 0)) {
    game.bestScore = game.score;
    try {
      window.localStorage.setItem("splice-best", String(game.score));
    } catch {
      // No storage available; the score still shows on this screen.
    }
  }
};

bindInput(game, root, {
  start: () => game.startGame(clockSeed()),
  continue: () => game.nextRound(),
  "hint-splice": () => game.hintSplice(),
  "hint-letter": () => game.hintLetter(),
  backspace: () => game.backspace(),
  onMute: () => {
    const note = root.querySelector(".message");
    if (note) note.textContent = sfx.isMuted() ? "Sound off." : "Sound on.";
  },
});

render(game, root);
