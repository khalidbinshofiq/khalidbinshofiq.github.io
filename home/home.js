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

  all(".swipe input").forEach(input => input.addEventListener("input", () => input.parentElement.style.setProperty("--p", input.value + "%")));

  const segment = (id, change) => {
    const buttons = all("button", $(id));
    const pick = b => { buttons.forEach(x => x.setAttribute("aria-pressed", x === b)); change(b.dataset.seg); };
    buttons.forEach(b => b.addEventListener("click", () => pick(b)));
    change(buttons[0].dataset.seg);
  };

  /* Areas in km², from Table 7 of the Fakirhat manuscript (research/Urban_Potential.html) */
  const CLASSES = [["Highly suitable", "#006400"], ["Suitable", "#7aab00"], ["Moderately suitable", "#f5e400"], ["Marginally suitable", "#ff9900"], ["Not suitable", "#ff2200"]];
  const POLICY = {
    development: [[44.35, 48.10, 36.58, 3.15, 28.33], "57.60%"],
    balanced: [[36.11, 45.25, 41.61, 9.20, 28.33], "50.69%"],
    conservation: [[35.13, 19.55, 47.87, 29.61, 28.33], "34.07%"]
  };
  const bar = make("div", "share-bar"), says = make("p");
  CLASSES.forEach(([name, color]) => { const i = make("i"); i.style.background = color; i.title = name; bar.append(i); });
  $("fakirhatShare").append(bar, says);
  segment("fakirhat", key => {
    const [areas, share] = POLICY[key];
    $("fakirhatMap").src = `home/fakirhat-${key}.webp`;
    all("i", bar).forEach((el, i) => { el.style.flexGrow = areas[i]; });
    says.replaceChildren(make("strong", "", share), ` of the area is suitable or highly suitable for urban use (the two greens): ${(areas[0] + areas[1]).toFixed(2)} km².`);
  });

  const COVID = {
    where: ["research/covid-regional-map.webp", "COVID-attributed trip reduction by US census division", "New England and the Pacific states cut trips because of COVID the most. The central states cut them least."],
    when: ["research/covid-monthly.webp", "Bar chart of the modelled effect by month in 2022", "The effect peaked in February 2022 and faded through the year. Month of travel was the strongest predictor of all."],
    who: ["home/covid-age.webp", "Line chart of the modelled effect by age", "By age: the tendency rises through early adulthood, stays high until about 60, then falls."]
  };
  segment("covid", key => {
    const [src, alt, note] = COVID[key];
    Object.assign($("covidMap"), { src, alt });
    $("covidNote").textContent = note;
  });

  /* Drivers and accuracy by division, from research/Regional.html and its performance chart */
  const DIVISIONS = {
    Barishal: ["Elevation, population, food demand, national highway", [.633, .629, .641, .637]],
    Chittagong: ["Population, elevation, slope", [.716, .721, .696, .673]],
    Dhaka: ["Population, elevation, income, access to the city centre and highways", [.688, .685, .672, .639]],
    Khulna: ["Population, elevation, rail and road, water", [.731, .719, .725, .655]],
    Mymensingh: ["Elevation, population, water, city centre", [.656, .662, .668, .662]],
    Rajshahi: ["Population, elevation, city centre, income and water", [.612, .621, .588, .641]],
    Rangpur: ["Population, elevation, food demand, rail and regional access", [.612, .583, .610, .574]],
    Sylhet: ["Population, elevation, water, city centre and railway", [.753, .743, .717, .717]]
  };
  const MODELS = ["Random Forest", "XGBoost", "Neural network", "Logistic regression"];
  const divisionButtons = all("[data-division]");
  function pickDivision(name){
    divisionButtons.forEach(b => b.setAttribute("aria-pressed", b.dataset.division === name));
    const [drivers, scores] = DIVISIONS[name];
    const list = make("dl");
    MODELS.forEach((model, i) => {
      const line = make("dd"), fill = make("i");
      fill.style.width = scores[i] * 100 + "%";
      line.append(fill);
      list.append(make("dt", "", model), line, make("dd", "", Math.round(scores[i] * 100) + "%"));
    });
    $("divisionOut").replaceChildren(make("h4", "", name), make("p", "", "Main drivers: " + drivers.toLowerCase() + "."), make("p", "note", "How often each model was right about change here:"), list);
  }
  divisionButtons.forEach(b => b.addEventListener("click", () => pickDivision(b.dataset.division)));
  pickDivision("Dhaka");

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

  /* ---------- Studios ---------- */
  const studios = all(".ac-card"), field = $("projectSearch"), moreStudios = $("showProjectsBtn");
  let topic = "all", allStudios = false;
  function filterStudios(){
    const words = field.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const filtering = words.length > 0 || topic !== "all";
    $("academicGrid").classList.toggle("is-filtered", filtering);
    $("academicGrid").classList.toggle("is-expanded", allStudios);
    let count = 0;
    studios.forEach(s => {
      s.hidden = !((topic === "all" || s.dataset.cats.split(" ").includes(topic)) && words.every(w => s.dataset.search.includes(w)));
      if(!s.hidden) count++;
    });
    $("acEmpty").hidden = count > 0;
    moreStudios.hidden = filtering;
    moreStudios.textContent = allStudios ? "Show fewer" : `Show all ${studios.length} studios`;
    moreStudios.setAttribute("aria-expanded", allStudios);
  }
  field.addEventListener("input", filterStudios);
  useChips($("acFilters"), key => { topic = key; filterStudios(); });
  moreStudios.addEventListener("click", () => {
    allStudios = !allStudios; filterStudios();
    if(!allStudios) $("academic-projects").scrollIntoView();
  });
  filterStudios();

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
    { title: "Fakirhat transport survey", info: "Work · Sheltech Consultants", go: "Job/sh.html" },
    ...studios.map(s => ({ title: s.dataset.title, info: "Studio · " + s.dataset.desc, more: s.dataset.search, go: s.getAttribute("href") })),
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
  });
  addEventListener("keydown", e => {
    if((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k"){ e.preventDefault(); openSearch(); }
    if(e.key === "Escape") setMenu(false);
  });
})();
