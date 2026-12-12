const UI = {
  ko: {
    navAbout: "소개", navProjects: "프로젝트", navExperience: "경력", navContact: "연락처",
    hello: "안녕하세요,", helloEnd: "입니다", ctaContact: "연락하기", ctaProjects: "프로젝트 보기",
    contactText: "함께 일하고 싶거나 궁금한 점이 있다면 편하게 연락 주세요!", now: "현재",
  },
  en: {
    navAbout: "About", navProjects: "Projects", navExperience: "Experience", navContact: "Contact",
    hello: "Hi, I'm", helloEnd: "", ctaContact: "Get in touch", ctaProjects: "See projects",
    contactText: "Want to work together or have a question? Feel free to reach out!", now: "Present",
  },
};

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function render(lang) {
  const t = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v[lang] ?? v.ko : v);
  document.documentElement.lang = lang;
  document.title = `${t(CONTENT.name)} — Portfolio`;
  localStorage.setItem("lang", lang);

  document.querySelectorAll("[data-i]").forEach((el) => (el.textContent = UI[lang][el.dataset.i]));
  document.querySelectorAll("[data-k]").forEach((el) => (el.textContent = t(CONTENT[el.dataset.k])));
  document.querySelectorAll("[data-l]").forEach((el) => el.classList.toggle("on", el.dataset.l === lang));

  $("#aboutText").innerHTML = t(CONTENT.about).map((p) => `<p>${esc(p)}</p>`).join("");
  $("#skills").innerHTML = CONTENT.skills.map((g) => `
    <div class="skill-group"><h3>${esc(t(g.group))}</h3>
      <div class="chips">${g.items.map((i) => `<span class="chip">${esc(i)}</span>`).join("")}</div>
    </div>`).join("");

  $("#projectList").innerHTML = CONTENT.projects.map((p) => `
    <div class="card reveal">
      <h3>${esc(t(p.title))}</h3>
      ${p.metric ? `<div class="metric">${esc(t(p.metric))}</div>` : ""}
      <p>${esc(t(p.desc))}</p>
      ${p.tags.length ? `<div class="tags">${p.tags.map((x) => `<span class="tag">${esc(x)}</span>`).join("")}</div>` : ""}
      ${p.links?.length ? `<div class="card-links">${p.links.map((l) =>
        `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(t(l.label))} ↗</a>`).join("")}</div>` : ""}
    </div>`).join("");

  $("#timeline").innerHTML = CONTENT.experience.map((e) => `
    <li class="reveal">
      <div class="period">${esc(e.period.replace("{now}", UI[lang].now))}</div>
      <h3>${esc(t(e.title))}</h3>
      <div class="org">${esc(t(e.org))}</div>
      <div class="desc">${esc(t(e.desc))}</div>
      ${e.items?.length ? `<ul class="exp-items">${e.items.map((i) =>
        `<li><span class="when">${esc(i.period.replace("{now}", UI[lang].now))}</span><span>${esc(i[lang] ?? i.ko)}${
          i.link ? ` <a class="item-link" href="${esc(i.link)}" target="_blank" rel="noopener">↗</a>` : ""}</span></li>`).join("")}</ul>` : ""}
    </li>`).join("");

  $("#stats").innerHTML = (CONTENT.stats || []).map((x) =>
    `<div class="stat"><strong>${esc(x.value)}</strong><span>${esc(t(x.label))}</span></div>`).join("");

  $("#mail").hidden = !CONTENT.email;
  $("#mail").href = `mailto:${CONTENT.email}`;
  $("#mail").textContent = `✉️ ${CONTENT.email}`;
  $("#links").innerHTML = CONTENT.links.map((l) =>
    `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("");

  observe();
}

let io;
function observe() {
  io?.disconnect();
  io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.12 });
  document.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el));
}

// Profile photo with initials fallback
const img = $("#photo");
$("#initials").textContent = CONTENT.initials;
img.onerror = () => img.remove();
img.src = CONTENT.photo + "?v=" + Date.now();

$("#year").textContent = new Date().getFullYear();

let lang = localStorage.getItem("lang") || (navigator.language.startsWith("ko") ? "ko" : "en");
$("#langBtn").addEventListener("click", () => render((lang = lang === "ko" ? "en" : "ko")));
render(lang);

// Dark mode
const themeBtn = $("#themeBtn");
const metaTheme = document.querySelector('meta[name="theme-color"]');
function applyTheme(t, save) {
  document.documentElement.dataset.theme = t;
  themeBtn.textContent = t === "dark" ? "☀️" : "🌙";
  metaTheme.content = t === "dark" ? "#0e1116" : "#ffffff";
  if (save) localStorage.setItem("theme", t);
}
applyTheme(document.documentElement.dataset.theme, false);
themeBtn.addEventListener("click", () =>
  applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark", true));
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
  if (!localStorage.getItem("theme")) applyTheme(e.matches ? "dark" : "light", false);
});
