/* =====================================================
   HERO: Kaliganj growing from 2004 to 2034.
   Draws js/kaliganj.js as a 3D town across the whole first screen with plain WebGL2 (no library).
   Pale land fades out around it as a backdrop, and the ground lifts under the mouse.
   Without WebGL2 the picture inside .town-fallback stays visible.
   ===================================================== */
(() => {
  const stage = document.getElementById("town");
  const canvas = document.getElementById("townCanvas");
  const slider = document.getElementById("townYear");
  const play = document.getElementById("townPlay");
  const label = document.getElementById("townLabel");
  const tip = document.getElementById("townTip");
  if(!stage || !canvas || !window.KALIGANJ) return;

  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Areas corrected for map error, from Table 4 and Table 6 of the final manuscript */
  const NOTES = [
    { from: 2004, big: "1.54 km²", text: "built-up land in 2004, a small core beside the Chitra River" },
    { from: 2005, big: "", text: "New houses fill the gaps between old ones" },
    { from: 2014, big: "2.06 km²", text: "built-up land in 2014, reaching out along the main road" },
    { from: 2015, big: "", text: "Most new building stays within 50 metres of existing houses" },
    { from: 2024, big: "3.03 km²", text: "built-up land in 2024, almost double the 2004 area" },
    { from: 2025, big: "", text: "From here on it is a forecast, learned from past growth" },
    { from: 2034, big: "+1.10 km²", text: "more built-up land by 2034, if recent growth continues" }
  ];
  let year = +slider.value;

  function writeNote(){
    const note = NOTES.filter(n => year >= n.from).pop();
    label.querySelector("b").textContent = Math.round(year);
    label.querySelector("strong").textContent = note.big;
    label.querySelector("span").textContent = note.text;
    slider.style.setProperty("--fill", (year - 2004) / 30 * 100 + "%");
    slider.setAttribute("aria-valuetext", Math.round(year) + ". " + note.big + " " + note.text);
  }

  const gl = canvas.getContext("webgl2", { antialias: true, alpha: true, premultipliedAlpha: true });
  let draw = () => {};

  if(gl){
    /* ---------- Data: one instance per cell ---------- */
    const { w, h, d } = KALIGANJ;
    const raw = Uint8Array.from(atob(d), c => c.charCodeAt(0));
    const cell = (x, y) => (x < 0 || y < 0 || x >= w || y >= h) ? null : raw.subarray((y * w + x) * 3, (y * w + x) * 3 + 3);
    const land = [], built = [];
    for(let y = 0; y < h; y++) for(let x = 0; x < w; x++){
      const c = cell(x, y);
      if(!c[0]) continue;
      const f = [c[1] >> 4, c[1] & 15, c[2] >> 4, c[2] & 15].map(v => v / 15);
      land.push(x - w / 2, y - h / 2, c[0], 0, 0, 0, 0);
      if(Math.max(...f) > .08) built.push(x - w / 2, y - h / 2, 9, ...f);
    }

    /* Backdrop: plain fields around the study area, not mapped land */
    const fields = [];
    for(let y = -170; y < 170; y += 2) for(let x = -250; x < 250; x += 2) fields.push(x + .5, y + .5, 10, 0, 0, 0, 0);

    const VS = `#version 300 es
    layout(location=0) in vec3 p; layout(location=1) in vec3 n;
    layout(location=2) in vec3 c; layout(location=3) in vec4 f;
    uniform mat4 vp; uniform vec4 mixw; uniform float grow; uniform vec3 pal[6]; uniform vec3 cursor; uniform float haze;
    out vec3 col; out float solid;
    float rnd(vec2 v){ return fract(sin(dot(v, vec2(12.99,78.23))) * 43758.5); }
    void main(){
      float r = rnd(c.xy); vec3 q; vec3 k; solid = 1.;
      float away = length(c.xy), rise = smoothstep(0., 1., grow * 3.4 - away / 75.);
      vec2 near = c.xy - cursor.xy;
      float lift = cursor.z * exp(-dot(near, near) / 90.) * 5.;
      if(c.z > 9.5){
        q = vec3(c.x + (p.x - .5) * 2.02, -1.2, c.y + (p.z - .5) * 2.02);
        float patch_ = rnd(floor(c.xy / 14.) + 3.);
        k = mix(pal[2], pal[3], patch_ > .62 ? .45 : .08) * (.95 + .07 * r);
        solid = haze * rise * (1. - smoothstep(.35, 1., length(c.xy / vec2(235., 165.))));
      } else if(c.z > 8.){
        float a = dot(f, mixw) * rise;
        float s = a < .06 ? 0. : .5 + .45 * a;
        q = vec3(c.x + (p.x - .5) * s, p.y * a * (5. + 6. * r), c.y + (p.z - .5) * s);
        k = mix(pal[0], pal[1], p.y * (.55 + .45 * a));
      } else {
        float deep = c.z > 2.5 && c.z < 3.5 ? -.5 : 0.;
        q = vec3(c.x + (p.x - .5) * 1.01, p.y > .5 ? deep : -3., c.y + (p.z - .5) * 1.01);
        k = c.z < 1.5 ? pal[2] : c.z < 2.5 ? pal[3] : c.z < 3.5 ? pal[4] : pal[5];
        k *= .93 + .12 * r;
        if(p.y < .5) k *= .74;
      }
      q.y += lift;
      float light = .78 + .24 * max(0., dot(n, normalize(vec3(-.5,.9,.35))));
      col = k * light; gl_Position = vp * vec4(q, 1.);
    }`;
    const FS = `#version 300 es
    precision mediump float; in vec3 col; in float solid; out vec4 o; void main(){ if(solid < .01) discard; o = vec4(col * solid, solid); }`;
    const prog = gl.createProgram();
    [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]].forEach(([type, src]) => {
      const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(prog, s);
    });
    gl.linkProgram(prog);

    if(gl.getProgramParameter(prog, gl.LINK_STATUS)){
      stage.classList.add("has-3d");
      gl.useProgram(prog);
      const U = name => gl.getUniformLocation(prog, name);
      const uVP = U("vp"), uMix = U("mixw"), uGrow = U("grow"), uPal = U("pal"), uCursor = U("cursor"), uHaze = U("haze");

      /* Colours come from the --t- variables in home.css */
      const colours = () => {
        const css = getComputedStyle(document.documentElement);
        const hex = name => { const h = css.getPropertyValue("--t-" + name).trim(); return [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255); };
        gl.uniform3fv(uPal, ["built", "top", "farm", "trees", "water", "bare"].flatMap(hex)); gl.uniform1f(uHaze, parseFloat(css.getPropertyValue("--t-haze")));
      };
      colours();

      /* Unit box without its floor: top first, so the land can draw only what shows */
      const box = [];
      const face = (n, a, b, c, e) => [a, b, c, a, c, e].forEach(v => box.push(...v, ...n));
      face([0,1,0], [0,1,0], [0,1,1], [1,1,1], [1,1,0]);
      face([0,0,1], [0,0,1], [1,0,1], [1,1,1], [0,1,1]);
      face([0,0,-1], [1,0,0], [0,0,0], [0,1,0], [1,1,0]);
      face([1,0,0], [1,0,1], [1,0,0], [1,1,0], [1,1,1]);
      face([-1,0,0], [0,0,0], [0,0,1], [0,1,1], [0,1,0]);
      const boxBuffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, boxBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(box), gl.STATIC_DRAW);

      const makeSet = data => {
        const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
        gl.bindBuffer(gl.ARRAY_BUFFER, boxBuffer);
        gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0);
        gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12);
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
        gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 3, gl.FLOAT, false, 28, 0); gl.vertexAttribDivisor(2, 1);
        gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3, 4, gl.FLOAT, false, 28, 12); gl.vertexAttribDivisor(3, 1);
        return { vao, count: data.length / 7 };
      };
      const landSet = makeSet(land), builtSet = makeSet(built), fieldSet = makeSet(fields);
      gl.enable(gl.DEPTH_TEST);

      /* ---------- Camera ---------- */
      let sway = 0, yaw = -.5, pitch = .6, zoom = 1, grow = calm ? 1 : 0, tilt = 0, lift = 0, spot = [0, 0], over = false;
      let shiftX = 0, shiftY = 0;
      const actions = document.querySelector(".hero .actions"), panel = document.getElementById("townControls");
      let eye = [0,0,0], right = [1,0,0], up = [0,1,0], fwd = [0,0,-1], tan = .3, aspect = 1;

      function camera(){
        aspect = canvas.width / canvas.height;
        tan = Math.tan(.29);
        /* Wide screens: town to the right of the name. Narrow screens: town under it. */
        const wide = innerWidth > 900;
        shiftX = wide ? .34 : 0; shiftY = wide ? .2 : 1 - (actions.getBoundingClientRect().bottom + panel.getBoundingClientRect().top - 2 * canvas.getBoundingClientRect().top) / canvas.clientHeight;
        const dist = (wide ? Math.max(64 / tan, 112 / (tan * aspect)) : 88 / (tan * aspect)) / zoom;
        const angle = Math.min(1.45, pitch + tilt);
        const cp = Math.cos(angle), sp = Math.sin(angle), cy = Math.cos(yaw), sy = Math.sin(yaw);
        eye = [sy * cp * dist, sp * dist, cy * cp * dist];
        fwd = [-sy * cp, -sp, -cy * cp]; right = [cy, 0, -sy];
        up = [-sy * sp, cp, -cy * sp];
        const dot = v => -(v[0]*eye[0] + v[1]*eye[1] + v[2]*eye[2]);
        const N = 20, F = dist * 3, A = 1 / (tan * aspect), B = 1 / tan, C = (F + N) / (N - F), D = 2 * F * N / (N - F);
        const r = right, u = up, b = fwd.map(v => -v);
        const tz = dot(b);
        const m = new Float32Array([
          A*r[0], B*u[0], C*b[0], -b[0],  A*r[1], B*u[1], C*b[1], -b[1],  A*r[2], B*u[2], C*b[2], -b[2],
          A*dot(r), B*dot(u), C*tz + D, -tz ]);
        for(let i = 0; i < 16; i += 4){ m[i] += shiftX * m[i + 3]; m[i + 1] += shiftY * m[i + 3]; }
        return m;
      }

      draw = () => {
        const dpr = Math.min(devicePixelRatio || 1, 2);
        const W = Math.round(canvas.clientWidth * dpr), H = Math.round(canvas.clientHeight * dpr);
        if(!W || !H) return;
        if(canvas.width !== W || canvas.height !== H){ canvas.width = W; canvas.height = H; }
        gl.viewport(0, 0, W, H);
        gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        gl.uniformMatrix4fv(uVP, false, camera());
        const t = (year - 2004) / 10, m = [0, 0, 0, 0], i = Math.min(2, Math.floor(t));
        m[i] = 1 - (t - i); m[i + 1] = t - i;
        gl.uniform4fv(uMix, m); gl.uniform1f(uGrow, grow); gl.uniform3f(uCursor, spot[0], spot[1], lift);
        [landSet, builtSet].forEach(s => { gl.bindVertexArray(s.vao); gl.drawArraysInstanced(gl.TRIANGLES, 0, 30, s.count); });
        gl.bindVertexArray(fieldSet.vao); gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, fieldSet.count);
      };

      /* ---------- Loop: runs only while something moves and the town is on screen ---------- */
      let visible = true, running = false, last = 0, spin = !calm, playing = false, dragging = null;
      const need = () => visible && !document.hidden && (playing || grow < 1 || (spin && !dragging) || Math.abs(lift - (over ? 1 : 0)) > .01);
      function frame(now){
        const dt = Math.min(.2, (now - last) / 1000); last = now;
        if(grow < 1) grow = Math.min(1, grow + dt / 2.2);
        lift += ((over ? 1 : 0) - lift) * Math.min(1, dt * 6);
        if(playing){
          year = Math.min(2034, year + dt * 5);
          slider.value = Math.round(year); writeNote();
          if(year >= 2034) setPlaying(false);
        }
        if(spin && !dragging) sway += dt; yaw = -.5 + .22 * Math.sin(sway * .28);
        draw();
        if(need()) requestAnimationFrame(frame); else running = false;
      }
      function wake(){
        if(running) return;
        if(need()){ running = true; last = performance.now(); requestAnimationFrame(frame); } else draw();
      }
      function setPlaying(on){
        playing = on;
        play.textContent = on ? "Pause" : year >= 2034 ? "Play again" : "Play growth";
        wake();
      }

      play.addEventListener("click", () => {
        if(!playing && year >= 2034) year = 2004;
        setPlaying(!playing);
      });
      slider.addEventListener("input", () => { year = +slider.value; if(playing) setPlaying(false); writeNote(); wake(); });

      canvas.addEventListener("pointerdown", e => {
        dragging = { x: e.clientX, y: e.clientY, yaw, pitch };
        canvas.setPointerCapture(e.pointerId); spin = false; tip.hidden = true; over = false;
      });
      canvas.addEventListener("pointermove", e => {
        if(dragging){
          yaw = dragging.yaw - (e.clientX - dragging.x) * .006;
          pitch = Math.max(.3, Math.min(1.45, dragging.pitch + (e.clientY - dragging.y) * .005));
          if(!running) requestAnimationFrame(draw);
          return;
        }
        if(e.pointerType === "mouse") inspect(e);
      });
      const drop = () => { dragging = null; };
      canvas.addEventListener("pointerup", drop);
      canvas.addEventListener("pointercancel", drop);
      canvas.addEventListener("pointerleave", () => { tip.hidden = true; over = false; wake(); });
      canvas.addEventListener("keydown", e => {
        const step = { ArrowLeft: [-.12, 0], ArrowRight: [.12, 0], ArrowUp: [0, .08], ArrowDown: [0, -.08] }[e.key];
        if(!step) return;
        e.preventDefault(); spin = false;
        yaw += step[0]; pitch = Math.max(.3, Math.min(1.45, pitch + step[1])); draw();
      });
      document.querySelectorAll("[data-zoom]").forEach(b => b.addEventListener("click", () => {
        zoom = Math.max(.8, Math.min(2.6, zoom * +b.dataset.zoom)); draw();
      }));

      /* What is under the mouse: shoot a ray at the ground */
      const NAMES = ["", "Farmland", "Trees and vegetation", "Water", "Bare land"];
      function inspect(e){
        const r = canvas.getBoundingClientRect();
        const nx = ((e.clientX - r.left) / r.width * 2 - 1 - shiftX) * tan * aspect, ny = (1 - (e.clientY - r.top) / r.height * 2 - shiftY) * tan;
        const ray = [0, 1, 2].map(i => fwd[i] + right[i] * nx + up[i] * ny);
        const s = -eye[1] / ray[1];
        if(!calm && s > 0){ spot = [eye[0] + ray[0] * s, eye[2] + ray[2] * s]; over = true; wake(); if(!running) requestAnimationFrame(draw); }
        const c = cell(Math.round(eye[0] + ray[0] * s + w / 2), Math.round(eye[2] + ray[2] * s + h / 2));
        if(!c || !c[0]){ tip.hidden = true; return; }
        const f = [c[1] >> 4, c[1] & 15, c[2] >> 4, c[2] & 15].map(v => v > 6);
        const first = f.indexOf(true);
        tip.textContent = first < 0 ? NAMES[c[0]] : first === 3 ? "Built up in the 2034 forecast" : "Built up by " + [2004, 2014, 2024][first];
        tip.style.left = Math.min(r.width - 230, e.clientX - r.left + 16) + "px";
        tip.style.top = e.clientY - r.top + 16 + "px";
        tip.hidden = false;
      }

      /* Scrolling away tips the town towards a flat map */
      if(!calm) addEventListener("scroll", () => {
        if(!visible) return;
        tilt = Math.min(1, scrollY / innerHeight) * .8;
        if(!running) requestAnimationFrame(draw);
      }, { passive: true });

      new MutationObserver(() => { colours(); if(!running) requestAnimationFrame(draw); }).observe(document.documentElement, { attributeFilter: ["data-theme"] });

      new IntersectionObserver(es => { visible = es[0].isIntersecting; wake(); }).observe(canvas);
      new ResizeObserver(() => draw()).observe(canvas);
      document.addEventListener("visibilitychange", wake);
      canvas.addEventListener("webglcontextlost", () => stage.classList.remove("has-3d"));

      /* Open on 2004 and let the town grow once by itself */
      if(calm) wake(); else { year = 2004; slider.value = 2004; setTimeout(() => setPlaying(true), 900); }
      wake();
    }
  }
  if(!stage.classList.contains("has-3d")) document.getElementById("townControls").hidden = true;
  writeNote();
})();
