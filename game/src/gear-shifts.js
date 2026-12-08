import { GEAR_SHIFT_EVERY, TOTAL_GEAR_SHIFTS } from "./config.js";

export function gearShiftAt(minute) {
  const raw = Math.floor(minute / GEAR_SHIFT_EVERY);
  return Math.max(0, Math.min(TOTAL_GEAR_SHIFTS, raw));
}

export function gearBonus(shift) {
  const bonuses = [0, 0.06, 0.09, 0.12, 0.12, 0.15, 0.18];
  return bonuses[Math.max(0, Math.min(TOTAL_GEAR_SHIFTS, shift))];
}

export function gearLabel(shift) {
  if (shift <= 0) return "ROOF STILL";
  return `GEAR SHIFT #${shift}`;
}

export function laneText(shift) {
  const pct = Math.round(gearBonus(shift) * 100);
  if (pct === 0) return "LANE CLOSED";
  return `LANE OPEN +${pct}%`;
}

export function nextShiftMinute(minute) {
  const next = (gearShiftAt(minute) + 1) * GEAR_SHIFT_EVERY;
  return Math.min(90, next);
}

export function formatClock(minute, second = 0) {
  const mm = String(Math.floor(minute)).padStart(2, "0");
  const ss = String(Math.floor(second)).padStart(2, "0");
  return `${mm}:${ss}`;
}
