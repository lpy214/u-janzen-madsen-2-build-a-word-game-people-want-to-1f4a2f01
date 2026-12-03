// SPLICE — the rules and the round state machine.
//
// One game is 10 rounds: rounds 1-3 forge short blends, 4-7 medium ones,
// 8-10 long ones. Each round shows two source words and a tray of letter
// tiles: the blend's own letters plus three decoys. The player spells the
// blend before the forge cools. Three sparks (mistakes) or an empty timer
// ends the round, and the answer is shown. A streak multiplies the score.

import { BLENDS, timeForTier, splicePoint } from "./words.js";
import { makeRng, shuffle, pickDistinct } from "./random.js";
import * as sfx from "./audio.js";

export const ROUNDS_PER_GAME = 10;
export const SPARKS_PER_ROUND = 3;
export const DECOYS_PER_ROUND = 3;
export const HINT_SPLICE_COST = 15;
export const HINT_LETTER_COST = 20;

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

/** Build the 10-round playlist: 3 short, 4 medium, 3 long, in that order. */
export function buildPlaylist(seed) {
  const rng = makeRng(seed);
  const byTier = (t) => BLENDS.filter((w) => w.tier === t);
  const list = [
    ...pickDistinct(byTier(1), 3, rng),
    ...pickDistinct(byTier(2), 4, rng),
    ...pickDistinct(byTier(3), 3, rng),
  ];
  return list;
}

/** Three decoy letters: in the alphabet, not in the blend, all different. */
function decoyLetters(blend, rng) {
  const inBlend = new Set(blend.split(""));
  const pool = ALPHABET.split("").filter((ch) => !inBlend.has(ch));
  return pickDistinct(pool, DECOYS_PER_ROUND, rng);
}

export class Game {
  constructor() {
    this.onUpdate = null; // called after every state change, for rendering
    this.reset();
  }

  reset() {
    this.screen = "title"; // title | play | roundEnd | gameOver
    this.playlist = [];
    this.roundIndex = 0;
    this.entry = null;
    this.slots = []; // { letter: string|null, locked: bool }
    this.tray = []; // { id, letter, used: bool }
    this.spliceShown = false;
    this.spliceAt = 0;
    this.sparks = SPARKS_PER_ROUND;
    this.timeLeft = 0;
    this.timeTotal = 0;
    this.score = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.forged = 0;
    this.correctPicks = 0;
    this.wrongPicks = 0;
    this.forgedList = [];
    this.roundPoints = 0;
    this.roundWon = false;
    this.roundReason = "";
    this.roundBreakdown = null;
    this.message = "";
    this.hintsUsed = 0;
    this.stopTimer();
  }

  // ---- timer -------------------------------------------------------------
  stopTimer() {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  startTimer() {
    this.stopTimer();
    this.timerId = setInterval(() => this.tick(), 1000);
  }

  tick() {
    if (this.screen !== "play") return;
    this.timeLeft -= 1;
    if (this.timeLeft <= 5 && this.timeLeft > 0) sfx.playTick();
    if (this.timeLeft <= 0) {
      this.timeLeft = 0;
      this.failRound("time");
    }
    this.emit();
  }

  // ---- game flow ---------------------------------------------------------
  startGame(seed) {
    this.reset();
    this.playlist = buildPlaylist(seed);
    this.screen = "play";
    this.startRound(0);
  }

  startRound(index) {
    this.roundIndex = index;
    this.entry = this.playlist[index];
    this.spliceAt = splicePoint(this.entry);
    this.spliceShown = false;
    this.sparks = SPARKS_PER_ROUND;
    this.timeTotal = timeForTier(this.entry.tier);
    this.timeLeft = this.timeTotal;
    this.roundPoints = 0;
    this.roundWon = false;
    this.roundReason = "";
    this.roundBreakdown = null;
    this.message = "Forge the new word from these two!";
    const rng = makeRng((Date.now() ^ (index * 7919)) >>> 0);
    this.slots = this.entry.blend.split("").map(() => ({ letter: null, locked: false }));
    const letters = this.entry.blend.split("").concat(decoyLetters(this.entry.blend, rng));
    this.tray = shuffle(letters, rng).map((letter, i) => ({ id: i, letter, used: false }));
    this.screen = "play";
    this.startTimer();
    this.emit();
  }

  nextRound() {
    this.stopTimer();
    if (this.roundIndex + 1 >= ROUNDS_PER_GAME) {
      this.screen = "gameOver";
      sfx.playFanfare();
    } else {
      this.startRound(this.roundIndex + 1);
    }
    this.emit();
  }

  // ---- playing -----------------------------------------------------------
  /** How many more of this letter the answer still needs. */
  stillNeeded(letter) {
    const inBlend = this.entry.blend.split("").filter((c) => c === letter).length;
    const placed = this.slots.filter((s) => s.letter === letter).length;
    return inBlend - placed;
  }

  pickTile(id) {
    if (this.screen !== "play") return;
    const tile = this.tray.find((t) => t.id === id);
    if (!tile || tile.used) return;
    if (this.stillNeeded(tile.letter) > 0) {
      const slot = this.slots.find((s) => !s.letter);
      if (!slot) return;
      slot.letter = tile.letter;
      tile.used = true;
      this.correctPicks += 1;
      sfx.playClick();
      this.message = "Good metal! Keep forging.";
      if (this.slots.every((s) => s.letter)) this.evaluate();
    } else {
      this.mistake(`"${tile.letter}" is not in this word.`);
    }
    this.emit();
  }

  backspace() {
    if (this.screen !== "play") return;
    for (let i = this.slots.length - 1; i >= 0; i--) {
      const slot = this.slots[i];
      if (slot.letter && !slot.locked) {
        const tile = this.tray.find((t) => t.used && t.letter === slot.letter);
        if (tile) tile.used = false;
        slot.letter = null;
        sfx.playClick();
        break;
      }
    }
    this.emit();
  }

  /** The slots are full: lock letters in the right place, return the rest. */
  evaluate() {
    const blend = this.entry.blend;
    let right = 0;
    this.slots.forEach((slot, i) => {
      if (slot.letter === blend[i]) {
        slot.locked = true;
        right += 1;
      } else {
        const tile = this.tray.find((t) => t.used && t.letter === slot.letter);
        if (tile) tile.used = false;
        slot.letter = null;
      }
    });
    if (right === blend.length) {
      this.winRound();
      return;
    }
    this.message = `${right} of ${blend.length} letters sit in the right place.`;
    this.mistake(null);
  }

  mistake(note) {
    this.wrongPicks += 1;
    this.sparks -= 1;
    sfx.playBad();
    if (note) this.message = note + (this.sparks > 0 ? " One spark lost." : "");
    if (this.sparks <= 0) this.failRound("sparks");
  }

  winRound() {
    this.stopTimer();
    const len = this.entry.blend.length;
    const base = 100 + 10 * len;
    const timeBonus = this.timeLeft * 5;
    const streakBonus = this.streak * 25;
    this.roundPoints = base + timeBonus + streakBonus;
    this.score += this.roundPoints;
    this.streak += 1;
    this.bestStreak = Math.max(this.bestStreak, this.streak);
    this.forged += 1;
    this.forgedList.push(this.entry);
    this.roundWon = true;
    this.roundReason = "forged";
    this.roundBreakdown = { base, timeBonus, streakBonus, total: this.roundPoints };
    this.message = `Forged! ${this.entry.blend} — ${this.entry.a} + ${this.entry.b}.`;
    this.screen = "roundEnd";
    sfx.playForge();
    this.emit();
  }

  failRound(reason) {
    this.stopTimer();
    this.streak = 0;
    this.roundWon = false;
    this.roundReason = reason;
    this.roundBreakdown = null;
    this.message =
      reason === "time"
        ? `The forge went cold! The word was ${this.entry.blend}.`
        : reason === "sparks"
          ? `Out of sparks! The word was ${this.entry.blend}.`
          : `The word was ${this.entry.blend}.`;
    // Reveal the answer in the slots so the player sees it.
    this.entry.blend.split("").forEach((ch, i) => {
      this.slots[i].letter = ch;
      this.slots[i].locked = true;
    });
    this.screen = "roundEnd";
    this.emit();
  }

  // ---- hints ---------------------------------------------------------------
  hintSplice() {
    if (this.screen !== "play" || this.spliceShown) return;
    this.score = Math.max(0, this.score - HINT_SPLICE_COST);
    this.spliceShown = true;
    this.hintsUsed += 1;
    sfx.playHint();
    this.message = `The splice sits after ${this.spliceAt} letters: ${this.entry.blend.slice(0, this.spliceAt)} + ${this.entry.blend.slice(this.spliceAt)}. (-${HINT_SPLICE_COST} pts)`;
    this.emit();
  }

  hintLetter() {
    if (this.screen !== "play") return;
    const empty = this.slots.findIndex((s) => !s.letter);
    if (empty === -1) return;
    const letter = this.entry.blend[empty];
    const tile = this.tray.find((t) => !t.used && t.letter === letter);
    if (!tile) return;
    this.score = Math.max(0, this.score - HINT_LETTER_COST);
    tile.used = true;
    this.slots[empty].letter = letter;
    this.slots[empty].locked = true;
    this.hintsUsed += 1;
    sfx.playHint();
    this.message = `The forge lights up a "${letter}". (-${HINT_LETTER_COST} pts)`;
    if (this.slots.every((s) => s.letter)) this.evaluate();
    this.emit();
  }

  // ---- results ---------------------------------------------------------------
  accuracy() {
    const total = this.correctPicks + this.wrongPicks;
    return total === 0 ? 100 : Math.round((100 * this.correctPicks) / total);
  }

  emit() {
    if (this.onUpdate) this.onUpdate();
  }
}
