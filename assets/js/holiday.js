/* Holiday trim: string lights under the awning, a little snow, and an elf
   who wanders past the café wall every so often.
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
.hl-elf{position:absolute;left:0;bottom:calc(var(--sc) + 1px);width:clamp(54px,5.4vw,78px);pointer-events:none;animation:hl-walk linear both}
.hl-elf.back{animation-direction:reverse}.hl-elf.back svg{scale:-1 1}
.hl-elf svg{display:block;width:100%;overflow:visible;animation:hl-bob .3s ease-in-out infinite alternate}
.hl-elf .l1,.hl-elf .l2{transform-origin:31px 56px;animation:hl-leg .6s ease-in-out infinite alternate}
.hl-elf .l2{animation-delay:-.6s}
.hl-elf .tail{transform-origin:24px 18px;animation:hl-tail .6s ease-in-out infinite alternate}
@keyframes hl-walk{from{transform:translateX(-110px)}to{transform:translateX(calc(100vw + 30px))}}
@keyframes hl-bob{to{transform:translateY(-2px) rotate(1.5deg)}}
@keyframes hl-leg{from{transform:rotate(26deg)}to{transform:rotate(-28deg)}}
@keyframes hl-tail{from{transform:rotate(-8deg)}to{transform:rotate(12deg)}}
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

  /* ---- the elf, out for a stroll with his coffee ---- */
  const wall = document.querySelector(".wall");
  if (!wall) return;
  const LEG = '<path d="M31 56v14" stroke="#fff" stroke-width="6"/><path d="M31 58v12" stroke="#E5484D" stroke-width="6" stroke-dasharray="3 3"/><path d="M27 69h9c5 0 8-1 8-5 3 5 0 10-6 10H27z" fill="#1E6B2C"/>';
  const ELF = `<svg viewBox="0 0 70 78"><g class="l2">${LEG}</g>
<path d="M25 40L14 49" stroke="#2A9A22" stroke-width="6" stroke-linecap="round"/><circle cx="13" cy="50" r="3.500" fill="#F3C9A2"/>
<g class="l1">${LEG}</g>
<path d="M24 36h14l5 20-4-2-4 4-4-4-4 4-4-4-4 2z" fill="#35B729"/><path d="M21.500 48h20" stroke="#12331B" stroke-width="3"/><rect x="30" y="46" width="5" height="4" fill="#FFD35C"/>
<path d="M36 40l14 3" stroke="#2A9A22" stroke-width="6" stroke-linecap="round"/>
<path d="M49 33h11l-1.500 14h-8z" fill="#fff"/><path d="M49.600 38h9.800l-.500 5h-8.800z" fill="#35B729"/><rect x="48" y="31" width="13" height="3" rx="1" fill="#12331B"/><circle cx="50" cy="43" r="3.500" fill="#F3C9A2"/>
<circle cx="33" cy="26" r="11" fill="#F3C9A2"/><path d="M27 25L15 20l8 11z" fill="#F3C9A2"/><circle cx="38" cy="25" r="1.700" fill="#12331B"/><path d="M35 31q4 2.500 6.500-.500" stroke="#12331B" stroke-width="1.500" fill="none" stroke-linecap="round"/><circle cx="35" cy="29" r="2" fill="#E5484D" opacity=".4"/><circle cx="44" cy="27" r="2" fill="#EDB98D"/>
<g class="tail"><path d="M22 19C20 8 10 6 4 11c6-11 32-12 39 8z" fill="#E5484D"/><circle cx="4" cy="12" r="3.500" fill="#FFD35C"/></g><rect x="20" y="16" width="25" height="5.500" rx="2.700" fill="#fff"/></svg>`;
  const between = (a, b) => a + Math.random() * (b - a);
  const later = (a, b) => setTimeout(stroll, between(a, b) * 1000);
  function stroll() {
    /* wait until someone is actually looking at the wall */
    if (document.hidden || wall.getBoundingClientRect().bottom < 80) return later(4, 9);
    const elf = document.createElement("div");
    elf.className = Math.random() < .5 ? "hl-elf" : "hl-elf back";
    elf.setAttribute("aria-hidden", "true");
    elf.style.animationDuration = ((innerWidth + 140) / between(80, 115)).toFixed(1) + "s";
    elf.innerHTML = ELF;
    elf.addEventListener("animationend", e => { if (e.target === elf) { elf.remove(); later(15, 45); } });
    wall.append(elf);
  }
  later(4, 10);
})();
