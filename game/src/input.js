export function bindInput(onAction, onRestart) {
  document.querySelectorAll("[data-action]").forEach((button) => {
    button.addEventListener("click", () => onAction(button.dataset.action));
  });
  window.addEventListener("keydown", (event) => {
    const key = event.key.toLowerCase();
    if (key === "1") onAction("shoot");
    if (key === "2") onAction("cutback");
    if (key === "3") onAction("recycle");
    if (key === "r") onRestart();
  });
}

export function snapshotFromHash() {
  const name = window.location.hash.replace("#", "").toLowerCase();
  const allowed = ["cover", "midfield", "counter", "final"];
  return allowed.includes(name) ? name : null;
}
