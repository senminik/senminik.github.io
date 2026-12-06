/* ===== Şen Minik – shared script (header, footer, language, product cards) ===== */
let lang = localStorage.getItem("lang") || "tr";            // Turkish is default
const t = k => (I18N[lang] && I18N[lang][k]) || k;
const waLink = msg => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
const page = location.pathname.split("/").pop() || "index.html";

/* SVG icons */
const ICON = {
  ig:'<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6"/></svg>',
  fb:'<svg viewBox="0 0 24 24"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/></svg>',
  wa:'<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.200-1.200l-.3-.2-3 .8.8-2.900-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.100l-.8 1c-.1.200-.3.200-.5.100-1.300-.6-2.200-1.200-3-2.600-.2-.4.200-.4.600-1.200.1-.2 0-.3 0-.5l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.100-.7.300-.7.700-1 1.500-.9 2.400.3 1.400 1.100 2.600 2.200 3.600 1.700 1.500 3.200 2 4.300 2.200.9.100 1.900-.4 2.300-1.200.1-.3.100-.7 0-.8-.1-.1-.3-.2-.5-.3z"/></svg>'
};

/* Header + footer (same on every page) */
function renderChrome(){
  const links = [["index.html","nav.home"],["catalog.html","nav.catalog"],["reviews.html","nav.reviews"],["about.html","nav.about"]];
  document.getElementById("site-header").className = "site-header";
  document.getElementById("site-header").innerHTML = `
  <div class="container nav">
    <a href="index.html" class="logo">Şen <span>Minik</span></a>
    <nav class="menu" id="menu">
      ${links.map(([h,k])=>`<a href="${h}" class="${page===h?"active":""}" data-i18n="${k}"></a>`).join("")}
      <div class="lang">${["tr","ru","en"].map(l=>`<button data-lang="${l}" class="${l===lang?"on":""}">${l.toUpperCase()}</button>`).join("")}</div>
    </nav>
    <button class="burger" id="burger" aria-label="Menu">☰</button>
  </div>`;
  document.getElementById("site-footer").innerHTML = `
  <div class="container">
    <div class="foot-grid">
      <div><div class="logo">Şen <span>Minik</span></div><p data-i18n="foot.text"></p></div>
      <div class="social">
        <a href="${SITE.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${ICON.ig}</a>
        <a href="${SITE.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${ICON.fb}</a>
        <a class="wa-link" target="_blank" rel="noopener" aria-label="WhatsApp">${ICON.wa}</a>
      </div>
    </div>
    <div class="copy">© ${new Date().getFullYear()} Şen Minik, Mersin. <span data-i18n="foot.rights"></span></div>
  </div>`;
  const fl = document.createElement("a");               // floating WhatsApp button
  fl.className = "wa-float wa-link"; fl.target = "_blank"; fl.rel = "noopener";
  fl.setAttribute("aria-label","WhatsApp"); fl.innerHTML = ICON.wa;
  document.body.appendChild(fl);

  document.getElementById("burger").onclick = () => document.getElementById("menu").classList.toggle("open");
  document.querySelectorAll("[data-lang]").forEach(b => b.onclick = () => setLang(b.dataset.lang));
}

/* Product card – supports multiple images (2nd image appears on hover) */
function productCard(p){
  const imgs = p.images.map((src,i)=>`<img src="${src}" alt="${p.name[lang]}" class="${i===1?"second":""}" loading="lazy" onerror="this.remove()">`).join("");
  return `<a class="card" href="product.html?id=${p.id}">
    <div class="card-img">${imgs}</div>
    <h3>${p.name[lang]}</h3>
    <div class="meta">${p.sizes.join(" · ")}</div>
    <div class="price">${p.price.toLocaleString(lang==="en"?"en-US":lang)} ${SITE.currency}</div>
  </a>`;
}

/* Fill all dynamic parts */
function render(){
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
  document.querySelectorAll(".wa-link, #cta-wa").forEach(a => a.href = waLink(t("wa.msg")));
  document.querySelectorAll("[data-lang]").forEach(b => b.classList.toggle("on", b.dataset.lang===lang));
  const f = document.getElementById("featured");
  if (f) f.innerHTML = PRODUCTS.filter(p=>p.featured).map(productCard).join("");
  const r = document.getElementById("reviews");
  if (r) r.innerHTML = REVIEWS.map(v=>`<div class="review"><div class="stars">★★★★★</div><p>“${v.text[lang]}”</p><b>${v.name}</b><small>${v.city}</small></div>`).join("");
}
function setLang(l){ lang = l; localStorage.setItem("lang",l); render(); }

renderChrome(); render();
