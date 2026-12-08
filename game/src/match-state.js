import { SNAPSHOTS } from "./config.js";
import { gearShiftAt } from "./gear-shifts.js";

export function createMatch() {
  return {
    scene: "midfield",
    clock: "00:00",
    minute: 0,
    homeGoals: 0,
    awayGoals: 0,
    shotsHome: 0,
    shotsAway: 0,
    xgHome: 0,
    xgAway: 0,
    possessionHome: 50,
    stamina: 100,
    gearShift: 0,
    bannerKicker: "KICKOFF",
    bannerMain: "ROOF STILL",
    dilemma: "SET THE TEMPO",
    memory: "NO GOALS YET — FIRST GEAR AT 15:00",
    threat: 10,
    leftNote: "FIRST TURN AT 15:00",
    rightNote: "KEEPERS SET · GLOVES UP",
    shootXg: 0.24,
    cutbackXg: 0.19,
    finished: false,
    seed: 20261208,
  };
}

export function snapshotMatch(name) {
  const base = createMatch();
  const snap = SNAPSHOTS[name] || SNAPSHOTS.cover;
  return { ...base, ...snap, finished: name === "final" };
}

export function advanceClock(state, minutes) {
  state.minute = Math.min(90, state.minute + minutes);
  state.gearShift = gearShiftAt(state.minute);
  const whole = Math.floor(state.minute);
  state.clock = `${String(whole).padStart(2, "0")}:00`;
  if (state.minute >= 90) state.finished = true;
  return state;
}

export function recordShot(state, side, xg, scored) {
  if (side === "home") {
    state.shotsHome += 1;
    state.xgHome = round2(state.xgHome + xg);
    if (scored) state.homeGoals += 1;
  } else {
    state.shotsAway += 1;
    state.xgAway = round2(state.xgAway + xg);
    if (scored) state.awayGoals += 1;
  }
  return state;
}

export function round2(value) {
  return Math.round(value * 100) / 100;
}

export function scoreText(state) {
  return `${state.homeGoals}–${state.awayGoals}`;
}
