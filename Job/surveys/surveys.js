/* Data and controls for the three surveys in Job/sh.html.
   The figures come from the transport survey reports of Kaliganj, Dumki and Fakirhat. */
(() => {
  "use strict";
  const DATA = {kaliganj: {purpose: [["Work", 41.7], ["Going home", 38.7], ["Shopping", 5.3], ["Social", 4.1], ["Education", 2.8], ["Medical care", 2.2], ["Other", 4.8], ["No reply", 0.3]],
      mile: [["Auto-rickshaw or auto-van", 35.2, 56.2], ["Walking", 50.7, 11.5], ["Easy bike, CNG, tempo or Mahindra", 6.3, 13.9], ["Motorcycle", 2.5, 3.9], ["Boat", 1.6, 2.3], ["Other", 3.7, 12.1]],
      bad: [["Bus station condition", 43.7], ["Comfort", 39.7], ["Fares", 34.6], ["Cleanliness", 29.7], ["Safety", 27.2], ["Availability of buses", 25.2], ["Suitability for women, children and older people", 23.9], ["Punctuality", 23.0], ["Staff behaviour", 19.4]],
      park: [["Moutala", [81, 81, 81, 64, 77, 87, 97, 84, 88, 53, 56, 57, 66, 54, 68, 58, 87, 65, 58, 48, 70, 59, 55, 58, 48, 28, 21, 27]], ["Kaliganj Filling Station", [22, 27, 49, 41, 52, 38, 44, 44, 48, 54, 54, 48, 49, 37, 45, 51, 61, 59, 52, 55, 47, 52, 48, 46, 45, 43, 43, 34]]],
      own: [["Krishnanagar", 97.3], ["Dakkhin Sreepur", 87.5], ["Moutala", 86.7], ["Kushlia", 84.2], ["Bishnupur", 83.9], ["Mathureshpur", 83.8], ["Nalta", 83.7], ["Champaphul", 83.3], ["Tarali", 80.0], ["Ratanpur", 73.5], ["Bharashimla", 62.9], ["Dhalbaria", 43.3]]},
    dumki: {mix: [["Auto-rickshaw or auto-van", 28.2], ["Motorcycle", 22.3], ["Bicycle", 18.9], ["Tempo, leguna or maxi", 10.1], ["CNG", 7.5], ["Rickshaw or van", 5.5], ["Large bus", 1.8], ["Light truck", 1.8], ["Everything else", 3.9]],
      purpose: [["Work", 51.7], ["Going home", 29.7], ["Medical care", 4.4], ["Education", 4.3], ["Social", 3.7], ["Shopping", 1.4], ["Other", 4.8]],
      mile: [["Walking", 62.3, 43.2], ["Auto-rickshaw", 32.3, 47.3], ["Rickshaw", 3.2, 2.8], ["Boat", 0.0, 2.2], ["Motorcycle", 0.8, 0.6], ["Other", 1.4, 3.9]],
      bad: [["Bus station condition", 60.2], ["Suitability for women, children and older people", 57.2], ["Punctuality", 53.7], ["Comfort", 51.5], ["Fares", 42.8], ["Cleanliness", 41.1], ["Availability of buses", 40.3], ["Staff behaviour", 36.3], ["Safety", 33.6]],
      park: [["University Square", [60, 72, 95, 99, 122, 119, 146, 135, 143, 143, 143, 148, 145, 117, 127, 121, 103, 90, 109, 130, 159, 179, 211, 173, 178, 164, 181, 153, 138, 123, 118, 88]], ["Notun Bazar", [4, 14, 16, 34, 40, 44, 48, 55, 79, 77, 117, 97, 72, 89, 65, 74, 27, 10, 20, 29, 28, 36, 32, 47, 30, 45, 44, 60, 49, 32, 29, 22]]],
      own: [["Pangashia", 18.4], ["Muradia", 16.9], ["Angaria", 14.5], ["Lebukhali", 11.3], ["Sreerampur", 7.9]]}};
  /* Share of non-motorised vehicles and motorcycles at each Kaliganj count point */
  DATA.kaliganj.mix = [["Tarali Bazar", 58, 36], ["Baliadanga Bazar", 58, 36], ["Nazimganj Bazar", 55, 33], ["Razapur Mosque", 53, 43], ["Kaliganj–Jhapali Road", 51, 36], ["Fultola Mor", 40, 46], ["Kalibari Mor, Nalta", 40, 43], ["Near Dudhli Notun Hat", 22, 57]];

  const CHARTS = {
    kaliganj: [
      ["mix", "Traffic mix", "Bicycles and vans lead in the bazaars", "Share of counted vehicles at the eight count points. Motorcycles take over only on the open road near Dudhli Notun Hat, where trips are longer.", ["Bicycles, rickshaws and vans", "Motorcycles"]],
      ["purpose", "Trip purpose", "Four trips in five are to work or back home", "Purpose of trips recorded in the roadside origin–destination interviews."],
      ["mile", "First and last mile", "People walk to their first vehicle and ride at the end", "How public transport passengers reach their first vehicle and complete the trip after the last one.", ["To the first vehicle", "After the last vehicle"]],
      ["bad", "Passenger complaints", "The bus station is the biggest complaint", "Share of public transport passengers who were unsatisfied or very unsatisfied with each part of the service."],
      ["park", "Parking by hour", "Moutala fills early and Kaliganj Filling Station in the afternoon", "Vehicles parked at the two survey places in each half hour. Move over the chart to read a time.", null, 7],
      ["own", "Vehicle ownership", "Dhalbaria has the fewest households with a vehicle", "Share of surveyed households that own at least one vehicle, by union."]
    ],
    dumki: [
      ["mix", "Traffic mix", "Small vehicles carry Dumki", "Share of all counted vehicles. Auto-rickshaws, motorcycles and bicycles make up nearly 70% of the traffic."],
      ["purpose", "Trip purpose", "Work is the reason for half of all trips", "Purpose of trips recorded in the roadside origin–destination interviews at University Square and Chargorobdi Ferry Ghat."],
      ["mile", "First and last mile", "Walking starts most public transport trips", "How public transport passengers reach their first vehicle and complete the trip after the last one.", ["To the first vehicle", "After the last vehicle"]],
      ["bad", "Passenger complaints", "Three in five passengers are unhappy with the bus station", "Share of public transport passengers who were unsatisfied or very unsatisfied with each part of the service."],
      ["park", "Parking by hour", "University Square is busiest after five in the afternoon", "Vehicles parked at the two survey places in each half hour. Notun Bazar peaks before noon. Move over the chart to read a time.", null, 6],
      ["own", "Vehicle ownership", "Few households own a vehicle", "Share of surveyed households that own at least one vehicle, by union. Most people depend on walking and shared transport."]
    ]
  };

  const MAPS = {
    kaliganj: [
      ["points", "Survey points", "Fourteen places across the upazila", "The points cover the upazila headquarters, growth centres, bazaars and the regional highway, so both town and village traffic were counted."],
      ["od", "Trips between unions", "Travel follows a few corridors", "Trips between unions gather on a small number of links. Kushlia recorded the most trips (1,106), followed by Tarali (841) and Mathureshpur (781)."],
      ["outside", "Trips outside", "Shyamnagar and Satkhira Sadar are the main links", "Outside the upazila, most trips go to these two neighbours. Khulna and Dhaka lead beyond the district."],
      ["routes", "Speed and delay routes", "Two routes from Kaliganj Filling Station", "Travel to Tarali Bazar was generally smooth. Towards Nalta, the longest delay was about 1 minute 38 seconds at Kalibari Mor."],
      ["schools", "Reach of schools", "Some settlements are over 2 km from a school", "Distance along the roads to the nearest education facility. Parts of Dhalbaria, Champaphul, Kushlia, northern Nalta and southern Ratanpur are the farthest."],
      ["markets", "Reach of markets", "Markets are less evenly spread than schools", "Places within 1 km of a hat or bazar are mainly along the regional, upazila and union roads."],
      ["urban", "Town and village areas", "One survey for two plans", "Four of the 14 points are in or at the edge of the urban area. The other ten cover rural bazaars, growth centres and roads."]
    ],
    dumki: [
      ["points", "Survey points", "Fifteen places on road and water", "The points include intersections, bazaars, the Pagla bus counter and the river ghats, because many trips in Dumki use both road and water."],
      ["od", "Trips between unions", "Lebukhali is the main hub", "Of 244 trips recorded between unions, Lebukhali had the most. It lies beside the N8 highway, where shops and transport gather."],
      ["routes", "Speed and delay routes", "Two routes, two conditions", "Cars between Pagla and Hazirhat mostly ran at 19–22 km/h, with delays of up to 95 seconds. The route from Moukaran to Rajakhali was faster and smoother."],
      ["ghats", "River ghats", "The river is part of the road network", "The survey visited the ghats at Patabunia, Muradia, Hazirhat and Boga. Boga handles boats, ferries and the launches to Dhaka."],
      ["schools", "Reach of schools", "Lebukhali travels farthest for education", "Average education trips range from 2.86 km in Angaria to 3.65 km in Lebukhali. The map shows distance along the roads."],
      ["markets", "Reach of markets", "Muradia is farthest from its markets", "Average market trips range from 2.23 km in Sreerampur to 3.59 km in Muradia."]
    ]
  };

  const PLACES = [["fakirhat", "Fakirhat"], ["kaliganj", "Kaliganj"], ["dumki", "Dumki"]];
  const COMPARE = [
    ["Difficulty crossing roads", [21.4, 44.6, 52.3], "Pedestrians who have problems crossing the road. Dumki has more than twice the share of Fakirhat."],
    ["Feel safe walking", [82.2, 92.7, 62.1], "Pedestrians who feel safe while walking. In Kaliganj most feel safe, yet many of them still find crossing difficult."],
    ["Want zebra crossings", [62.7, 63.3, 90.4], "Pedestrians who say zebra crossings are needed."],
    ["Want footpaths", [51.8, 57.9, 83.5], "Pedestrians who say footpaths are necessary."],
    ["Walk to the first vehicle", [51.6, 50.7, 62.3], "Public transport passengers who start the trip on foot."],
    ["No designated parking", [93.7, 98.7, 97.5], "Parking users who say there is no designated parking space. The answer is nearly the same in all three upazilas."],
    ["Satisfied with parking", [12.6, 52.6, 21.0], "Parking users who are satisfied with parking. Kaliganj users are the most satisfied, although almost none of them have a designated space."]
  ];

  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const picks = (host, names, choose) => {
    const buttons = names.map((name, i) => { const b = el("button", "", name); b.type = "button"; b.onclick = () => { buttons.forEach(x => x.setAttribute("aria-pressed", x === b)); choose(i); }; host.append(b); return b; });
    buttons[0].click();
  };
  const TWO = ["var(--c)", "#8a93c9"];
  const bar = (v, fill, max) => { const b = el("div", "bar"); b.style.setProperty("--v", v / max * 100); if (fill) b.style.setProperty("--fill", fill); return b; };
  const key = names => { const k = el("div", "key"); names.forEach((n, i) => { const s = el("span"), c = el("i"); c.style.setProperty("--fill", TWO[i]); s.append(c, n); k.append(s); }); return k; };

  function rows(list) {
    const max = Math.max(...list.flatMap(r => r.slice(1))) > 60 ? 100 : 65, box = el("div", "rows");
    list.forEach(([name, a, b]) => {
      const r = el("div", "row"), t = el("div", "track" + (b == null ? "" : " pair")); t.append(bar(a, TWO[0], max)); if (b != null) t.append(bar(b, TWO[1], max));
      const v = b == null ? el("b", "", a + "%") : el("div", "two"); if (b != null) v.append(el("span", "", a + "%"), el("span", "", b + "%"));
      r.append(el("span", "", name), t, v); box.append(r);
    });
    return box;
  }

  function lines(series, start) {
    const W = 960, H = 330, L = 44, R = 14, T = 14, B = 34, n = series[0][1].length, top = Math.ceil(Math.max(...series.flatMap(s => s[1])) / 50) * 50;
    const x = i => L + i * (W - L - R) / (n - 1), y = v => T + (H - T - B) * (1 - v / top);
    const time = i => { const m = (start * 60 + i * 30), h = Math.floor(m / 60); return `${(h + 11) % 12 + 1}:${m % 60 ? "30" : "00"} ${h < 12 ? "am" : "pm"}`; };
    let s = "";
    for (let v = 0; v <= top; v += 50) s += `<line class="grid" x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}"/><text x="${L - 8}" y="${y(v) + 5}" text-anchor="end">${v}</text>`;
    for (let i = 0; i < n; i += 4) s += `<text x="${x(i)}" y="${H - 8}" text-anchor="middle">${time(i).replace(":00", "")}</text>`;
    series.forEach(([, v], k) => s += `<path d="M${v.map((q, i) => x(i).toFixed(1) + " " + y(q).toFixed(1)).join("L")}" fill="none" style="stroke:${TWO[k]}" stroke-width="3" stroke-linejoin="round"/>`);
    const box = el("div", "line-chart"), out = el("output"); s += `<line class="cursor" y1="${T}" y2="${H - B}"/>` + series.map((_, k) => `<circle r="5" style="fill:${TWO[k]}"/>`).join("");
    box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${series.map(([name, v]) => `${name} peaks at ${Math.max(...v)} vehicles at ${time(v.indexOf(Math.max(...v)))}`).join(". ")}">${s}</svg>`;
    const svg = $("svg", box), at = i => { $(".cursor", svg).setAttribute("x1", x(i)); $(".cursor", svg).setAttribute("x2", x(i)); $$("circle", svg).forEach((c, k) => { c.setAttribute("cx", x(i)); c.setAttribute("cy", y(series[k][1][i])); }); out.textContent = `From ${time(i)}: ` + series.map(([name, v]) => `${name} ${v[i]}`).join(", "); };
    svg.addEventListener("pointermove", e => { const b = svg.getBoundingClientRect(); at(Math.max(0, Math.min(n - 1, Math.round(((e.clientX - b.left) / b.width * W - L) / (W - L - R) * (n - 1))))); });
    at(series[0][1].indexOf(Math.max(...series[0][1]))); box.append(out); return box;
  }

  $$("[data-charts]").forEach(host => {
    const place = host.dataset.charts, bar = el("div", "picks"), box = el("div", "chart"); host.append(bar, box);
    picks(bar, CHARTS[place].map(c => c[1]), i => {
      const [id, , title, lead, names, start] = CHARTS[place][i], v = DATA[place][id];
      box.replaceChildren(el("h3", "", title), el("p", "lead", lead)); if (id === "park") box.append(key(v.map(s => s[0])), lines(v, start)); else { if (names) box.append(key(names)); box.append(rows(v)); }
    });
  });

  $$("[data-maps]").forEach(host => {
    const place = host.dataset.maps, note = $(".map-note", host), img = $("img", host);
    picks($(".picks", host), MAPS[place].map(m => m[1]), i => { const [id, , title, text] = MAPS[place][i]; img.src = `surveys/${place}-${id}.webp`; img.alt = `${title}. Map of ${place[0].toUpperCase() + place.slice(1)} Upazila`; $("h3", note).textContent = title; $("p", note).textContent = text; });
  });

  picks($("#compare .picks"), COMPARE.map(c => c[0]), i => {
    const [, v, text] = COMPARE[i]; $("#compare .lead").textContent = text;
    $(".compare-out").replaceChildren(...PLACES.map(([id, name], k) => { const r = el("div", "row"), t = el("div", "track"); r.dataset.place = id; t.append(bar(v[k], null, 100)); r.append(el("span", "", name), t, el("b", "", v[k] + "%")); return r; }));
  });

  /* Upazila switch. The address keeps the choice, so sh.html#dumki opens Dumki directly. */
  const tabs = $$(".survey-pick button"), panels = $$(".survey-panel"), navs = $$(".section-nav [data-place]");
  const show = id => {
    tabs.forEach(t => { const on = t.dataset.place === id; t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1; });
    panels.forEach(p => p.hidden = p.id !== "survey-" + id); navs.forEach(n => n.hidden = n.dataset.place !== id);
  };
  tabs.forEach((t, i) => {
    t.onclick = () => { show(t.dataset.place); history.replaceState(null, "", "#" + t.dataset.place); };
    t.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); n.click(); } };
  });
  const fromAddress = () => {
    const id = location.hash.slice(1), target = id && document.getElementById(id), panel = target && target.closest(".survey-panel");
    if (PLACES.some(p => p[0] === id)) show(id); else if (panel) { show(panel.id.slice(7)); target.scrollIntoView(); } else if (!$(".survey-pick [aria-selected=true]")) show("fakirhat");
  };
  addEventListener("hashchange", fromAddress); fromAddress();
})();
