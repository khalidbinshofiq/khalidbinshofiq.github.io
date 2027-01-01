/* Drone mapping: how 586 drone photos became a DSM, a DTM and an orthophoto in Agisoft Metashape.
   Every number is read from the Metashape screenshots. Pictures are in home/drone/. */
(() => {
  const BASE = new URL("drone/", document.currentScript.src).href;
  const box = document.getElementById("droneSteps"), stage = document.getElementById("drone3d");
  if(!box) return;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const el = (tag, cls, ...kids) => { const e = document.createElement(tag); if(cls) e.className = cls; e.append(...kids); return e; };
  const button = (cls, text, act) => { const b = el("button", cls, text); b.type = "button"; b.addEventListener("click", act); return b; };
  const src = name => BASE + name + ".webp";

  /* A view: [button name, file, width, height, sentence, extras]. "with" adds a second picture to slide over. */
  const cloud = { with: ["cloud-colour", "Point cloud"] };
  const heights = (low, mid, high) => ({ ramp: [[low, 0], [mid, 50], [high, 100]] });
  const STEPS = [
    { name: "Camera positions", thumb: "cameras-side",
      text: "The drone crossed the area in parallel lines and took photos along the way. Each blue rectangle is one photo, placed where it was taken. The black lines show which way the camera faced.",
      figures: [["586", "drone photos, all of them aligned"], ["5", "markers placed in the photos"]],
      views: [["From the side", "cameras-side", 820, 400, "The photos hang above the ground like a sheet."], ["From above", "cameras-top", 876, 564, "The flight lines run up and down, and shorten along the slanted edge."]] },
    { name: "Tie points", thumb: "tie-points",
      text: "Metashape looks for the same corner, roof edge or road mark in overlapping photos. Each match becomes a tie point, and together they fix where every photo was taken.",
      figures: [["16,501,852", "tie points kept, of 18,214,888 found"], ["3.5", "photos see each point, on average"]],
      views: [["Tie points", "tie-points", 1076, 584, "Aligned at the highest accuracy setting."]] },
    { name: "Point cloud", thumb: "cloud-colour",
      text: "With the photos in place, Metashape measures depth in each one and fills the gaps between tie points. The result is a dense cloud where every point has a position and a color.",
      figures: [["260,735,291", "points in this cloud"], ["586", "depth maps, high quality"]],
      views: [["Point cloud", "cloud-colour", 1176, 584, "White gaps are mostly water, where photos have little to match."], ["Point cloud solid", "cloud-solid", 1176, 584, "One color for every point, so only the shape is left."], ["Close up", "close-up", 1450, 660, "From rooftop height you can see the single points."]] },
    { name: "3D views", thumb: "view-south",
      text: "The cloud is a real 3D object, so it can be checked from every side. Walk around it to see the tall blocks at the edges and the low, green middle.",
      turn: true,
      views: [["South", "view-south", 1360, 440, "Looking north. The low houses are in front."], ["West", "view-west", 1054, 520, "Looking east, over the apartment blocks."], ["North", "view-north", 1280, 320, "Looking south, over the trees and the pond."], ["East", "view-east", 1250, 350, "Looking west, with the tallest row on the left."]] },
    { name: "Point cloud checks", thumb: "cloud-confidence",
      text: "Before any map is made, the cloud is colored by what each point is, how high it is and how well it was measured. Slide between the photo colors and each check.",
      views: [["Classes", "cloud-classes", 1176, 584, "Brown points are ground. These bare spots are what the terrain model starts from.", { ...cloud, key: [["#6f5638", "Ground"], ["#dcdcdc", "Everything else"]] }],
        ["Elevation", "cloud-elevation", 1176, 584, "Height of each point. Tall buildings and big trees are red.", { ...cloud, ...heights("2.73 m", "15.4 m", "28.1 m") }],
        ["Height above ground", "cloud-height", 1176, 584, "The same points measured from the ground below them. The raised field in the north turns blue, because it is high land and not a building.", { ...cloud, ...heights("−1.58 m", "10.5 m", "22.5 m") }],
        ["Confidence", "cloud-confidence", 1176, 584, "Blue points were seen in many photos. Red ones were seen in few, mainly around water and along building edges.", { ...cloud, flip: true, ramp: [["1", 0], ["5", 48], ["10", 75], ["100", 100]] }]] },
    { name: "DSM", title: "Digital surface model (DSM)", thumb: "dsm",
      text: "The DSM is the height of whatever the drone sees first: roofs, tree tops, roads and water.",
      figures: [["5.62 cm", "on the ground per pixel"], ["−5.37 to 48.8 m", "range of the height scale"]],
      views: [["DSM", "dsm", 1020, 580, "Slide to see which roofs and trees stand highest.", { with: ["orthophoto", "Orthophoto"], scale: true, ...heights("−5.37 m", "21.7 m", "48.8 m") }]] },
    { name: "DTM", title: "Digital terrain model (DTM)", thumb: "dtm",
      text: "The DTM is the bare ground. Only the ground points are used, and the land under buildings and trees is filled in between them. Roads, the canal and the raised land in the north become clear.",
      figures: [["5.62 cm", "on the ground per pixel"], ["−5.15 to 11.4 m", "range of the height scale"]],
      views: [["DTM", "dtm", 1020, 580, "Slide to take the buildings and trees away. The two maps use different height scales.", { with: ["dsm", "DSM"], scale: true, ...heights("−5.15 m", "3.14 m", "11.4 m") }]] },
    { name: "Orthophoto", thumb: "orthophoto",
      text: "Last, the photos are corrected for height and camera tilt and joined into one image. Every spot is seen from straight above, so distances and areas can be measured on it like a map.",
      figures: [["2.81 cm", "on the ground per pixel"], ["42,390 × 23,654", "pixels in the full image"]],
      views: [["Orthophoto", "orthophoto", 1020, 580, "Select the picture to enlarge it.", { scale: true }]] }
  ];

  /* ---------- Steps ---------- */
  let step = 0, view = 0, timer = 0;
  const rail = el("div", "dr-rail"), panel = el("div", "dr-step"), show = el("div", "dr-show"), side = el("div", "dr-side");
  rail.setAttribute("role", "tablist"); rail.setAttribute("aria-label", "Steps from drone photos to maps");
  panel.setAttribute("role", "tabpanel"); panel.id = "dronePanel";
  panel.append(show, side);
  const tabs = STEPS.map((s, i) => {
    const pic = el("img"); pic.src = src("thumbs/" + s.thumb); pic.alt = ""; pic.width = 320; pic.height = 180; pic.loading = "lazy";
    const b = button("", "", () => { stop(); go(i); });
    b.append(pic, el("b", "", "Step " + (i + 1)), el("strong", "", s.name));
    b.setAttribute("role", "tab"); b.setAttribute("aria-controls", "dronePanel"); b.id = "droneTab" + i;
    rail.append(b); return b;
  });
  rail.addEventListener("keydown", e => {
    const to = { ArrowRight: step + 1, ArrowLeft: step - 1, Home: 0, End: STEPS.length - 1 }[e.key];
    if(to === undefined || !STEPS[to]) return;
    e.preventDefault(); stop(); go(to); tabs[to].focus({ preventScroll: true });
  });
  const picture = (file, w, h, alt) => { const i = el("img"); i.src = src(file); i.width = w; i.height = h; i.alt = alt; i.draggable = false; i.style.setProperty("--shape", w + "/" + h); return i; };

  function enlarge(file, title){
    const v = document.getElementById("planViewer"), big = new Image(), body = v.querySelector(".viewer-body");
    big.src = src(file); big.alt = title; body.className = "viewer-body";
    big.addEventListener("click", () => body.classList.toggle("zoomed"));
    body.replaceChildren(big); v.querySelector("h2").textContent = title; v.showModal();
  }
  function swipe(w, h, [under, underName], over, overName){
    const s = el("div", "swipe"), top = picture(over, w, h, overName), range = el("input");
    top.className = "over";
    /* the new layer sits on the right, so the picture being covered is on the left */
    const left = picture(under, w, h, underName); left.className = "over";
    top.className = "";
    Object.assign(range, { type: "range", min: 0, max: 100, value: 50 });
    range.setAttribute("aria-label", `Slide between ${underName} and ${overName}`);
    s.style.setProperty("--p", "50%");
    range.addEventListener("input", () => { stop(); s.style.setProperty("--p", range.value + "%"); });
    s.append(top, left, el("span", "swipe-label left", underName), el("span", "swipe-label right", overName), range);
    return s;
  }
  function draw(){
    const s = STEPS[step], [name, file, w, h, say, more = {}] = s.views[view];
    const kids = [];
    if(s.views.length > 1){
      const seg = el("div", "segment", ...s.views.map((v, i) => {
        const b = button("", v[0], () => { stop(); view = i; draw(); show.querySelectorAll(".segment button")[i].focus({ preventScroll: true }); });
        b.setAttribute("aria-pressed", i === view); return b;
      }));
      kids.push(seg);
    }
    if(more.with) kids.push(swipe(w, h, more.with, file, name));
    else{
      const b = button("dr-plain", "", () => { stop(); enlarge(file, s.turn ? "View from the " + name.toLowerCase() : name); });
      b.setAttribute("aria-label", "Enlarge: " + name);
      const pic = picture(file, w, h, name); if(s.turn) pic.style.setProperty("--shape", "5/2");
      b.append(pic); kids.push(b);
    }
    const under = el("div", "dr-under");
    if(more.scale) under.append(el("div", "dr-scale", el("span", "", "110 m")));
    if(more.ramp) under.append(el("div", "dr-ramp" + (more.flip ? " flip" : ""), el("i"), el("p", "", ...more.ramp.map(([t, x]) => { const l = el("span", "", t); l.style.left = x + "%"; return l; }))));
    if(more.key) under.append(el("ul", "key", ...more.key.map(([c, t]) => { const i = el("i"); i.style.background = c; return el("li", "", i, t); })));
    if(under.childNodes.length) kids.push(under);
    const cap = el("p", "readout", say); cap.setAttribute("aria-live", timer ? "off" : "polite");
    kids.push(cap);
    show.replaceChildren(...kids);
  }
  function go(i){
    step = i; view = 0;
    const s = STEPS[i], last = i === STEPS.length - 1;
    tabs.forEach((t, k) => { t.setAttribute("aria-selected", k === i); t.tabIndex = k === i ? 0 : -1; t.classList.toggle("past", k < i); });
    panel.setAttribute("aria-labelledby", tabs[i].id);
    const t = tabs[i]; if(rail.scrollWidth > rail.clientWidth) rail.scrollTo({ left: t.offsetLeft - rail.offsetLeft - 20, behavior: calm ? "auto" : "smooth" });
    draw();
    const prev = button("button", "Back", () => { stop(); go(step - 1); refocus(0); });
    const next = last ? button("button primary", "See it in 3D", () => { stop(); stage.scrollIntoView({ behavior: calm ? "auto" : "smooth" }); }) : button("button primary", "Next step", () => { stop(); go(step + 1); refocus(1); });
    prev.disabled = !i; prev.hidden = !i;
    const run = button("button", timer ? "Pause" : "Play all", () => timer ? stop() : start());
    run.id = "dronePlay";
    side.replaceChildren(el("h3", "", s.title || s.name), el("p", "", s.text),
      ...(s.figures ? [el("div", "figures", ...s.figures.map(([a, b]) => el("div", "", el("strong", "", a), el("span", "", b))))] : []),
      el("div", "actions", prev, next, run));
    const after = STEPS[i + 1]; if(after && near) new Image().src = src(after.views[0][1]);
  }
  const refocus = n => { const b = side.querySelectorAll(".actions .button"); (b[n].hidden ? b[1] : b[n]).focus({ preventScroll: true }); };
  function start(){
    if(step === STEPS.length - 1 && view === STEPS[step].views.length - 1) step = -1;
    timer = setInterval(tick, 3200);
    if(step < 0) go(0);
    document.getElementById("dronePlay").textContent = "Pause";
  }
  function tick(){
    if(document.hidden) return;
    if(view < STEPS[step].views.length - 1){ view++; draw(); }
    else if(step < STEPS.length - 1){ const had = document.activeElement?.id === "dronePlay"; go(step + 1); if(had) document.getElementById("dronePlay").focus({ preventScroll: true }); }
    else stop();
  }
  function stop(){ if(!timer) return; clearInterval(timer); timer = 0; const b = document.getElementById("dronePlay"); if(b) b.textContent = "Play all"; }

  /* Nothing loads until the section is close to the screen */
  let near = false;
  box.append(rail, panel);
  const watch = (node, margin, act) => new IntersectionObserver((list, o) => { if(list.some(x => x.isIntersecting)){ o.disconnect(); act(); } }, { rootMargin: margin }).observe(node);
  watch(box, "900px", () => { near = true; go(0); });

  /* ---------- 3D view: the DSM sinks into the DTM ---------- */
  if(!stage) return;
  watch(stage, "600px", () => town3d().catch(() => { stage.hidden = true; }));

  async function town3d(){
    const canvas = stage.querySelector("canvas"), slider = stage.querySelector("input"), play = stage.querySelector("[data-play]");
    const gl = canvas.getContext("webgl2", { antialias: true, alpha: true });
    if(!gl) throw 0;
    const load = async name => { const i = new Image(); i.src = BASE + name; await i.decode(); return i; };
    const [map, ...skins] = await Promise.all(["heights.png", "drape.webp", "drape-dsm.webp", "drape-dtm.webp"].map(load));
    const W = map.width, H = map.height, flat = el("canvas"); flat.width = W; flat.height = H;
    const c2 = flat.getContext("2d", { willReadFrequently: true }); c2.drawImage(map, 0, 0);
    const px = c2.getImageData(0, 0, W, H).data, high = new Float32Array(W * H * 2), index = [], skip = innerWidth < 900 ? 2 : 1;
    /* one unit is one picture pixel; 90 pixels are 110 m, for the ground and for heights alike.
       red = DSM (6 m offset, 55 m over 255 steps), green = DTM (18 steps per metre), blue = inside the map */
    for(let i = 0; i < W * H; i++){ high[i * 2] = px[i * 4] / 255 * 55 - 6; high[i * 2 + 1] = px[i * 4 + 1] / 18; }
    const inside = i => px[i * 4 + 2] > 127;
    for(let y = 0; y < H - skip; y += skip) for(let x = 0; x < W - skip; x += skip){
      const a = y * W + x, b = a + skip, c = a + W * skip, d = c + skip;
      if(inside(a) && inside(b) && inside(c) && inside(d)) index.push(a, c, b, b, c, d);
    }
    const VS = `#version 300 es
    precision highp float; precision highp sampler2D;
    uniform sampler2D high; uniform mat4 vp; uniform vec2 size; uniform float ground, shade;
    out vec2 uv; out float light;
    float z(ivec2 p){ vec2 h = texelFetch(high, clamp(p, ivec2(0), ivec2(size) - 1), 0).rg; return mix(h.r, h.g, ground) * ${(90 / 110).toFixed(4)}; }
    void main(){
      ivec2 p = ivec2(gl_VertexID % int(size.x), gl_VertexID / int(size.x));
      vec3 n = normalize(vec3(z(p - ivec2(1,0)) - z(p + ivec2(1,0)), 2., z(p - ivec2(0,1)) - z(p + ivec2(0,1))));
      light = mix(1., .62 + .5 * max(0., dot(n, normalize(vec3(-.55,.8,-.35)))), shade);
      uv = (vec2(p) + .5) / size;
      gl_Position = vp * vec4(float(p.x) - size.x / 2., z(p) - 5., float(p.y) - size.y / 2., 1.);
      gl_Position.y += .14 * gl_Position.w;
    }`;
    const FS = `#version 300 es
    precision mediump float; uniform sampler2D skin; in vec2 uv; in float light; out vec4 o;
    void main(){ o = vec4(texture(skin, uv).rgb * light, 1.); }`;
    const prog = gl.createProgram();
    [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]].forEach(([type, code]) => { const s = gl.createShader(type); gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(prog, s); });
    gl.linkProgram(prog);
    if(!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw 0;
    gl.useProgram(prog);
    const U = Object.fromEntries(["high", "vp", "size", "ground", "shade", "skin"].map(n => [n, gl.getUniformLocation(prog, n)]));
    gl.bindVertexArray(gl.createVertexArray());
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(index), gl.STATIC_DRAW);
    const texture = (filter, put) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); put();
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t; };
    gl.activeTexture(gl.TEXTURE1);
    texture(gl.NEAREST, () => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG32F, W, H, 0, gl.RG, gl.FLOAT, high));
    gl.activeTexture(gl.TEXTURE0);
    const coats = skins.map(i => texture(gl.LINEAR, () => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, i)));
    gl.uniform1i(U.high, 1); gl.uniform1i(U.skin, 0); gl.uniform2f(U.size, W, H);
    gl.enable(gl.DEPTH_TEST);

    let yaw = -.35, pitch = .66, zoom = 1, ground = 0, coat = 0, drag = null, aim = null, queued = false, last = 0;
    function camera(aspect){
      const tan = Math.tan(.27), dist = Math.max(285 / tan, 525 / (tan * aspect)) / zoom;
      const cp = Math.cos(pitch), sp = Math.sin(pitch), cy = Math.cos(yaw), sy = Math.sin(yaw);
      const eye = [sy * cp * dist, sp * dist, cy * cp * dist], r = [cy, 0, -sy], u = [-sy * sp, cp, -cy * sp], b = [sy * cp, sp, cy * cp];
      const dot = v => -(v[0] * eye[0] + v[1] * eye[1] + v[2] * eye[2]);
      const N = dist * .2, F = dist * 2.5, A = 1 / (tan * aspect), B = 1 / tan, C = (F + N) / (N - F), D = 2 * F * N / (N - F);
      return new Float32Array([A*r[0], B*u[0], C*b[0], -b[0], A*r[1], B*u[1], C*b[1], -b[1], A*r[2], B*u[2], C*b[2], -b[2], A*dot(r), B*dot(u), C*dot(b) + D, -dot(b)]);
    }
    function paint(now){
      queued = false;
      const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
      if(aim !== null){
        ground = aim > ground ? Math.min(aim, ground + dt / 2.6) : Math.max(aim, ground - dt / 2.6);
        slider.value = Math.round(ground * 100);
        if(ground === aim) aim = null;
        label();
      }
      const dpr = Math.min(devicePixelRatio || 1, 2), w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr);
      if(!w || !h) return;
      if(canvas.width !== w || canvas.height !== h){ canvas.width = w; canvas.height = h; }
      gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniformMatrix4fv(U.vp, false, camera(w / h)); gl.uniform1f(U.ground, ground); gl.uniform1f(U.shade, coat ? .35 : 1);
      gl.bindTexture(gl.TEXTURE_2D, coats[coat]);
      gl.drawElements(gl.TRIANGLES, index.length, gl.UNSIGNED_INT, 0);
      if(aim !== null) redraw();
    }
    const redraw = () => { if(!queued){ queued = true; requestAnimationFrame(paint); } };
    const label = () => { play.textContent = aim !== null ? "Pause" : ground > .5 ? "Raise the buildings" : "Remove the buildings"; slider.setAttribute("aria-valuetext", `${Math.round(ground * 100)}% of the way from surface to bare ground`); };
    play.addEventListener("click", () => { if(aim !== null) aim = null; else { aim = ground > .5 ? 0 : 1; if(calm){ ground = aim; aim = null; slider.value = ground * 100; } } label(); last = performance.now(); redraw(); });
    slider.addEventListener("input", () => { aim = null; ground = slider.value / 100; label(); redraw(); });
    const coatButtons = [...stage.querySelectorAll("[data-coat]")];
    coatButtons.forEach(b => b.addEventListener("click", () => { coat = +b.dataset.coat; coatButtons.forEach(x => x.setAttribute("aria-pressed", x === b)); redraw(); }));
    stage.querySelectorAll("[data-near]").forEach(b => b.addEventListener("click", () => { zoom = Math.max(.8, Math.min(5, zoom * b.dataset.near)); redraw(); }));
    const tilt = p => { pitch = Math.max(.2, Math.min(1.5, p)); };
    canvas.addEventListener("pointerdown", e => { drag = { x: e.clientX, y: e.clientY, yaw, pitch }; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener("pointermove", e => { if(!drag) return; yaw = drag.yaw - (e.clientX - drag.x) * .006; tilt(drag.pitch + (e.clientY - drag.y) * .005); redraw(); });
    ["pointerup", "pointercancel"].forEach(n => canvas.addEventListener(n, () => { drag = null; }));
    canvas.addEventListener("keydown", e => {
      const k = { ArrowLeft: [-.12, 0], ArrowRight: [.12, 0], ArrowUp: [0, .08], ArrowDown: [0, -.08] }[e.key];
      if(!k) return; e.preventDefault(); yaw += k[0]; tilt(pitch + k[1]); redraw();
    });
    canvas.addEventListener("webglcontextlost", () => { stage.hidden = true; });
    new ResizeObserver(redraw).observe(canvas);
    label(); redraw();
  }
})();
