import { advanceClock, recordShot } from "./match-state.js";
import { gearBonus, gearLabel, laneText } from "./gear-shifts.js";

export function nextRandom(state) {
  state.seed = (state.seed * 1664525 + 1013904223) >>> 0;
  return state.seed / 4294967296;
}

export function actionOdds(state, action) {
  const bonus = gearBonus(state.gearShift);
  if (action === "shoot") return clamp(state.shootXg + bonus * 0.35, 0.05, 0.72);
  if (action === "cutback") return clamp(state.cutbackXg + bonus * 0.3, 0.04, 0.6);
  return 0;
}

export function resolveAction(state, action) {
  if (state.finished) return "FULL TIME";
  let message = "";
  if (action === "recycle") {
    state.stamina = Math.min(100, state.stamina + 6);
    state.possessionHome = Math.min(68, state.possessionHome + 2);
    message = "RECYCLED · STAMINA +6%";
  } else {
    const xg = action === "shoot" ? state.shootXg : state.cutbackXg;
    const scored = nextRandom(state) < actionOdds(state, action);
    recordShot(state, "home", xg, scored);
    state.stamina = Math.max(18, state.stamina - (action === "shoot" ? 7 : 5));
    message = scored ? "GOAL COBALT!" : "SAVED · GLOVES UP";
    if (scored) state.memory = `${Math.floor(state.minute)}' COBALT SCORE — CROWD ROARS`;
  }
  opponentChance(state);
  advanceClock(state, 7.5);
  refreshDecision(state);
  return message;
}

export function opponentChance(state) {
  const danger = state.threat / 100;
  if (nextRandom(state) < danger * 0.55) {
    const xg = 0.18 + nextRandom(state) * 0.3;
    const scored = nextRandom(state) < xg;
    recordShot(state, "away", Math.round(xg * 100) / 100, scored);
    if (scored) state.memory = `${Math.floor(state.minute)}' CORAL SCORE — MARK THE CUTBACK`;
  }
}

export function refreshDecision(state) {
  state.shootXg = round2(0.2 + gearBonus(state.gearShift) + state.stamina / 500);
  state.cutbackXg = round2(state.shootXg * 0.72);
  state.threat = Math.max(6, Math.min(38, Math.round(24 - state.stamina / 6 + state.gearShift * 2)));
  state.bannerKicker = gearLabel(state.gearShift);
  state.bannerMain = laneText(state.gearShift);
  state.dilemma = state.homeGoals === state.awayGoals
    ? `BREAK THE ${state.homeGoals}–${state.awayGoals} LOCK?`
    : state.homeGoals > state.awayGoals
      ? `PROTECT ${state.homeGoals}–${state.awayGoals} OR KILL IT?`
      : `CHASE THE EQUALIZER?`;
  state.scene = state.finished ? "final" : state.threat >= 24 ? "counter" : state.minute >= 75 ? "cover" : "midfield";
  state.leftNote = state.finished ? "GEAR SHIFTS 6/6 USED" : "EVERY 15:00 THE ROOF TURNS";
  state.rightNote = state.finished ? "BALL IN THE NET" : "KEEPER SET · GLOVES UP";
  return state;
}

function clamp(value, low, high) {
  return Math.max(low, Math.min(high, value));
}

function round2(value) {
  return Math.round(value * 100) / 100;
}
