(function () {
  const S = window.SITE;
  const $ = (s) => document.querySelector(s);
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const pick = (v, lang) => (v && typeof v === "object" && !Array.isArray(v) ? v[lang] : v);
  const pad = (n) => String(n).padStart(2, "0");

  let lang = "de";
  try { lang = localStorage.getItem("lang") || (navigator.language || "de").slice(0, 2); } catch (e) {}
  if (lang !== "en") lang = "de";
  let activeCat = "all";
  let activeSkill = 0;

  function render() {
    const t = S.ui[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => { const v = t[el.dataset.i18n]; if (v) el.textContent = v; });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => { const v = t[el.dataset.i18nHtml]; if (v) el.innerHTML = v; });
    document.querySelectorAll(".lang [data-lang]").forEach((el) => el.classList.toggle("is-on", el.dataset.lang === lang));

    $("#heroMeta").innerHTML = S.meta[lang].map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
    $("#cardHighlights").innerHTML = S.cardHighlights[lang].map((h, i) => `<li><span>${pad(i + 1)}</span>${esc(h)}</li>`).join("");
    $("#cardStack").innerHTML = S.cardStack[lang].map((h) => `<li>${esc(h)}</li>`).join("");

    const tick = S.ticker.map((x) => `<span>${esc(x)}</span>`).join("");
    $("#ticker").innerHTML = tick + tick;

    $("#projects").innerHTML = S.projects.map((p, i) => `
      <article class="pcard">
        <div class="pcard__top"><span class="pcard__num">${pad(i + 1)}</span><span class="pcard__tag">${esc(pick(p.tag, lang))}</span></div>
        <h3>${esc(pick(p.title, lang))}</h3>
        <p>${esc(pick(p.text, lang))}</p>
        <ul class="chips">${p.chips.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
      </article>`).join("");

    $("#stats").innerHTML = S.stats.map((s) => `
      <div class="stat"><span class="stat__n">${esc(s.n)}</span><span class="stat__l">${esc(s[lang])}</span></div>`).join("");

    $("#timeline").innerHTML = S.experience.map((e, i) => `
      <li class="tl">
        <div class="tl__aside">
          <span class="tl__num">${pad(i + 1)}</span>
          <span class="tl__dates">${esc(lang === "en" ? e.datesEn : e.dates)}</span>
          ${e.current ? `<span class="badge">${esc(t["badge.current"])}</span>` : ""}
        </div>
        <div class="tl__body">
          <h3>${esc(pick(e.role, lang))}</h3>
          <p class="tl__org">${esc(e.org)}</p>
          <ul class="tl__list">${e.bullets[lang].map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
          <ul class="chips">${e.chips.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
        </div>
      </li>`).join("");

    $("#educationList").innerHTML = S.education.map((e, i) => `
      <article class="ecard">
        <div class="pcard__top"><span class="pcard__num">${pad(i + 1)}</span><span class="badge badge--muted">${esc(t["status.done"])}</span></div>
        <h3>${esc(pick(e.title, lang))}</h3>
        <p class="tl__org">${esc(e.org)}</p>
        <p class="ecard__dates">${esc(e.dates)}</p>
      </article>`).join("");

    $("#certList").innerHTML = S.certs.map((c, i) => `
      <article class="ccard">
        <div class="pcard__top"><span class="pcard__num">${pad(i + 1)}</span><span class="pcard__tag">${esc(c.issuer)}</span></div>
        <h3>${esc(c.name)}</h3>
        <p>${esc(pick(c.full, lang))}</p>
        ${c.url ? `<a class="link" href="${esc(c.url)}" target="_blank" rel="noopener">${lang === "en" ? "Verify" : "Nachweis"} ↗</a>` : ""}
      </article>`).join("");

    renderSkills();

    $("#aboutBio").innerHTML = S.about[lang].map((p) => `<p>${esc(p)}</p>`).join("");
    $("#langList").innerHTML = S.languages[lang].map(([l, lv]) => `<li><span>${esc(l)}</span><span class="lv">${esc(lv)}</span></li>`).join("");

    $("#cvLink").href = S.cv;
    $("#contactActions").innerHTML = `
      <a class="btn" href="mailto:${esc(S.email)}">${esc(t["contact.email"])}</a>
      <a class="btn btn--ghost" href="${esc(S.linkedin)}" target="_blank" rel="noopener">${esc(t["contact.linkedin"])} ↗</a>
      <a class="btn btn--ghost" href="${esc(S.cv)}" download>${esc(t["contact.cv"])} ↓</a>`;
    $("#footerLinks").innerHTML = `
      <a href="mailto:${esc(S.email)}">E-Mail</a>
      <a href="${esc(S.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>
      <a href="datenschutz.html">${esc(t["footer.privacy"])}</a>`;
  }

  function renderSkills() {
    const t = S.ui[lang];
    const count = (id) => S.skills.filter((s) => id === "all" || s.cat === id).length;
    const tabs = [{ id: "all", label: t["skills.all"] }].concat(S.skillCats.map((c) => ({ id: c.id, label: c[lang] })));
    $("#skillTabs").innerHTML = tabs.map((c) => `
      <button role="tab" type="button" class="tab ${c.id === activeCat ? "is-active" : ""}" aria-selected="${c.id === activeCat}" data-cat="${c.id}">
        ${esc(c.label)} <span class="tab__n">${count(c.id)}</span>
      </button>`).join("");

    const list = S.skills.map((s, i) => ({ ...s, i })).filter((s) => activeCat === "all" || s.cat === activeCat);
    $("#skillGrid").innerHTML = list.map((s, k) => `
      <li><button type="button" class="tile ${activeSkill === s.i ? "is-active" : ""}" data-skill="${s.i}">
        <span class="tile__num">${pad(k + 1)}</span>
        <span class="tile__ab">${esc(s.ab)}</span>
        <span class="tile__name">${esc(s.name[lang])}</span>
      </button></li>`).join("");

    const sel = activeSkill != null ? S.skills[activeSkill] : null;
    $("#skillPanel").innerHTML = sel
      ? `<span class="tile__ab tile__ab--lg">${esc(sel.ab)}</span>
         <h3>${esc(sel.name[lang])}</h3>
         <p class="panel__k">${esc(t["skills.used"])}</p>
         <p>${esc(sel.used[lang])}</p>
         <p class="panel__cat">${esc(S.skillCats.find((c) => c.id === sel.cat)[lang])}</p>`
      : `<p class="panel__empty">${esc(t["skills.pick"])}</p>`;
  }

  document.addEventListener("click", (e) => {
    const tab = e.target.closest(".tab");
    if (tab) { activeCat = tab.dataset.cat; renderSkills(); return; }
    const tile = e.target.closest(".tile");
    if (tile) { activeSkill = Number(tile.dataset.skill); renderSkills(); return; }
  });
  document.addEventListener("mouseover", (e) => {
    const tile = e.target.closest(".tile");
    if (tile && window.matchMedia("(hover: hover)").matches && Number(tile.dataset.skill) !== activeSkill) {
      activeSkill = Number(tile.dataset.skill); renderSkills();
    }
  });

  $("#langToggle").addEventListener("click", () => {
    lang = lang === "de" ? "en" : "de";
    try { localStorage.setItem("lang", lang); } catch (e) {}
    render();
  });

  const card = $("#idcard");
  card.addEventListener("click", () => {
    const on = card.classList.toggle("is-flipped");
    card.setAttribute("aria-pressed", on);
  });

  $("#year").textContent = new Date().getFullYear();

  const io = "IntersectionObserver" in window && new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.12 });

  render();
  if (io) document.querySelectorAll(".section, .contact").forEach((s) => { s.classList.add("reveal"); io.observe(s); });
})();
