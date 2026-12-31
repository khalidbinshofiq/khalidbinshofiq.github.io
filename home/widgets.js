/* =====================================================
   RESEARCH WIDGETS, used on the homepage and on the research pages.
   Put <div data-widget="kaliganj"></div> anywhere and load this file.
   Every number below comes from the final manuscripts.
   ===================================================== */
(() => {
  const BASE = new URL("../research/final/", document.currentScript.src).href;
  const make = (tag, className, ...kids) => {
    const el = document.createElement(tag);
    if(className) el.className = className;
    el.append(...kids);
    return el;
  };
  const strong = text => make("strong", "", text);

  /* ---------- Parts ---------- */
  function segment(options, change, start = 0){
    const box = make("div", "segment");
    const pick = i => { [...box.children].forEach((b, n) => b.setAttribute("aria-pressed", n === i)); change(options[i][0]); };
    options.forEach(([key, name], i) => {
      const b = make("button", "", name);
      b.type = "button"; b.dataset.seg = key;
      b.addEventListener("click", () => pick(i));
      box.append(b);
    });
    queueMicrotask(() => pick(start));
    return box;
  }
  function picture(src, w, h, alt){
    const img = make("img");
    Object.assign(img, { src: new URL(src, BASE).href, width: w, height: h, alt, loading: "lazy" });
    return img;
  }
  function swipe(w, h, left, right){
    const under = picture(right.src, w, h, right.alt), over = picture(left.src, w, h, left.alt);
    over.className = "over";
    const input = make("input");
    Object.assign(input, { type: "range", min: 0, max: 100, value: 50 });
    const a = make("span", "swipe-label left", left.label), b = make("span", "swipe-label right", right.label);
    const box = make("div", "swipe", under, over, a, b, input);
    box.style.setProperty("--p", "50%");
    input.addEventListener("input", () => box.style.setProperty("--p", input.value + "%"));
    const name = () => input.setAttribute("aria-label", `Slide to compare ${a.textContent} with ${b.textContent}`);
    name();
    return { box, setRight(next){ under.src = new URL(next.src, BASE).href; under.alt = next.alt; b.textContent = next.label; name(); } };
  }
  const key = items => make("ul", "key", ...items.map(([color, name]) => {
    const i = make("i"); i.style.background = color;
    return make("li", "", i, name);
  }));
  /* rows: [name, value, highlight]. The longest bar is `max`. */
  function bars(rows, max, show){
    return make("dl", "bars", ...rows.map(([name, value, on]) => {
      const i = make("i"); i.style.width = value / max * 100 + "%";
      return make("div", on ? "on" : "", make("dt", "", name), make("dd", "", i), make("dd", "", show(value)));
    }));
  }
  const pct = v => v.toFixed(1) + "%";

  /* ---------- Kaliganj: land cover over time ---------- */
  const TOWN = {
    2014: ["2014", ["2.06 km²"], " of built-up land in 2014, up from 1.54 km² in 2004."],
    2024: ["2024", ["3.03 km²"], " of built-up land in 2024, almost double the 1.54 km² of 2004."],
    2034: ["2034 forecast", ["1.10 km² more"], " built-up land by 2034 if recent growth continues, mostly between houses that already stand. The three demand levels give 0.82 to 1.10 km²."]
  };
  function kaliganj(box){
    const map = year => ({ src: `kaliganj-${year}.webp`, label: year === "2034" ? "2034 forecast" : year, alt: `Land cover of Kaliganj in ${year}` });
    const s = swipe(1100, 1152, map("2004"), map("2034"));
    const out = make("p", "readout"); out.setAttribute("aria-live", "polite");
    box.append(
      segment([["2014", "2004 and 2014"], ["2024", "2004 and 2024"], ["2034", "2004 and 2034"]], year => {
        s.setRight(map(year));
        out.replaceChildren(strong(TOWN[year][1][0]), TOWN[year][2]);
      }, 2),
      s.box, key([["var(--m-built)", "Built-up"], ["var(--m-trees)", "Trees"], ["var(--m-farm)", "Farmland"], ["var(--m-water)", "Water"], ["var(--m-bare)", "Bare land"]]), out);
  }

  /* ---------- Bangladesh: what predicts expansion ---------- */
  const P = "Population density", E = "Elevation", C = "City centre", N = "National highway", R = "Regional highway", T = "Railway", W = "Rivers", F = "Food demand", I = "Income", S = "Slope";
  const MODELS = ["Random Forest", "XGBoost", "Neural network", "Logistic regression"];
  const DIVISIONS = {
    Barishal: { auc: [.663, .654, .662, .703], top: [[P, E, N], [E, P, N], [E, P, F], [E, P, F]], say: "Elevation leads in three of the four models, and the national highway ranks third in two." },
    Chattogram: { auc: [.760, .753, .739, .688], top: [[P, E, S], [P, E, S], [P, E, S], [E, S, R]], say: "The only division where slope ranks near the top. In the logistic model, higher and steeper land is less likely to be built on." },
    Dhaka: { auc: [.708, .677, .683, .650], top: [[P, E, C], [E, P, I], [E, P, C], [E, R, N]], say: "Elevation leads in three models. In the logistic model, land near highways is more likely to be built on." },
    Khulna: { auc: [.799, .797, .783, .732], top: [[P, T, C], [P, E, R], [P, E, W], [P, N, I]], say: "Population density leads everywhere here. Railways, roads and rivers take turns behind it." },
    Mymensingh: { auc: [.736, .706, .708, .700], top: [[P, E, C], [P, E, W], [E, P, W], [E, P, W]], say: "In the logistic model, land farther from the major rivers is more likely to be built on." },
    Rajshahi: { auc: [.684, .690, .634, .668], top: [[P, C, E], [P, E, I], [P, E, W], [P, E, C]], say: "Population density leads in all four models, and the city centre matters in two." },
    Rangpur: { auc: [.652, .635, .638, .627], top: [[P, E, T], [P, E, F], [P, E, C], [P, E, R]], say: "The same first two in every model, but change here is the hardest to predict." },
    Sylhet: { auc: [.819, .794, .800, .760], top: [[P, E, C], [P, E, W], [P, E, T], [P, W, I]], say: "The easiest division to predict. Distance from rivers matters in two models." }
  };
  const SPOTS = { Rangpur: [25, 18.6], Rajshahi: [21, 37.8], Mymensingh: [52, 34.4], Sylhet: [75.7, 37.2], Dhaka: [46.3, 51.7], Khulna: [28.5, 65.3], Barishal: [43.9, 71.7], Chattogram: [81.1, 71] };
  function divisions(box){
    const map = make("div", "divisions", picture("divisions.webp", 980, 1100, "Map of the eight divisions of Bangladesh"));
    const out = make("div", "readout"); out.setAttribute("aria-live", "polite");
    const pick = name => {
      map.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.division === name));
      const { auc, top, say } = DIVISIONS[name];
      const head = make("tr", "", ...["Model", "1st", "2nd", "3rd"].map(t => make("th", "", t)));
      const body = make("tbody", "", ...MODELS.map((m, i) => make("tr", "", make("th", "", m), ...top[i].map(t => make("td", "", t)))));
      out.replaceChildren(make("h4", "", name), make("p", "", say),
        make("h4", "", "What each model ranks first"), make("table", "ranks", make("thead", "", head), body),
        make("h4", "", "How well each model tells changed land from unchanged (AUC)"),
        bars(MODELS.map((m, i) => [m, auc[i], auc[i] === Math.max(...auc)]), 1, v => v.toFixed(3)),
        make("p", "note", "1 is perfect and 0.5 is a coin toss."));
    };
    Object.entries(SPOTS).forEach(([name, [x, y]]) => {
      const b = make("button", "", name);
      b.type = "button"; b.dataset.division = name; b.style.left = x + "%"; b.style.top = y + "%";
      b.addEventListener("click", () => pick(name));
      map.append(b);
    });
    box.append(map, out);
    pick("Dhaka");
  }

  /* ---------- Dhaka: transit potential ---------- */
  function tod(box){
    const s = swipe(918, 1248, { src: "tod-2011.webp", label: "2011", alt: "TOD potential in Dhaka in 2011" }, { src: "tod-2022.webp", label: "2022", alt: "TOD potential in Dhaka in 2022" });
    const change = picture("tod-change.webp", 913, 1248, "Change in TOD potential between 2011 and 2022"); change.className = "plain-map";
    const holder = make("div"), out = make("p", "readout"); out.setAttribute("aria-live", "polite");
    box.append(segment([["compare", "2011 and 2022"], ["change", "What changed"]], k => {
      if(k === "compare"){
        holder.replaceChildren(s.box, key([["#cce3fd", "Very low"], ["#9dc8f7", "Low"], ["#519ced", "Moderate"], ["#2370cd", "High"], ["#0e3d7e", "Very high"]]));
        out.replaceChildren(strong("18.8 to 58.1 km²"), ": the land with very high potential tripled. The red and white line is the new metro.");
      }else{
        holder.replaceChildren(change, key([["#dc3c3d", "Clear loss"], ["#f3a5a5", "Small loss"], ["#e6e6e6", "Stable"], ["#9dc8f7", "Small gain"], ["#2370cd", "Gain"], ["#0e3d7e", "Large gain"]]));
        out.replaceChildren(strong("80% of cells"), " gained potential and 9% lost it. The losses sit where open space was recorded in 2011 but not in 2022.");
      }
    }), holder, out);
  }

  /* ---------- United States: COVID and travel ---------- */
  const MONTHS = [["Jan", 62.5, 51.0, 72.6], ["Feb", 57.6, 50.2, 63.9], ["Mar", 31.5, 23.6, 40.5], ["Apr", 22.8, 14.3, 32.7], ["May", 21.2, 14.1, 28.7], ["Jun", 17.9, 10.4, 26.0], ["Jul", 31.7, 23.0, 40.6], ["Aug", 27.2, 17.6, 37.4], ["Sep", 18.8, 12.7, 26.3], ["Oct", 13.5, 7.2, 21.0], ["Nov", 14.0, 8.3, 22.0], ["Dec", 15.6, 10.8, 21.3], ["Jan", 23.3, 14.7, 32.2]];
  const WHO = {
    Age: [["16 to 29", 24.3], ["30 to 44", 20.4], ["45 to 59", 24.9], ["60 to 69", 30.9], ["70 and over", 36.4, 1]],
    Race: [["White", 24.3], ["Black", 31.5], ["Asian", 35.8, 1], ["Other", 25.3]],
    Work: [["Drives for work", 7.0, 1], ["Varying workplace", 18.0], ["Fixed workplace", 25.3], ["Works only at home", 27.7], ["Does not work", 29.2]],
    Region: [["New England", 31.0, 1], ["Pacific", 30.6], ["East South Central", 28.7], ["Mountain", 27.5], ["Middle Atlantic", 25.8], ["West South Central", 24.7], ["South Atlantic", 24.5], ["East North Central", 24.4], ["West North Central", 20.8]]
  };
  const WHO_NOTE = {
    Age: "People aged 70 and over cited COVID-19 the most. Their odds were 1.90 times those of people aged 16 to 29.",
    Race: "Black and Asian respondents had about twice the odds of White respondents, even after adjusting for income, work and place.",
    Work: "People who drive for a living rarely cited it. Staying home means losing income. This group has only 71 people.",
    Region: "Regions differ less than they seem to: the ranges overlap, and the gap disappears once other factors are counted."
  };
  const WHY = [["Another reason", 32.5], ["COVID-19", 26.2, 1], ["No time to travel", 17.7], ["Health problems", 16.7], ["Could not afford it", 16.3], ["More home deliveries", 16.0], ["Transport not reliable", 8.1], ["No route where needed", 5.3], ["Did not feel safe", 4.9], ["Not clean or healthy", 3.1]];
  function trips(box){
    const holder = make("div"), out = make("p", "readout"); out.setAttribute("aria-live", "polite");
    const views = {
      when(){
        const cols = make("div", "columns");
        const pick = i => {
          [...cols.children].forEach((b, n) => b.setAttribute("aria-pressed", n === i));
          const [m, v, lo, hi] = MONTHS[i];
          out.replaceChildren(strong(pct(v)), ` of people who travelled less in ${m} ${i === 12 ? 2023 : 2022} named COVID-19 as a reason (95% range ${lo.toFixed(1)} to ${hi.toFixed(1)}%).`);
        };
        MONTHS.forEach(([m, v], i) => {
          const bar = make("i"), b = make("button", "", bar);
          bar.style.height = v / 65 * 100 + "%";
          b.type = "button"; b.setAttribute("aria-label", `${m} ${i === 12 ? 2023 : 2022}: ${v}%`);
          b.addEventListener("click", () => pick(i));
          b.addEventListener("pointerenter", () => pick(i));
          cols.append(b);
        });
        holder.replaceChildren(cols, make("div", "column-names", ...MONTHS.map(([m]) => make("span", "", m))));
        pick(0);
      },
      who(){
        const select = make("select"), chart = make("div");
        select.setAttribute("aria-label", "Compare people by");
        Object.keys(WHO).forEach(k => select.append(new Option("Compare by " + k.toLowerCase(), k)));
        const draw = () => { chart.replaceChildren(bars(WHO[select.value], 40, pct)); out.textContent = WHO_NOTE[select.value]; };
        select.addEventListener("change", draw);
        holder.replaceChildren(select, chart);
        draw();
      },
      why(){
        holder.replaceChildren(bars(WHY, 35, pct));
        out.replaceChildren("COVID-19 was the most common named reason, cited by an estimated ", strong("19.0 million people"), ". People could give more than one reason.");
      }
    };
    box.append(segment([["when", "When"], ["who", "Who"], ["why", "Why"]], k => views[k]()), holder, out);
  }

  /* ---------- Fakirhat: three planning choices ---------- */
  const ZONES = [["Priority Urban", "var(--m-z1)"], ["Urban Reserve", "var(--m-z2)"], ["Transitional", "var(--m-z3)"], ["Marginal", "var(--m-z4)"], ["Conservation, no building", "var(--m-z5)"]];
  const POLICY = {
    "0.5": [[44.35, 48.10, 36.58, 3.15, 28.33], "57.60%", "more than enough for the 63.28 km² expected to be built up by 2045."],
    "1": [[36.11, 45.25, 41.61, 9.20, 28.33], "50.69%", "the most cautious choice that still has room for the 63.28 km² expected to be built up by 2045."],
    "2": [[35.13, 19.55, 47.87, 29.61, 28.33], "34.07%", "which is 8.60 km² short of the area expected to be built up by 2045."]
  };
  function fakirhat(box){
    const img = picture("fakirhat-1.webp", 1100, 1005, ""); img.className = "plain-map";
    const bar = make("div", "share-bar"), out = make("p", "readout"); out.setAttribute("aria-live", "polite");
    ZONES.forEach(([name, color]) => { const i = make("i"); i.style.background = color; i.title = name; bar.append(i); });
    box.append(segment([["0.5", "Development first"], ["1", "Balanced"], ["2", "Conservation first"]], k => {
      const [areas, share, say] = POLICY[k];
      img.src = BASE + `fakirhat-${k}.webp`;
      img.alt = `Urban potential zones of Fakirhat, ${{ "0.5": "development first", "1": "balanced", "2": "conservation first" }[k]}`;
      [...bar.children].forEach((el, i) => { el.style.flexGrow = areas[i]; el.title = `${ZONES[i][0]}: ${areas[i]} km²`; });
      out.replaceChildren(strong(share), ` of the upazila is Priority Urban or Urban Reserve: ${(areas[0] + areas[1]).toFixed(2)} km², ${say}`);
    }, 1), img, bar, key(ZONES.map(([n, c]) => [c, n])), out);
  }

  /* ---------- Agargaon: land use, from the Urban Planning Studio ---------- */
  function agargaon(box){
    const map = (kind, label) => ({ src: `../../Academic/Urban/web/agargaon-${kind}.webp`, label, alt: `${label} land use within 500 m of Agargaon MRT station` });
    box.append(swipe(1000, 1000, map("existing", "Existing"), map("proposed", "Proposed")).box);
  }

  const WIDGETS = { agargaon, kaliganj, divisions, tod, trips, fakirhat };
  document.querySelectorAll("[data-widget]").forEach(box => { box.classList.add("widget"); WIDGETS[box.dataset.widget](box); });
})();
