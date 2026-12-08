import { resolveAction } from "./actions.js";
import { renderHud, showToast } from "./hud.js";
import { bindInput, snapshotFromHash } from "./input.js";
import { createMatch, snapshotMatch } from "./match-state.js";

let state = loadInitialState();

function loadInitialState() {
  const snapshot = snapshotFromHash();
  return snapshot ? snapshotMatch(snapshot) : createMatch();
}

function restartMatch() {
  state = createMatch();
  renderHud(state);
  showToast("KICKOFF · ROOF STILL");
}

function playAction(action) {
  if (state.finished) {
    showToast("FULL TIME · PRESS R");
    return;
  }
  const message = resolveAction(state, action);
  renderHud(state);
  showToast(message);
}

bindInput(playAction, restartMatch);
renderHud(state);
