/* Research pages: theme, progress line and the figure viewer. The interactive maps are in home/widgets.js. */
(() => {
  const $ = id => document.getElementById(id), root = document.documentElement;
  const paint = () => { $("themeToggle").textContent = root.dataset.theme === "dark" ? "Light" : "Dark"; };
  $("themeToggle").addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try{ localStorage.setItem("portfolio-theme", root.dataset.theme); }catch(e){}
    paint();
  });
  paint();

  const links = [...document.querySelectorAll("#nav a")], targets = links.map(a => document.querySelector(a.getAttribute("href")));
  function onScroll(){
    const max = root.scrollHeight - root.clientHeight;
    $("progressBar").style.transform = `scaleX(${max ? root.scrollTop / max : 0})`;
    let current = -1;
    targets.forEach((t, i) => { if(t.getBoundingClientRect().top < innerHeight * .4) current = i; });
    links.forEach((a, i) => a.classList.toggle("active", i === current));
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Figures that belong together: one at a time, chosen by name */
  for(const stage of document.querySelectorAll(".stage")){
    const buttons = [...stage.querySelectorAll(".segment button")], figs = [...stage.querySelectorAll(".fig")];
    buttons.forEach((b, i) => b.addEventListener("click", () => {
      buttons.forEach((x, j) => x.setAttribute("aria-pressed", i === j));
      figs.forEach((f, j) => { f.hidden = i !== j; });
    }));
  }

  const viewer = $("viewer"), body = $("viewerBody"), figures = [...document.querySelectorAll(".zoom")];
  let at = 0;
  function show(i){
    at = (i + figures.length) % figures.length;
    const from = figures[at].querySelector("img"), img = new Image();
    img.src = from.src; img.alt = from.alt;
    img.addEventListener("click", () => body.classList.toggle("zoomed"));
    body.className = "viewer-body";
    body.replaceChildren(img);
    $("viewerTitle").textContent = from.alt;
    if(!viewer.open) viewer.showModal();
  }
  figures.forEach((b, i) => b.addEventListener("click", () => show(i)));
  $("viewerPrev").addEventListener("click", () => show(at - 1));
  $("viewerNext").addEventListener("click", () => show(at + 1));
  $("viewerClose").addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", e => { if(e.target === viewer) viewer.close(); });
  viewer.addEventListener("keydown", e => { if(e.key === "ArrowRight") show(at + 1); if(e.key === "ArrowLeft") show(at - 1); });
})();
