// Shared page controls. The sketch files use normal p5.js setup() and draw().
window.addEventListener("load", () => {
  const stage = document.querySelector(".stage");
  if (!stage) return;
  const pause = document.querySelector("[data-pause]");
  const status = document.querySelector(".sketch-status");
  const note = document.querySelector(".keyboard-note");
  let activePointer = null;
  let keyboardPosition;
  let isPaused = false;
  const keys = new Set(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"," ","Enter"]);

  function input(kind, x, y) {
    if (!isPaused && typeof sketchInput === "function") sketchInput(kind, x, y);
  }
  function prepare() {
    const canvas = stage.querySelector("canvas") || document.querySelector("canvas.p5Canvas");
    if (!canvas) return false;
    stage.appendChild(canvas);
    canvas.tabIndex = 0;
    canvas.setAttribute("aria-label", stage.dataset.label);
    canvas.setAttribute("aria-describedby", "how-to");
    status.hidden = true;
    keyboardPosition = {x: width/2, y: height/2};
    const hasInput = typeof sketchInput === "function";
    if (hasInput) {
      canvas.style.touchAction = "none";
      canvas.addEventListener("pointerdown", e => {
        if (!e.isPrimary) return;
        canvas.focus({preventScroll:true});
        activePointer=e.pointerId;
        canvas.setPointerCapture(e.pointerId);
        sendPointer(e,"down");
      });
      canvas.addEventListener("pointermove", e => { if (e.isPrimary) sendPointer(e,"move"); });
      for (const event of ["pointerup","pointercancel","lostpointercapture"]) {
        canvas.addEventListener(event,e=>{
          if (activePointer===e.pointerId) { sendPointer(e,"up"); activePointer=null; }
        });
      }
      canvas.addEventListener("keydown", e=>{
        if (!keys.has(e.key)) return;
        e.preventDefault();
        const pos=keyboardPosition;
        if (e.key===" " || e.key==="Enter") {
          if (!e.repeat) input("down",pos.x,pos.y);
        } else {
          if(e.key==="ArrowLeft") pos.x-=18;
          if(e.key==="ArrowRight") pos.x+=18;
          if(e.key==="ArrowUp") pos.y-=18;
          if(e.key==="ArrowDown") pos.y+=18;
          pos.x=constrain(pos.x,0,width); pos.y=constrain(pos.y,0,height);
          input("move",pos.x,pos.y);
        }
      });
      canvas.addEventListener("keyup", e=>{
        if(e.key===" " || e.key==="Enter") { e.preventDefault();input("up",keyboardPosition.x,keyboardPosition.y); }
      });
      canvas.addEventListener("blur",()=>input("up",keyboardPosition.x,keyboardPosition.y));
      if (note) note.hidden=false;
    }
    function sendPointer(e,kind) {
      const rect=canvas.getBoundingClientRect();
      keyboardPosition={x:(e.clientX-rect.left)*width/rect.width,y:(e.clientY-rect.top)*height/rect.height};
      input(kind,keyboardPosition.x,keyboardPosition.y);
    }
    pause.disabled=false;
    function setPaused(value) {
      if (value) input("up",keyboardPosition.x,keyboardPosition.y);
      isPaused=value;
      if(value) noLoop(); else loop();
      pause.textContent=value?"Resume":"Pause";
      pause.setAttribute("aria-pressed",String(value));
    }
    pause.addEventListener("click",()=>setPaused(!isPaused));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
    return true;
  }
  // Preloaded character images may finish after the load event.
  function waitForCanvas() {
    if (document.querySelector("canvas.p5Canvas") && typeof width === "number" && prepare()) return;
    if (performance.now()-start < 12000) requestAnimationFrame(waitForCanvas);
    else status.textContent="The sketch could not start. Reload this page to try again.";
  }
  const start=performance.now();
  requestAnimationFrame(waitForCanvas);
});
