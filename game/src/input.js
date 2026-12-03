// SPLICE — keyboard and mouse input. One delegated click handler on the
// app root (buttons carry data-action), plus a keydown handler. Typing a
// letter picks the matching free tile; Backspace undoes; Enter advances.

import * as sfx from "./audio.js";

export function bindInput(game, root, actions) {
  root.addEventListener("click", (event) => {
    const target = event.target.closest("[data-action]");
    if (!target) return;
    const action = target.getAttribute("data-action");
    if (action === "tile") {
      game.pickTile(Number(target.getAttribute("data-id")));
    } else if (actions[action]) {
      actions[action]();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.repeat) return;
    const key = event.key;
    if (key === "m" || key === "M") {
      sfx.setMuted(!sfx.isMuted());
      if (actions.onMute) actions.onMute();
      return;
    }
    if (key === "r" || key === "R") {
      if (game.screen === "gameOver" || game.screen === "title") actions.start();
      return;
    }
    if (game.screen === "play") {
      if (/^[a-zA-Z]$/.test(key)) {
        const letter = key.toUpperCase();
        const tile = game.tray.find((t) => !t.used && t.letter === letter);
        if (tile) game.pickTile(tile.id);
      } else if (key === "Backspace") {
        game.backspace();
      }
    } else if (game.screen === "title" && key === "Enter") {
      actions.start();
    } else if (game.screen === "roundEnd" && key === "Enter") {
      actions.continue();
    } else if (game.screen === "gameOver" && key === "Enter") {
      actions.start();
    }
  });
}
