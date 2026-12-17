/* Holiday trim: string lights under the awning and a little snow.
   Self-contained. Switches itself off when December 31, 2026 ends in Amherst.
   To remove it early, delete this file's <script> tag from each page. */
(() => {
  const ENDS = Date.parse("2027-01-01T00:00:00-05:00");
  if (Date.now() >= ENDS) return;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const css = document.createElement("style");
  css.textContent = `
.hl-lights{position:relative;z-index:3;height:0;pointer-events:none}
.hl-lights svg{position:absolute;left:0;top:-13px;width:100%;height:52px;overflow:hidden;display:block}
.hl-lights .b{animation:hl-tw 4.2s ease-in-out infinite alternate}
.hl-snow{position:absolute;inset:0;overflow:hidden;pointer-events:none}
.hl-snow i{position:absolute;top:0;height:100%;animation:hl-fall linear infinite}
.hl-snow b{display:block;border-radius:50%;background:#fff;animation:hl-sway 4s ease-in-out infinite alternate}
.hl-snow svg{display:block;stroke:#fff;stroke-width:1.6;stroke-linecap:round;fill:none;animation:hl-sway 6s ease-in-out infinite alternate}
.page-head,.site-footer{isolation:isolate}
.page-head{position:relative}
.page-head>.hl-snow,.site-footer>.hl-snow{z-index:-1}
@keyframes hl-tw{0%,35%{opacity:1}100%{opacity:.5}}
@keyframes hl-fall{from{transform:translateY(-8%)}to{transform:translateY(104%)}}
@keyframes hl-sway{from{transform:translateX(-10px) rotate(-20deg)}to{transform:translateX(14px) rotate(40deg)}}
@media (prefers-reduced-motion:reduce){.hl-lights .b{animation:none}}
@media print{.hl-lights,.hl-snow{display:none}}`;
  document.head.append(css);

  /* ---- lights ---- */
  const awning = document.querySelector(".awning");
  if (awning) {
    const box = document.createElement("div");
    box.className = "hl-lights";
    box.setAttribute("aria-hidden", "true");
    awning.after(box);
    const COLORS = ["#FFD35C", "#E5484D", "#FFF3CF", "#35B729"], SPAN = 176, SAG = 24;
    const draw = () => {
      let wire = "M0 5", bulbs = "", n = 0;
      for (let x = 0; x < box.clientWidth; x += SPAN) {
        wire += `Q${x + SPAN / 2} ${5 + SAG} ${x + SPAN} 5`;
        for (const t of [.125, .375, .625, .875]) {
          const c = COLORS[n % 4], bx = x + SPAN * t, by = 5 + 2 * t * (1 - t) * SAG;
          bulbs += `<g class="b" style="animation-delay:${-(n * 1.7 % 8.4).toFixed(1)}s"><circle cx="${bx}" cy="${by + 9}" r="12" fill="${c}" opacity=".24"/><path d="M${bx} ${by + 3}c4.6 2.6 4.6 8.600 0 13c-4.600-4.400-4.600-10.400 0-13z" fill="${c}"/><rect x="${bx - 2.2}" y="${by - 1}" width="4.400" height="5" rx="1" fill="#12331B"/></g>`;
          n++;
        }
      }
      box.innerHTML = `<svg><path d="${wire}" fill="none" stroke="#12331B" stroke-width="1.8"/>${bulbs}</svg>`;
    };
    draw();
    let w = box.clientWidth;
    addEventListener("resize", () => { if (box.clientWidth !== w) { w = box.clientWidth; draw(); } });
  }

  /* ---- snow ---- */
  if (calm) return;
  const FLAKE = `<path d="M10 1v18M2.200 5.500l15.600 9M17.800 5.500l-15.600 9M7.500 2.500L10 5l2.500-2.500M7.500 17.500L10 15l2.500 2.500"/>`;
  document.querySelectorAll(".wall,.page-head,.site-footer").forEach(el => {
    const snow = document.createElement("div");
    snow.className = "hl-snow";
    snow.setAttribute("aria-hidden", "true");
    const count = innerWidth < 700 ? 12 : 24;
    for (let k = 0; k < count; k++) {
      const r = Math.random, secs = 11 + r() * 11, big = k % 4 === 0, size = big ? 12 + r() * 7 : 3 + r() * 4;
      snow.insertAdjacentHTML("beforeend", `<i style="left:${((k + r()) / count * 98).toFixed(1)}%;opacity:${(.45 + r() * .4).toFixed(2)};animation-duration:${secs.toFixed(1)}s;animation-delay:${(-r() * secs).toFixed(1)}s">${big ? `<svg viewBox="0 0 20 20" width="${size.toFixed(0)}" height="${size.toFixed(0)}">${FLAKE}</svg>` : `<b style="width:${size.toFixed(1)}px;height:${size.toFixed(1)}px"></b>`}</i>`);
    }
    el.append(snow);
  });
})();
