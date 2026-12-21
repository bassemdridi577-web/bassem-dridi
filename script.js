const extra = {
  fr: { headline: "Des applications qui font tourner l'entreprise.", flow: ["Applications de gestion métier (GPAO, GMAO, etc.)", "Configuration réseau entre machines : collecte des données dans mes applications et tableaux de bord", "Support technique et administration des serveurs"], code: "Code source", demo: "Voir la démo" },
  en: { headline: "Apps that keep a business running.", flow: ["Business management apps (GPAO, GMAO, etc.)", "Network configuration between machines to collect data into my apps and build dashboards", "Technical support and server administration"], code: "Source code", demo: "Live demo" }
};
const $ = id => document.getElementById(id);
const link = (url, label) => url ? `<a href="${url}" target="_blank" rel="noopener">${label}</a>` : "";

function render(lang) {
  const d = portfolioData[lang], x = extra[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => el.innerHTML = portfolioData.translations[lang][el.dataset.i18n]);
  document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  $("headline").textContent = x.headline;
  $("desc").textContent = d.personal.description;
  $("flow").innerHTML = x.flow.map(s => `<li>${s}</li>`).join("");
  $("list").innerHTML = Object.values(d.projects).flat().map(p => `
    <article>
      <h3>${p.title}</h3>
      <div><p>${p.description}</p><p class="tech">${p.technologies.join(" · ")}</p>
      <p class="links">${link(p.demo, x.demo)}${link(p.github, x.code)}</p></div>
      ${p.image && !p.image.startsWith("data:") ? `<img src="${p.image}" alt="${p.title}">` : ""}
    </article>`).join("");
  $("skillList").innerHTML = d.skills.map(s => `<div><dt>${s.name}</dt><dd>${s.description}</dd></div>`).join("");
  $("bio").innerHTML = d.about.paragraphs.map(p => `<p>${p}</p>`).join("");
  $("contactText").textContent = d.contact.text;
  const me = d.personal;
  $("links").innerHTML = `<a href="mailto:${me.email}">${me.email}</a><a href="tel:${me.phone}">${me.phone}</a>${link(me.linkedin, "LinkedIn")}${link(me.github, "GitHub")}`;
}

let lang = "fr";
try { if (localStorage.getItem("portfolio_lang") === "en") lang = "en"; } catch {}
document.querySelectorAll("[data-lang]").forEach(b => b.addEventListener("click", () => {
  render(b.dataset.lang);
  try { localStorage.setItem("portfolio_lang", b.dataset.lang); } catch {}
}));
$("year").textContent = new Date().getFullYear();
render(lang);

// Loading screen
const start = performance.now();
(function tick(now) {
  const p = Math.max(0, Math.min((now - start) / 1600, 1));
  $("count").textContent = Math.round(p * 100);
  if (p < 1) requestAnimationFrame(tick);
  else $("loader").classList.add("done");
})(start);

// Reveal on scroll
const seen = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("show"); seen.unobserve(e.target); }
}), { threshold: 0.1 });
function reveal() {
  document.querySelectorAll("h2, article, dl > div, .stack li, .about").forEach(el => {
    el.classList.add("reveal");
    seen.observe(el);
  });
}
reveal();
document.querySelectorAll("[data-lang]").forEach(b => b.addEventListener("click", reveal));
