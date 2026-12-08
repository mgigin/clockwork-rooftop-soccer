import { GOAL_RECEIPT, SCENES, TOTAL_GEAR_SHIFTS } from "./config.js";
import { scoreText } from "./match-state.js";

const byId = (id) => document.getElementById(id);

export function renderHud(state) {
  document.getElementById("stage").dataset.scene = state.scene;
  byId("scene").src = SCENES[state.scene] || SCENES.cover;
  byId("score").textContent = scoreText(state);
  byId("clock").textContent = state.clock;
  byId("phase-label").textContent = `GEAR SHIFT ${state.gearShift}/${TOTAL_GEAR_SHIFTS}`;
  byId("stat-shots").textContent = `${state.shotsHome}–${state.shotsAway}`;
  byId("stat-xg").textContent = `${state.xgHome.toFixed(2)}–${state.xgAway.toFixed(2)}`;
  byId("stat-poss").textContent = `${state.possessionHome}–${100 - state.possessionHome}`;
  byId("stat-stamina").textContent = `${state.stamina}%`;
  byId("stamina-fill").style.width = `${state.stamina}%`;
  byId("left-note").textContent = state.leftNote;
  byId("memory-badge").textContent = state.memory;
  byId("threat-value").textContent = `${state.threat}%`;
  byId("right-note").textContent = state.rightNote;
  byId("banner-kicker").textContent = state.bannerKicker;
  byId("banner-main").textContent = state.bannerMain;
  byId("dilemma").textContent = state.dilemma;
  byId("odds-shoot").textContent = `xG ${state.shootXg.toFixed(2)} · ${Math.round(state.shootXg * 100)}%`;
  byId("odds-cutback").textContent = `xG ${state.cutbackXg.toFixed(2)} · ${Math.round(state.cutbackXg * 100)}%`;
  renderGearPips(state.gearShift);
  renderReceipt(state);
}

export function renderGearPips(active) {
  const wrap = byId("gear-pips");
  wrap.replaceChildren();
  for (let i = 1; i <= TOTAL_GEAR_SHIFTS; i += 1) {
    const pip = document.createElement("span");
    pip.className = i <= active ? "pip on" : "pip";
    pip.title = `Gear shift ${i}`;
    wrap.appendChild(pip);
  }
}

export function renderReceipt(state) {
  const receipt = byId("receipt");
  const show = state.finished && state.scene === "final";
  receipt.hidden = !show;
  byId("decision").style.visibility = show ? "hidden" : "visible";
  byId("banner").style.visibility = show ? "hidden" : "visible";
  if (!show) return;
  byId("receipt-title").textContent = state.homeGoals > state.awayGoals
    ? "90' GOAL — CROWD ROARS"
    : "FULL TIME ON THE ROOF";
  byId("receipt-score").textContent = `COBALT ${scoreText(state)} CORAL`;
  const lines = state.minute >= 90 && state.homeGoals === 3 && state.awayGoals === 2
    ? GOAL_RECEIPT
    : [
        `xG ${state.xgHome.toFixed(2)}–${state.xgAway.toFixed(2)}`,
        `SHOTS ${state.shotsHome}–${state.shotsAway} · POSSESSION ${state.possessionHome}–${100 - state.possessionHome}`,
        `GEAR SHIFTS ${state.gearShift}/6 · STAMINA ${state.stamina}%`,
      ];
  byId("receipt-lines").replaceChildren(...lines.map((line) => {
    const div = document.createElement("div");
    div.textContent = line;
    return div;
  }));
}

export function showToast(text) {
  const toast = byId("toast");
  toast.textContent = text;
  toast.hidden = false;
  window.setTimeout(() => { toast.hidden = true; }, 1100);
}
