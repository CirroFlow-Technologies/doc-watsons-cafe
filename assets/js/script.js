(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- nav ---- */
  const bar = $(".site-nav"), tog = $("#nav-toggle"), panel = $("#mobile-menu");
  const chrome = () => document.documentElement.style.setProperty("--nav-chrome", $(".nav-inner").offsetHeight + "px");
  const setMenu = open => {
    chrome();
    panel.classList.toggle("open", open);
    tog.setAttribute("aria-expanded", open);
    document.body.classList.toggle("menu-open", open);
  };
  if (bar) {
    chrome();
    addEventListener("resize", chrome);
    tog.addEventListener("click", () => setMenu(!panel.classList.contains("open")));
    panel.addEventListener("click", e => e.target.closest("a") && setMenu(false));
    addEventListener("keydown", e => { if (e.key === "Escape" && panel.classList.contains("open")) { setMenu(false); tog.focus(); } });
    const onScroll = () => bar.classList.toggle("scrolled", scrollY > 90);
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }

  /* ---- open or closed, right now, in Amherst ---- */
  const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const clock = h => (h % 12 || 12) + (h < 12 ? "am" : "pm");
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "long", hour: "numeric", minute: "numeric", hourCycle: "h23" }).formatToParts(new Date()).map(x => [x.type, x.value]));
  const day = DAYS.indexOf(p.weekday), now = +p.hour + p.minute / 60, today = BIZ.hours[day];
  $$("[data-status]").forEach(el => {
    let msg;
    if (today && now >= today[0] && now < today[1]) { el.classList.add("open"); msg = `Open now until ${clock(today[1])}`; }
    else if (today && now < today[0]) msg = `Closed now. We open today at ${clock(today[0])}`;
    else { let n = 1; while (!BIZ.hours[(day + n) % 7]) n++; const d = (day + n) % 7; msg = `Closed now. We open ${n === 1 ? "tomorrow" : DAYS[d]} at ${clock(BIZ.hours[d][0])}`; }
    el.innerHTML = `<span class="dot"></span><span>${msg}</span>`;
  });
  const row = $(`[data-day="${day}"]`); if (row) row.classList.add("today");

  /* ---- neon switch ---- */
  const neon = $(".neon-btn");
  if (neon) neon.addEventListener("click", () => {
    const off = $(".wall").classList.toggle("off");
    neon.setAttribute("aria-label", off ? "Turn the neon sign on" : "Turn the neon sign off");
    neon.title = off ? "Turn it back on" : "Flip the switch";
  });

  /* ---- mood jar: every drink and price is from the café's own menu ---- */
  const MOODS = {
    sleepy:  ["Energizing", "$9.65", "Cold brew, banana, almond milk, peanut butter powder, reishi and honey. Coffee that drinks like breakfast.", "#B98A5E", "#F2C230"],
    sunny:   ["Sunset Glow", "$9.65", "Organic lemonade, strawberries, pineapple, coconut water and honey. Basically July.", "#F4775C", "#F2C230"],
    dreamy:  ["Blue Majik", "$10.15", "Blue spirulina, pineapple, banana, coconut and vanilla. Yes, it really is that blue.", "#5BB9DC", "#7A58C4"],
    fresh:   ["Green Glow", "$7.00", "Kale, spinach, apple, lime, ginger and honey, pressed fresh with a little jalapeño.", "#5DA637", "#35B729"],
    sore:    ["Post Work Out", "$10.15", "Chocolate protein, peanut butter powder, banana, maca, honey and almond milk.", "#8A5A3C", "#35B729"],
    treat:   ["Coco Cacao", "$10.50", "Cacao, coconut flakes, chocolate protein, vanilla, honey and almond milk. Dessert, with a straw.", "#5B3524", "#E9577F"]
  };
  const jar = $(".jar"), out = $("#mood-out");
  if (jar) {
    const show = k => {
      const [n, price, d, c, s] = MOODS[k];
      out.innerHTML = `<h3>${n}</h3><p>${d}</p><a class="btn" href="${BIZ.order}" target="_blank" rel="noopener noreferrer">Order it, ${price}</a>`;
      jar.style.setProperty("--drink", c); jar.style.setProperty("--straw", s);
    };
    $$(".mood-opts button").forEach(b => b.addEventListener("click", () => {
      $$(".mood-opts button").forEach(x => x.setAttribute("aria-pressed", x === b));
      if (calm) return show(b.dataset.mood);
      jar.classList.add("pour");
      setTimeout(() => { show(b.dataset.mood); jar.classList.remove("pour"); }, 290);
    }));
    show("sunny");
  }

  /* ---- ivy, like the stuff on the ceiling beams ---- */
  const vine = el => {
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const W = Math.max(el.offsetWidth, 320), tones = ["#3F8B3B", "#2C6E31", "#5AA24A", "#23592A"];
    const leaf = (x, y, r, s) => `<path transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r | 0}) scale(${s.toFixed(2)})" fill="${tones[rnd() * 4 | 0]}" d="M0 0C-9 3-12 11-8 17-5 17-3 19 0 25 3 19 5 17 8 17 12 11 9 3 0 0Z"/>`;
    let h = "";
    for (let x = -10; x < W + 20; x += 15) h += leaf(x, -6 + rnd() * 8, rnd() * 110 - 55, .8 + rnd() * .5);
    for (let x = 14; x < W; x += 46 + rnd() * 74) {
      const len = 30 + rnd() * 108; let g = `<path d="M${x} 0q${6 - rnd() * 12} ${len / 2} 0 ${len}" stroke="#2C6E31" stroke-width="1.6" fill="none"/>`;
      for (let y = 8, i = 0; y < len; y += 12 + rnd() * 5, i++) g += leaf(x, y, (i % 2 ? 58 : -58) + rnd() * 20 - 10, .5 + rnd() * .28);
      h += `<g class="strand" style="animation-delay:-${(rnd() * 5).toFixed(1)}s">${g}${leaf(x, len - 2, 0, .6)}</g>`;
    }
    el.innerHTML = `<svg width="${W}" height="170" viewBox="0 0 ${W} 170" preserveAspectRatio="xMinYMin slice">${h}</svg>`;
  };
  const vines = $$("[data-vine]"); vines.forEach(vine);
  let lastW = innerWidth; addEventListener("resize", () => { if (Math.abs(innerWidth - lastW) > 60) { lastW = innerWidth; vines.forEach(vine); } });

  /* ---- menu: highlight the section you are reading ---- */
  const chips = $$(".chips a");
  if (chips.length) {
    const spy = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      chips.forEach(c => { const on = c.hash === "#" + e.target.id; c.classList.toggle("on", on); if (on) c.parentElement.scrollTo({ left: c.offsetLeft - 140, behavior: calm ? "auto" : "smooth" }); });
    }), { rootMargin: "-30% 0px -60% 0px" });
    $$(".menu-sec").forEach(s => spy.observe(s));
  }

  /* ---- the bowl on the menu page turns as you scroll ---- */
  const bowl = $("#bowl");
  if (bowl && !calm) addEventListener("scroll", () => { if (scrollY < 900) bowl.style.setProperty("--turn", 62 + scrollY * .09 + "deg"); }, { passive: true });

  /* ---- scroll reveal ---- */
  if (!calm && "IntersectionObserver" in window) {
    const groups = [[".rule-list li,.rules-grid>.frame-sc,.club-grid>*,.story-grid>*,.split>*,.pic,.visit-grid>*,.gwall-head,.food-head,.mood-grid>*", "reveal"], [".dish", "reveal-fade"]];
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12, rootMargin: "0px 0px -30px 0px" });
    groups.forEach(([sel, cls]) => $$(sel).forEach(el => {
      const i = [...el.parentElement.children].indexOf(el);
      el.classList.add(cls); el.style.transitionDelay = Math.min(i, 5) * 70 + "ms";
      // once shown, drop the stagger so hover effects are instant
      el.addEventListener("transitionend", () => { if (el.classList.contains("in")) el.style.transitionDelay = ""; }, { once: true });
      io.observe(el);
    }));
  }
})();
