// SPLICE — renders every screen as DOM. The game is DOM, not canvas, so
// its words stay crisp and readable in screenshots. render(game) rebuilds
// the screen; the timer bar is patched in place so the countdown stays
// smooth. Clicks are handled by delegation on data-action attributes.

import { ROUNDS_PER_GAME, SPARKS_PER_ROUND } from "./game.js";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function sparksRow(sparks) {
  let out = "";
  for (let i = 0; i < SPARKS_PER_ROUND; i++) {
    out += `<span class="spark${i < sparks ? " lit" : ""}">\u25CF</span>`;
  }
  return out;
}

function hud(game) {
  return `
  <header class="hud">
    <div class="hud-item"><span class="hud-label">SCORE</span><span class="hud-value">${game.score}</span></div>
    <div class="hud-item"><span class="hud-label">ROUND</span><span class="hud-value">${game.roundIndex + 1} / ${ROUNDS_PER_GAME}</span></div>
    <div class="hud-item"><span class="hud-label">STREAK</span><span class="hud-value">x${game.streak}</span></div>
    <div class="hud-item"><span class="hud-label">SPARKS</span><span class="hud-value sparks">${sparksRow(game.sparks)}</span></div>
  </header>`;
}

function timerBar(game) {
  const pct = game.timeTotal ? Math.max(0, (100 * game.timeLeft) / game.timeTotal) : 0;
  const danger = game.timeLeft <= 10 ? " danger" : "";
  return `
  <div class="timer${danger}">
    <div class="timer-fill" style="width:${pct}%"></div>
    <span class="timer-text">${game.timeLeft}s left — the forge is cooling</span>
  </div>`;
}

function sourceCards(game) {
  const e = game.entry;
  return `
  <section class="sources">
    <div class="source-card">
      <div class="source-word">${esc(e.a)}</div>
      <div class="source-def">${esc(e.defA)}</div>
    </div>
    <div class="source-plus">+</div>
    <div class="source-card">
      <div class="source-word">${esc(e.b)}</div>
      <div class="source-def">${esc(e.defB)}</div>
    </div>
  </section>
  <p class="source-prompt">Melt them into ONE new word. What do you get?</p>`;
}

function slotsRow(game) {
  let html = `<div class="slots" aria-label="answer slots">`;
  game.slots.forEach((slot, i) => {
    if (game.spliceShown && i === game.spliceAt) html += `<div class="splice-mark" title="the splice">|</div>`;
    const cls = ["slot"];
    if (slot.letter) cls.push("filled");
    if (slot.locked) cls.push("locked");
    html += `<div class="${cls.join(" ")}">${slot.letter ? esc(slot.letter) : ""}</div>`;
  });
  html += `</div>`;
  return html;
}

function trayRow(game) {
  let html = `<div class="tray" aria-label="letter tray">`;
  for (const tile of game.tray) {
    html += `<button class="tile${tile.used ? " used" : ""}" data-action="tile" data-id="${tile.id}" ${tile.used ? "disabled" : ""}>${esc(tile.letter)}</button>`;
  }
  html += `</div>`;
  return html;
}

function playScreen(game) {
  return `
  <div class="screen play">
    ${hud(game)}
    ${timerBar(game)}
    ${sourceCards(game)}
    ${slotsRow(game)}
    ${trayRow(game)}
    <p class="message">${esc(game.message)}</p>
    <div class="actions">
      <button class="btn ghost" data-action="hint-splice">Hint: show the splice (-15)</button>
      <button class="btn ghost" data-action="hint-letter">Hint: light a letter (-20)</button>
      <button class="btn ghost" data-action="backspace">Undo letter</button>
    </div>
    <p class="controls">Click tiles or type letters &middot; Backspace undoes &middot; M mutes &middot; R restarts</p>
  </div>`;
}

function titleScreen(game) {
  const best = game.bestScore || 0;
  return `
  <div class="screen title">
    <div class="logo">
      <div class="logo-word">SPLICE</div>
      <div class="logo-tag">FORGE NEW WORDS</div>
    </div>
    <p class="tagline">Two ordinary words go into the forge.<br>One brand-new word comes out. Can you spell it?</p>
    <section class="howto">
      <h2>HOW TO PLAY</h2>
      <ol>
        <li><b>The twist:</b> every answer is a <b>portmanteau</b> — two words melted into one. <i>BREAKFAST + LUNCH = BRUNCH.</i></li>
        <li>Read the two source words, then spell the new word from the letter tiles below. The tray holds the answer's letters plus 3 decoys.</li>
        <li>Fill every slot: letters in the right place lock in green, the rest bounce back to the tray.</li>
        <li>You have <b>3 sparks</b> per round: a wrong tile or a wrong arrangement costs one. Beat the timer for a time bonus, and chain rounds to grow your streak multiplier.</li>
        <li>Hints cost points: show the splice point (-15) or light up one letter (-20). 10 rounds, then the forge closes.</li>
      </ol>
      <p class="controls">Click tiles or type letters &middot; Backspace undoes &middot; Enter starts &middot; M mutes</p>
    </section>
    <button class="btn big" data-action="start">START FORGING</button>
    ${best > 0 ? `<p class="best">Best score: ${best}</p>` : ""}
  </div>`;
}

function roundEndScreen(game) {
  const e = game.entry;
  const head = game.roundWon ? "FORGED!" : "THE FORGE WENT COLD";
  const sub = game.roundWon
    ? `${esc(e.a)} + ${esc(e.b)} = <b>${esc(e.blend)}</b>`
    : `The word was <b>${esc(e.blend)}</b> — ${esc(e.a)} + ${esc(e.b)}`;
  let points = "";
  if (game.roundWon && game.roundBreakdown) {
    const b = game.roundBreakdown;
    points = `
    <div class="breakdown">
      <div><span>Word</span><b>+${b.base}</b></div>
      <div><span>Time bonus</span><b>+${b.timeBonus}</b></div>
      <div><span>Streak bonus</span><b>+${b.streakBonus}</b></div>
      <div class="total"><span>Round total</span><b>+${b.total}</b></div>
    </div>`;
  }
  return `
  <div class="screen roundend">
    ${hud(game)}
    <h1 class="round-head ${game.roundWon ? "won" : "lost"}">${head}</h1>
    <p class="round-sub">${sub}</p>
    <p class="round-def">${esc(e.defA)} + ${esc(e.defB)}</p>
    ${points}
    <button class="btn big" data-action="continue">${game.roundIndex + 1 >= ROUNDS_PER_GAME ? "SEE RESULTS" : "NEXT ROUND"}</button>
    <p class="controls">or press Enter</p>
  </div>`;
}

function gameOverScreen(game) {
  const words = game.forgedList
    .map((w) => `<li><b>${esc(w.blend)}</b><span>${esc(w.a)} + ${esc(w.b)}</span></li>`)
    .join("");
  return `
  <div class="screen gameover">
    <h1 class="gameover-head">THE FORGE CLOSES</h1>
    <div class="final-score"><span>FINAL SCORE</span><b>${game.score}</b></div>
    <div class="stats">
      <div><span>Words forged</span><b>${game.forged} / ${ROUNDS_PER_GAME}</b></div>
      <div><span>Best streak</span><b>x${game.bestStreak}</b></div>
      <div><span>Letter accuracy</span><b>${game.accuracy()}%</b></div>
      <div><span>Hints used</span><b>${game.hintsUsed}</b></div>
    </div>
    ${words ? `<h2>YOUR WORDS</h2><ul class="forged-words">${words}</ul>` : `<p class="round-sub">No words forged this time — the forge will wait for you.</p>`}
    <button class="btn big" data-action="start">FORGE AGAIN</button>
    <p class="controls">or press R</p>
  </div>`;
}

export function render(game, root) {
  let html = "";
  if (game.screen === "title") html = titleScreen(game);
  else if (game.screen === "play") html = playScreen(game);
  else if (game.screen === "roundEnd") html = roundEndScreen(game);
  else if (game.screen === "gameOver") html = gameOverScreen(game);
  root.innerHTML = html;
}

/** Patch only the countdown, so the bar slides without rebuilding the DOM. */
export function patchTimer(game, root) {
  const bar = root.querySelector(".timer-fill");
  const text = root.querySelector(".timer-text");
  const timer = root.querySelector(".timer");
  if (!bar || !text || !timer) return;
  const pct = game.timeTotal ? Math.max(0, (100 * game.timeLeft) / game.timeTotal) : 0;
  bar.style.width = `${pct}%`;
  text.textContent = `${game.timeLeft}s left — the forge is cooling`;
  timer.classList.toggle("danger", game.timeLeft <= 10);
}
