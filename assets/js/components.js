/* Shared blocks: edit nav, footer, hours and links HERE, once, for every page. */
const BUILDER_URL = "https://www.cirroflowtech.com/";
const BIZ = {
  name: "Doc Watson's Café",
  phone: "(440) 634-1420",
  tel: "tel:+14406341420",
  email: "DWcafe@docwatsoninc.com",
  street: "166 Park Ave",
  city: "Amherst, OH 44001",
  order: "https://order.toasttab.com/online/doc-watsons-market",
  ig: "https://www.instagram.com/docwatsonscafe/",
  fb: "https://www.facebook.com/docwatsonscafe/",
  directions: "https://www.google.com/maps/dir/?api=1&destination=Doc+Watson%27s+Cafe+166+Park+Ave+Amherst+OH+44001",
  // index = day of week (0 = Sunday), 24h clock, Eastern time. null = closed.
  hours: [null, [10, 16], [8, 16], [8, 16], [8, 16], [8, 16], [8, 16]]
};

const LINKS = [["index.html", "Home"], ["menu.html", "Menu"], ["story.html", "Our story"], ["index.html#club", "Coffee club"], ["visit.html", "Visit"]];
const here = location.pathname.split("/").pop().replace(/\.html$/, "") || "index";
const cur = h => (h.replace(".html", "") === here ? ' aria-current="page"' : "");
const ext = 'target="_blank" rel="noopener noreferrer"';

const NAV = `
<header class="site-nav">
  <div class="wrap nav-inner">
    <a class="sign" href="index.html" aria-label="Doc Watson's Café, home"><img src="assets/images/logo.png" alt="" width="520" height="520"></a>
    <nav aria-label="Main" class="nav-links-wrap" style="margin-left:auto"><ul class="nav-links">${LINKS.map(l => `<li><a href="${l[0]}"${cur(l[0])}>${l[1]}</a></li>`).join("")}</ul></nav>
    <a class="btn" href="${BIZ.order}" ${ext}>Order online</a>
    <button class="hamburger" id="nav-toggle" aria-label="Menu" aria-expanded="false" aria-controls="mobile-menu"><span></span><span></span><span></span></button>
  </div>
  <nav class="mobile-menu" id="mobile-menu" aria-label="Mobile">
    ${LINKS.map(l => `<a href="${l[0]}"${cur(l[0])}>${l[1]}</a>`).join("")}
    <a class="btn" href="${BIZ.order}" ${ext}>Order online</a>
  </nav>
</header>`;

const ICON = {
  ig: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.500v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.500v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.500v-9A3.5 3.5 0 0 0 16.5 4h-9ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.3-3.500a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.400Z"/></svg>',
  fb: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 22v-8h2.700l.5-3.300h-3.200V8.600c0-1 .4-1.7 1.8-1.700h1.600V4c-.3 0-1.3-.2-2.4-.2-2.6 0-4.2 1.5-4.2 4.300v2.600H7.500V14h2.800v8h3.200Z"/></svg>'
};

const FOOTER = `
<footer class="site-footer">
  <div class="vine" data-vine aria-hidden="true"></div>
  <div class="wrap">
    <div class="foot-grid">
      <div>
        <img class="foot-logo" src="assets/images/logo.png" alt="Doc Watson's Café" width="520" height="520" loading="lazy">
        <p>Organic food, fresh juice and mold-free coffee in Amherst, Ohio. Healthy made simple.</p>
        <div class="social">
          <a href="${BIZ.ig}" ${ext} aria-label="Instagram">${ICON.ig}</a>
          <a href="${BIZ.fb}" ${ext} aria-label="Facebook">${ICON.fb}</a>
        </div>
      </div>
      <div>
        <h2>Find us</h2>
        <address>${BIZ.street}<br>${BIZ.city}</address>
        <ul class="foot-links">
          <li><a href="${BIZ.directions}" ${ext}>Get directions</a></li>
          <li><a href="${BIZ.tel}">${BIZ.phone}</a></li>
          <li><a href="mailto:${BIZ.email}">${BIZ.email}</a></li>
        </ul>
      </div>
      <div>
        <h2>Hours</h2>
        <p>Monday 10am to 4pm<br>Tuesday to Saturday 8am to 4pm<br>Sunday closed</p>
        <ul class="foot-links">
          <li><a href="menu.html">See the menu</a></li>
          <li><a href="${BIZ.order}" ${ext}>Order online</a></li>
        </ul>
      </div>
    </div>
    <div class="foot-end">
      <p>&copy; ${new Date().getFullYear()} ${BIZ.name}. <a href="privacy.html">Privacy</a></p>
      <p class="credit"><a href="${BUILDER_URL}" ${ext}>Website by CirroFlow Technologies, LLC</a></p>
    </div>
  </div>
</footer>`;

const MOBILE_CTA = `
<div class="mobile-cta">
  <a class="btn btn-ghost" href="${BIZ.tel}">Call</a>
  <a class="btn" href="${BIZ.order}" ${ext}>Order online</a>
</div>`;

const MAP = `<iframe src="https://www.google.com/maps?q=Doc+Watson%27s+Cafe,+166+Park+Ave,+Amherst,+OH+44001&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Map to Doc Watson's Café, 166 Park Ave, Amherst, Ohio" allowfullscreen></iframe>`;

[["nav-ph", NAV], ["footer-ph", FOOTER], ["cta-ph", MOBILE_CTA], ["map-ph", MAP]].forEach(([id, html]) => {
  const el = document.getElementById(id);
  if (el) el.innerHTML = html;
});
