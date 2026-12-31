/* Structure plans of Kaliganj, Fakirhat and Dumki. Every number comes from the draft transport chapters. */
(() => {
  const BASE = new URL("../Job/plans/", document.currentScript.src).href;
  const el = (tag, cls, ...kids) => { const e = document.createElement(tag); if(cls) e.className = cls; e.append(...kids); return e; };
  const MAPS = { roads: "Road network", condition: "Road condition", core: "Core roads", crossings: "Crossings", water: "Waterways" };
  const PLANS = {
    kaliganj: {
      name: "Kaliganj", icon: "plan-road", place: "Satkhira District, 12 unions, 305,495 people in 2022",
      vision: "People in all twelve unions should be able to reach schools, healthcare, markets, the bus terminal and the river ghats safely and affordably throughout the year.",
      figures: [["1,648 km", "of roads surveyed"], ["77.7%", "in poor or critical condition"], ["416", "bamboo bridges among 1,266 crossings"]],
      say: "The regional highway R767 carries the through traffic, and 73.8% of it needs repair. The plan puts repair of the existing network first, adds three core links and joins buses, para-transit and boats around the bus terminal and Nazimganj.",
      condition: [["Regional highway", 73.8], ["Upazila roads", 34.6], ["Union roads", 34.5], ["Village roads A", 55.3], ["Village roads B", 86.2]],
      maps: {
        roads: "R767 is the spine of the network. Four fifths of the surveyed length is Village Road B.",
        condition: "540.84 km is critical and 739.42 km is poor, spread through every union.",
        core: "Eight core roads, 94.88 km in all, and three more links accepted at the road safety workshop of 21 May 2025.",
        crossings: "Nalta (123) and Tarali (84) hold half of all bamboo bridges.",
        water: "178.80 km of rivers, 961.59 km of canals, three boat ghats and 39 sluice gates." },
      unions: [["Bharashimla", 148.86, 29.6, 17, "Kaliganj–Debhata core road repair; Suhilpur sluice gate; access to the Kakshiali ghat; a study of the border embankment road."],
        ["Bishnupur", 111.70, 34.0, 12, "The critical section of Kaliganj–Khanpur; Baliadanga–Uzirpur repair; Bandakati box culvert; the Moutala–Nengir Hat–Bishnupur link."],
        ["Champaphul", 105.35, 32.3, 30, "Uzirpur–Mohishkur repair; Thalna and Uzirpur sluice gates; loading and drainage at the Uzirpur growth centre; bamboo bridge replacement."],
        ["Dakkhin Sreepur", 117.32, 45.9, 15, "Circulation and covered drains at Bashtala Bazar; Berakhali box culverts; Baliadanga–Uzirpur repair; Kaliganj–Uzirpur via Goalkhali."],
        ["Dhalbaria", 156.92, 53.0, 11, "Village road repair led by drainage; road safety and load control on Dhalbaria–Ratanpur; the Uksha–Pirojpur route; feeder service and street lighting."],
        ["Krishnanagar", 137.82, 53.0, 26, "Krishnanagar–Kalikapur repair; earthen road improvement; circulation at Baliadanga Bazar; school safety on Moutala–Baliadanga."],
        ["Kushlia", 134.76, 30.1, 18, "Fultola Mor junction, stands and footpaths; Kaliganj–Mohishkur repair; the Moutala–Bhadrakhali link; Pirojpur bus bay."],
        ["Mathureshpur", 149.08, 32.9, 38, "Interchange at Nazimganj Bazar and its ghat; Dudli–Ratanpur and Kaliganj–Nakipur repair; Hardaha sluice gate; bamboo bridge replacement."],
        ["Moutala", 103.79, 22.3, 25, "Moutala Bazar stand and junction; the Moutala–Bhadrakhali link; Dudli–Namajgar road; R767 rehabilitation."],
        ["Nalta", 195.30, 46.0, 123, "Kalibari Mor and Chowmohoni junctions; a bamboo bridge replacement programme; the Nalta–Khanjia link; better village roads in the north."],
        ["Ratanpur", 148.54, 41.0, 16, "The Raipur–Noornagar link; Dudli–Ratanpur and Ratanpur–Bagmari repair; Dulabala box culvert; drainage and street lighting."],
        ["Tarali", 135.61, 42.8, 84, "Bus terminal upgrading; Kaliganj–Uzirpur via Goalkhali; Tentulia sluice gate; bamboo bridge replacement; Tarali Bazar circulation and shrimp loading."]] },
    fakirhat: {
      name: "Fakirhat", icon: "plan-rail", place: "Bagerhat District, 8 unions, 159,019 people in 2022",
      vision: "People in all eight unions should be able to reach schools, healthcare, markets, bus stands and Katakhali station safely and affordably throughout the year.",
      figures: [["1,112 km", "of roads and paths surveyed"], ["68.3%", "in poor or critical condition"], ["395", "bamboo bridges among 1,185 crossings"]],
      say: "The highways have no poor or critical length, but the village network does. The plan starts with local repair, suggests two core links and joins road and rail at Katakhali.",
      condition: [["National highways", 0], ["Regional highway", 0], ["Zila roads", 5.6], ["Upazila roads", 15.7], ["Union roads", 19.5], ["Village roads A", 60.4], ["Village roads B", 80.1], ["Village paths", 88.2]],
      maps: {
        roads: "Highways N7, N805, N807 and R771 cross the upazila. Village paths make up 41% of the surveyed length.",
        condition: "305.36 km is critical and 454.30 km is poor, nearly all of it in the village networks.",
        core: "Five core roads, 38.83 km in all, and two suggested links: Piljanga to the upazila headquarters, and Bahirdia Mansa to Mulghar.",
        crossings: "Subhadia alone has 146 bamboo bridges, 37% of the total.",
        water: "The Bhairab route and the railway through Katakhali station." },
      unions: [["Bahirdia Mansa", 113.20, 31.7, 44, "Piljanga–Bahirdia core road repair; the Bahirdia Mansa–Mulghar link; replacement of priority bamboo bridges; timber loading area and Mahendra stand."],
        ["Betaga", 109.09, 21.0, 35, "Betaga UP–Chulkati repair; upkeep of the Betaga–Lakhpur core road; fish market access and loading; street lighting."],
        ["Fakirhat", 202.28, 37.0, 13, "Duckbangla More and Bisswaroad junctions; organised stands; Shah Aulia Bag and Singati road repairs; the Piljanga–Upazila HQ link."],
        ["Lakhpur", 147.65, 38.7, 37, "Katakhali road and rail interchange; Jalchatra level crossing; Lakhpur–Naihati repair; village road upgrading and street lighting."],
        ["Mulghar", 97.74, 34.0, 52, "Road repair led by drainage; bamboo bridge replacement; the Bahirdia Mansa–Mulghar link; Faltita stop, fish landing access and safety."],
        ["Naldha Maubhog", 104.78, 36.9, 22, "The Mansa–Naldha–Barouipara road as part of the suggested link; feeder service to markets; village road and crossing repair."],
        ["Piljanga", 165.45, 40.7, 46, "Nowapara More junction; the Piljanga–Bahirdia and Piljanga–Upazila HQ corridors; drainage and earthen road improvement."],
        ["Subhadia", 137.10, 48.4, 146, "A bamboo bridge replacement programme; Subhadia UP–Chulkati repair; drainage and sluice maintenance; village road upgrading and street lighting."]] },
    dumki: {
      name: "Dumki", icon: "plan-water", place: "Patuakhali District, 5 unions, 81,839 people in 2022",
      vision: "People in all five unions should be able to reach schools, healthcare, markets and river crossings safely and affordably throughout the year.",
      figures: [["513 km", "of roads surveyed"], ["73.2%", "in poor or critical condition"], ["120", "bamboo bridges among 613 crossings"]],
      say: "Dumki lies about 0.98 m above sea level among tidal rivers. The plan ties roads to the ghats, with Boga as the main hub, and asks for roads and crossings that keep water moving.",
      condition: [["National highway", 0], ["Zila roads", 2.9], ["Upazila roads", 44.3], ["Union roads", 68.7], ["Village roads A", 73.5], ["Village roads B", 83.6]],
      maps: {
        roads: "The N8 and the Zila roads link Dumki with Barishal and Patuakhali. Village roads make up about 81% of the length.",
        condition: "191.87 km is critical and 183.66 km is poor. Village roads hold about 87% of that length.",
        core: "Seven core routes, 44.70 km in all, with two proposed links confirmed at the road safety workshop.",
        water: "Six ghats. Boga handles boats, a ferry and the Dhaka launch in one place." },
      unions: [["Angaria", 76.00, 22.1, 13, "Satani–Botbunia drainage and road repair; Pirtala and Shatani safety; access to Patabunia Ghat."],
        ["Lebukhali", 88.94, 38.2, 26, "University Square transport node; the Thana Bridge–Moukaran core road via Jamla; Pagla bus bay; feasibility of a fish landing at Lebukhali Old Bridge Ghat."],
        ["Muradia", 127.25, 41.7, 15, "Muradia–Laukathi corridor; pedestrian safety at Board Office; Muradia Boat Ghat; the Boga hub."],
        ["Pangashia", 103.95, 52.4, 31, "Pukurjana–Tetulbaria market and ghat corridor; access to the Noldowani sluice; Dhopa Hat road; safety at Dhoparhat college."],
        ["Sreerampur", 117.20, 31.0, 35, "Thana Bridge–Pirtola–Dumki Hospital–Patabunia core road; Notun Bazar parking and stand; Thana Bridge safety."]] }
  };
  const segment = (options, on, pick) => el("div", "segment", ...options.map(([key, name]) => {
    const b = el("button", "", name); b.type = "button"; b.setAttribute("aria-pressed", key === on); b.addEventListener("click", () => pick(key)); return b;
  }));
  const emblem = name => { const i = el("img", "emblem"); i.src = new URL("../../home/icons/" + name + ".svg", BASE).href; i.alt = ""; i.width = i.height = 96; return i; };
  const figures = list => el("div", "figures", ...list.map(([a, b]) => el("div", "", el("strong", "", a), el("span", "", b))));

  document.querySelectorAll("[data-plans]").forEach(box => {
    const full = box.dataset.plans === "full";
    let who = "kaliganj", map = "core", union = 0;
    const img = el("img"), zoom = el("button", "plan-map", img), cap = el("p", "readout"), side = el("div", "plan-side"), picks = el("div", "plan-picks"), names = el("div");
    zoom.type = "button"; 
    const table = full && document.getElementById("planUnions");
    zoom.addEventListener("click", () => {
      const v = document.getElementById("planViewer"), big = new Image();
      big.src = img.src; big.alt = img.alt;
      const body = v.querySelector(".viewer-body"); body.className = "viewer-body";
      big.addEventListener("click", () => body.classList.toggle("zoomed"));
      body.replaceChildren(big); v.querySelector("h2").textContent = img.alt; v.showModal();
    });
    function unions(){
      const p = PLANS[who], most = Math.max(...p.unions.map(u => u[2]));
      const [name, km, share, bamboo, todo] = p.unions[union];
      const list = el("div", "union-list", ...p.unions.map((u, i) => {
        const bar = el("i"); bar.style.width = u[2] / most * 100 + "%";
        const b = el("button", "", el("span", "", u[0]), el("span", "union-bar", bar), el("span", "", u[2].toFixed(1) + "%"));
        b.type = "button"; b.setAttribute("aria-pressed", i === union);
        b.addEventListener("click", () => { union = i; unions(); table.querySelectorAll("button")[i].focus(); });
        return b;
      }));
      const card = el("div", "union-card", el("h3", "", name), figures([[km.toFixed(1) + " km", "of roads"], [share.toFixed(1) + "%", "of them earthen"], [String(bamboo), "bamboo bridges"]]), el("h4", "", "Proposed priorities"), el("ul", "", ...todo.replace(/\.$/, "").split("; ").map(t => el("li", "", t[0].toUpperCase() + t.slice(1)))));
      card.setAttribute("aria-live", "polite");
      table.replaceChildren(el("div", "", el("p", "cap", `Share of roads that are earthen in ${p.name}. Select a union.`), list), card);
    }
    function draw(){
      const p = PLANS[who];
      if(!p.maps[map]) map = "core";
      const row = segment(Object.entries(PLANS).map(([k, v]) => [k, v.name]), who, k => { who = k; union = 0; draw(); });
      row.classList.add("plan-names"); [...row.children].forEach((b, i) => b.prepend(emblem(Object.values(PLANS)[i].icon)));
      names.replaceChildren(row);
      picks.replaceChildren(segment(Object.keys(p.maps).map(k => [k, MAPS[k]]), map, k => { map = k; draw(); }));
      [img.width, img.height] = who === "kaliganj" ? [1708, 2100] : [2200, 1500];
      img.src = BASE + `${who}-${map}.webp`; img.alt = `${MAPS[map]} of ${p.name} Upazila`;
      zoom.setAttribute("aria-label", `Enlarge: ${img.alt}`);
      cap.textContent = p.maps[map];
      const kids = [el("div", "with-emblem", emblem(p.icon), el("div", "", el("h3", "", p.name + " Upazila"), el("p", "note", p.place))), figures(p.figures), el("p", "", p.say)];
      if(full){
        const bars = el("dl", "bars", ...p.condition.map(([n, v]) => { const i = el("i"); i.style.width = v + "%"; return el("div", v >= 50 ? "on" : "", el("dt", "", n), el("dd", "", i), el("dd", "", v ? v.toFixed(1) + "%" : "0%")); }));
        kids.push(el("div", "", el("h4", "", "Length in poor or critical condition"), bars), el("blockquote", "", "“" + p.vision + "”"));
        unions();
      }else{
        const a = el("a", "button primary", "Explore the three plans"); a.href = "Job/structure-plans.html";
        kids.push(el("div", "actions", a));
      }
      side.replaceChildren(...kids);
    }
    box.append(names, el("div", "plan", el("div", "", picks, zoom, cap), side));
    draw();
  });
  const v = document.getElementById("planViewer");
  if(v){ v.querySelector("button").addEventListener("click", () => v.close()); v.addEventListener("click", e => { if(e.target === v) v.close(); }); }
})();
