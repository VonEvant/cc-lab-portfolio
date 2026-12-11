// Mount the original sketch's canvas in the portfolio's HTML container.
const stage = document.querySelector(".stage");
const pause = document.querySelector("[data-pause]");
const originalSetup = window.setup;

window.setup = async function () {
  const finished = originalSetup();
  const canvas = document.querySelector("canvas.p5Canvas");
  if (canvas) {
    stage.appendChild(canvas);
    canvas.setAttribute("aria-label", stage.dataset.label);
    canvas.style.touchAction = "none";
  }
  await finished;
  stage.querySelector(".sketch-status").hidden = true;
  pause.disabled = false;
};

pause.addEventListener("click", () => {
  const paused = pause.getAttribute("aria-pressed") !== "true";
  if (paused) noLoop();
  else loop();
  pause.setAttribute("aria-pressed", String(paused));
  pause.textContent = paused ? "Resume" : "Pause";
});
