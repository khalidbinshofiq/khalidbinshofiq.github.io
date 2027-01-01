/* =====================================================
   HOMEPAGE behaviour. Projects are listed in home/projects.js,
   the 3D town is in home/town.js.
   ===================================================== */
(() => {
  const $ = id => document.getElementById(id);
  const all = (selector, root = document) => [...root.querySelectorAll(selector)];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;
  const make = (tag, className, text) => {
    const el = document.createElement(tag);
    if(className) el.className = className;
    if(text != null) el.textContent = text;
    return el;
  };
  $("year").textContent = new Date().getFullYear();

  /* ---------- Theme ---------- */
  const paintTheme = () => { $("themeToggle").textContent = (root.dataset.theme === "dark" ? "Light" : "Dark") + (innerWidth <= 620 ? " colours" : ""); };
  $("themeToggle").addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try{ localStorage.setItem("portfolio-theme", root.dataset.theme); }catch(e){}
    paintTheme();
  });
  paintTheme();

  /* On phones the theme button lives inside the menu, so the name has room */
  const phone = matchMedia("(max-width: 620px)");
  const placeTheme = () => phone.matches ? $("nav").append($("themeToggle")) : $("menuBtn").before($("themeToggle"));
  phone.addEventListener("change", placeTheme);
  placeTheme();

  /* ---------- Menu, progress line, current section ---------- */
  const nav = $("nav"), menu = $("menuBtn");
  const setMenu = open => { nav.classList.toggle("open", open); menu.setAttribute("aria-expanded", open); menu.textContent = open ? "Close" : "Menu"; };
  menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  nav.addEventListener("click", e => { if(e.target.closest("a")) setMenu(false); });
  const links = all("a", nav), targets = links.map(a => document.querySelector(a.getAttribute("href")));
  function onScroll(){
    const max = root.scrollHeight - root.clientHeight;
    $("progressBar").style.transform = `scaleX(${max ? root.scrollTop / max : 0})`;
    let current = -1;
    targets.forEach((t, i) => { if(t.getBoundingClientRect().top < innerHeight * .4) current = i; });
    if(max - root.scrollTop < 4) current = targets.length - 1;
    links.forEach((a, i) => a.classList.toggle("active", i === current));
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Research tabs ---------- */
  const tabs = all(".study-tab");
  function pickTab(tab, focus){
    tabs.forEach(t => {
      const on = t === tab;
      t.setAttribute("aria-selected", on);
      t.tabIndex = on ? 0 : -1;
      $(t.getAttribute("aria-controls")).hidden = !on;
    });
    if(focus) tab.focus();
    const row = tab.parentElement;
    if(row.scrollWidth > row.clientWidth) row.scrollTo({ left: tab.offsetLeft - row.offsetLeft - 20, behavior: calm ? "auto" : "smooth" });
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => pickTab(tab));
    tab.addEventListener("keydown", e => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if(step){ e.preventDefault(); pickTab(tabs[(i + step + tabs.length) % tabs.length], true); }
    });
  });

  /* ---------- Viewer ---------- */
  const viewer = $("viewer"), stage = $("viewerBody");
  let list = [], at = 0;
  function show(){
    const item = list[at];
    $("viewerTitle").textContent = item.title;
    $("viewerMeta").textContent = item.description || "";
    $("viewerOpen").href = item.open;
    $("viewerPrev").hidden = $("viewerNext").hidden = list.length < 2;
    stage.className = "viewer-body";
    stage.replaceChildren();
    if(item.view === "image"){
      const img = make("img"); img.src = item.open; img.alt = item.title;
      img.addEventListener("click", () => stage.classList.toggle("zoomed"));
      stage.append(img);
    }else if(item.view === "video"){
      const video = make("video");
      Object.assign(video, { src: item.open, poster: item.thumb, controls: true, playsInline: true, loop: !!item.loop && item.loop === item.open });
      stage.append(video);
      video.play().catch(() => {});
    }else if(item.view === "external"){
      const box = make("div", "viewer-out"), img = make("img"), a = make("a", "button", "Open it in a new tab ↗");
      img.src = item.thumb; img.alt = "";
      a.href = item.open; a.target = "_blank"; a.rel = "noopener";
      box.append(img, make("p", "", "This project runs on its own page."), a);
      stage.append(box);
    }else{
      const wait = make("p", "wait", "Loading…"), frame = make("iframe");
      frame.src = item.frame || item.open; frame.title = item.title; frame.allow = "fullscreen; autoplay";
      frame.addEventListener("load", () => wait.remove());
      stage.append(wait, frame);
    }
  }
  function view(items, index){ list = items; at = index; show(); if(!viewer.open) viewer.showModal(); syncVideos(); }
  const step = by => { at = (at + by + list.length) % list.length; show(); };
  $("viewerPrev").addEventListener("click", () => step(-1));
  $("viewerNext").addEventListener("click", () => step(1));
  $("viewerClose").addEventListener("click", () => viewer.close());
  viewer.addEventListener("close", () => { stage.replaceChildren(); syncVideos(); });
  viewer.addEventListener("click", e => { if(e.target === viewer) viewer.close(); });
  viewer.addEventListener("keydown", e => {
    if(list.length < 2 || e.target.tagName === "VIDEO") return;
    if(e.key === "ArrowRight") step(1);
    if(e.key === "ArrowLeft") step(-1);
  });
  all("[data-view]").forEach(b => b.addEventListener("click", () => view([{ title: b.dataset.title, open: b.dataset.view, view: b.dataset.kind || "iframe" }], 0)));

  /* ---------- Project cards ---------- */
  const grid = $("pgGrid"), more = $("pgMore");
  let type = "all", expanded = false, hovered = null;
  const shown = () => RECENT_PROJECTS.filter(p => type === "all" || p.type === type);
  const cards = RECENT_PROJECTS.map((p, i) => {
    const card = make("button", `pg-card${p.size ? " size-" + p.size : ""}${i >= RECENT_VISIBLE ? " is-extra" : ""}`);
    card.type = "button";
    const img = make("img");
    Object.assign(img, { alt: "", loading: "lazy", decoding: "async", src: p.thumb });
    card.append(img);
    if(p.loop){
      const v = make("video");
      Object.assign(v, { muted: true, loop: true, playsInline: true, preload: "none" });
      v.dataset.src = p.loop;
      v.addEventListener("playing", () => card.classList.add("is-playing"));
      v.addEventListener("error", () => card.classList.remove("is-playing"));
      card.append(v);
      card.addEventListener("mouseenter", () => { hovered = card; syncVideos(); });
      card.addEventListener("mouseleave", () => { hovered = null; syncVideos(); });
    }
    if(p.isNew) card.append(make("span", "pg-new", "New"));
    const text = make("div", "pg-text"), about = make("p");
    about.append(make("span", "", p.description));
    text.append(make("strong", "", p.title), make("span", "", `${p.place} · ${p.badge}`), about);
    card.append(text);
    card.addEventListener("click", () => { const items = shown(); view(items, items.indexOf(p)); });
    grid.append(card);
    return card;
  });
  function layout(animate){
    grid.classList.toggle("is-filtered", type !== "all");
    grid.classList.toggle("is-expanded", expanded);
    let order = 0;
    cards.forEach((card, i) => {
      card.hidden = type !== "all" && RECENT_PROJECTS[i].type !== type;
      if(animate && card.offsetParent){
        card.style.animation = "none"; void card.offsetWidth; card.style.animation = "";
        card.style.setProperty("--i", order++);
      }
    });
    more.hidden = type !== "all";
    more.textContent = expanded ? "Show fewer" : `Show all ${cards.length} projects`;
    more.setAttribute("aria-expanded", expanded);
    syncVideos();
  }
  const useChips = (box, change) => {
    const chips = all(".chip", box);
    chips.forEach(c => c.addEventListener("click", () => {
      chips.forEach(x => { x.classList.toggle("active", x === c); x.setAttribute("aria-pressed", x === c); });
      change(c.dataset.filter);
    }));
  };
  [["all", "All"], ["interactive", "Interactive"], ["video", "Videos"], ["map", "Maps and posters"]].forEach(([key, name]) => {
    const chip = make("button", "chip" + (key === "all" ? " active" : ""), name);
    chip.type = "button"; chip.dataset.filter = key; chip.setAttribute("aria-pressed", key === "all");
    chip.append(make("span", "", key === "all" ? cards.length : RECENT_PROJECTS.filter(p => p.type === key).length));
    $("pgFilters").append(chip);
  });
  useChips($("pgFilters"), key => { type = key; layout(true); });
  more.addEventListener("click", () => {
    expanded = !expanded; layout(false);
    if(!expanded) $("recent-projects").scrollIntoView();
  });

  /* Clips play while their card is on screen, or on hover for people who prefer less motion */
  const onScreen = new Set(), clips = cards.filter(c => c.querySelector("video"));
  const quiet = calm || !!navigator.connection?.saveData;
  function syncVideos(){
    clips.forEach(card => {
      const v = card.querySelector("video");
      const go = card.offsetParent && !document.hidden && !viewer.open && (card === hovered || (!quiet && onScreen.has(card)));
      if(go){ if(!v.src) v.src = v.dataset.src; v.play().catch(() => {}); }
      else if(!v.paused) v.pause();
    });
  }
  const watcher = new IntersectionObserver(entries => {
    entries.forEach(e => onScreen[e.isIntersecting ? "add" : "delete"](e.target));
    syncVideos();
  }, { threshold: .35 });
  clips.forEach(c => watcher.observe(c));
  document.addEventListener("visibilitychange", syncVideos);
  layout(false);

  /* ---------- Academic projects: pick a topic, then a project ---------- */
  const topics = all(".ac-tabs [role=tab]");
  function pickTopic(tab, focus){
    topics.forEach(t => {
      const on = t === tab;
      t.setAttribute("aria-selected", on);
      t.classList.toggle("active", on);
      t.tabIndex = on ? 0 : -1;
      $(t.getAttribute("aria-controls")).hidden = !on;
    });
    const row = tab.parentElement;
    row.scrollTo({ left: tab.offsetLeft - row.offsetLeft - 20, behavior: calm ? "auto" : "smooth" });
    if(focus) tab.focus({ preventScroll: true });
  }
  topics.forEach((tab, i) => {
    tab.addEventListener("click", () => pickTopic(tab));
    tab.addEventListener("keydown", e => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if(step){ e.preventDefault(); pickTopic(topics[(i + step + topics.length) % topics.length], true); }
    });
  });
  all(".ac-thumbs button").forEach(button => button.addEventListener("click", () => {
    for(const b of button.parentElement.children){
      b.setAttribute("aria-pressed", b === button);
      $(b.getAttribute("aria-controls")).hidden = b !== button;
    }
  }));

  /* ---------- Copy email ---------- */
  $("copyEmail").addEventListener("click", async e => {
    const button = e.currentTarget, mail = document.querySelector(".mail");
    try{
      await navigator.clipboard.writeText(mail.textContent);
      button.textContent = "Copied";
    }catch(err){
      getSelection().selectAllChildren(mail);
      button.textContent = "Selected, press Ctrl+C";
    }
    setTimeout(() => { button.textContent = "Copy email"; }, 1800);
  });

  /* ---------- Search ---------- */
  const search = $("search"), query = $("globalSearch"), results = $("searchResults");
  const INDEX = [
    ...tabs.map(t => {
      const panel = $(t.getAttribute("aria-controls"));
      return { title: t.querySelector("strong").textContent, info: "Research · " + panel.querySelector("h3").textContent, go: panel.querySelector("a").getAttribute("href") };
    }),
    ...RECENT_PROJECTS.map(p => ({ title: p.title, info: `Project · ${p.place} · ${p.meta}`, run: () => view([p], 0) })),
    { title: "Flood mapping in Dumki", info: "Work · SMAGNet, Sentinel-1, coastal planning", go: "Job/Dumki_SMAGNet.html" },
    { title: "Structure plans of Kaliganj, Fakirhat and Dumki", info: "Work · Transport chapters", go: "Job/structure-plans.html" },
    { title: "From drone photos to maps", info: "On this page · Orthophoto, DSM and DTM in Agisoft Metashape", more: "drone photogrammetry point cloud tie points", go: "#drone-mapping" },
    { title: "Fakirhat transport survey", info: "Work · Sheltech Consultants", go: "Job/sh.html#fakirhat" },
    { title: "Kaliganj transport survey", info: "Work · Sheltech Consultants", go: "Job/sh.html#kaliganj" },
    { title: "Dumki transport survey", info: "Work · Sheltech Consultants", go: "Job/sh.html#dumki" },
    ...all(".ac-item").map(item => ({ title: item.querySelector("h3").textContent, info: "Academic project · " + item.querySelector(".ac-how").textContent, more: item.querySelector("p").textContent + " " + item.querySelector(".button").getAttribute("href"), go: item.querySelector(".button").getAttribute("href") })),
    { title: "Concept note: the SDGs in cities", info: "Academic project · Project Planning Studio", go: "Academic/Project/index.html#project-1" },
    { title: "Terms of reference: Haor region", info: "Academic project · Project Planning Studio", go: "Academic/Project/index.html#project-2" },
    ...[["Education", "education"], ["Undergraduate thesis", "thesis"], ["Awards and certificates", "achievements"], ["IELTS 7.0", "IELTS"], ["Contact", "contact"]].map(([title, id]) => ({ title, info: "On this page", go: "#" + id })),
    ...all(".tool").map(t => ({ title: t.textContent.trim(), info: "Tool", go: "#skills-badges" }))
  ];
  let hits = [], on = 0;
  function choose(item){
    search.close();
    if(item.run) item.run();
    else if(item.go[0] === "#") document.querySelector(item.go).scrollIntoView();
    else location.href = item.go;
  }
  const mark = () => all(".hit", results).forEach((h, i) => { h.classList.toggle("on", i === on); if(i === on) h.scrollIntoView({ block: "nearest" }); });
  function find(){
    const words = query.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    hits = INDEX.filter(x => words.every(w => `${x.title} ${x.info} ${x.more || ""}`.toLowerCase().includes(w))).slice(0, 12);
    on = 0;
    results.replaceChildren(...hits.map(x => {
      const b = make("button", "hit"); b.type = "button";
      b.append(make("strong", "", x.title), make("span", "", x.info));
      b.addEventListener("click", () => choose(x));
      return b;
    }));
    if(!hits.length) results.append(make("p", "empty", "Nothing found. Try “flood”, “Dhaka” or “QGIS”."));
    mark();
  }
  const openSearch = () => { if(viewer.open || search.open) return; query.value = ""; search.showModal(); find(); query.focus(); };
  $("searchBtn").addEventListener("click", openSearch);
  query.addEventListener("input", find);
  search.addEventListener("click", e => { if(e.target === search) search.close(); });
  query.addEventListener("keydown", e => {
    if(e.key === "ArrowDown" || e.key === "ArrowUp"){ e.preventDefault(); on = Math.max(0, Math.min(hits.length - 1, on + (e.key === "ArrowDown" ? 1 : -1))); mark(); }
    if(e.key === "Enter" && hits[on]){ e.preventDefault(); choose(hits[on]); }
    if(e.key === "Escape"){ e.preventDefault(); search.close(); }
  });
  addEventListener("keydown", e => {
    if((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k"){ e.preventDefault(); openSearch(); }
    if(e.key === "Escape") setMenu(false);
  });
})();
