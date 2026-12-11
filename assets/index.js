const projectIndex = document.querySelector(".project-grid");
const switcher = document.querySelector(".view-switch");
if (projectIndex && switcher) {
  switcher.hidden=false;
  function setView(view) {
    projectIndex.classList.toggle("list-view",view==="list");
    for(const button of switcher.querySelectorAll("button")) {
      button.setAttribute("aria-pressed",String(button.dataset.view===view));
    }
    try { sessionStorage.setItem("index-view",view); } catch {}
  }
  switcher.addEventListener("click",e=>{
    const button=e.target.closest("button");
    if(button) setView(button.dataset.view);
  });
  try { setView(sessionStorage.getItem("index-view") || "grid"); } catch { setView("grid"); }
}
