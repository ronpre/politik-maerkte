(function () {
  "use strict";

  const EVENTS = [...window.EVENTS].sort((a, b) => a.date.localeCompare(b.date));
  const CATS = window.CATEGORIES;
  const CLASSES = window.ASSET_CLASSES;

  const state = {
    cats: new Set(Object.keys(CATS)),
    classes: new Set(Object.keys(CLASSES)),
    query: ""
  };

  const $ = (id) => document.getElementById(id);
  const catColor = (c) => `var(--c-${c})`;
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));

  const dateFmt = new Intl.DateTimeFormat("de-DE", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const numFmt = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 1 });

  // Balkenskala: 12 % bzw. 120 Bp füllen eine Hälfte des Balkens
  const SCALE = { "%": 12, "Bp": 120 };

  function formatMove(r) {
    if (r.move == null) return "";
    const sign = r.move > 0 ? "+" : "−";
    return `${sign}${numFmt.format(Math.abs(r.move))}${r.unit === "%" ? " %" : " Bp"}`;
  }

  function barHtml(r) {
    if (r.move == null) return `<div class="bar" aria-hidden="true"></div>`;
    const frac = Math.min(Math.abs(r.move) / SCALE[r.unit], 1) * 50;
    const dir = r.move > 0 ? "up" : "down";
    return `<div class="bar" aria-hidden="true"><span class="${dir}" style="width:${frac}%"></span></div>`;
  }

  function matches(ev) {
    if (!state.cats.has(ev.category)) return false;
    if (!ev.reactions.some((r) => state.classes.has(r.class))) return false;
    if (state.query) {
      const hay = [ev.title, ev.decision, ev.channel, ev.region, ev.aftermath, CATS[ev.category].label,
        ...ev.reactions.flatMap((r) => [r.asset, r.note, CLASSES[r.class]])].join(" ").toLowerCase();
      if (!state.query.split(/\s+/).every((w) => hay.includes(w))) return false;
    }
    return true;
  }

  /* ---------- Filter-Chips ---------- */
  function buildChips(container, entries, set, withDot) {
    container.innerHTML = "";
    for (const [key, label] of entries) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.setAttribute("aria-pressed", "true");
      b.innerHTML = (withDot ? `<span class="dot" style="background:${catColor(key)}"></span>` : "") + esc(label);
      b.addEventListener("click", (e) => {
        // Alt/Shift-Klick: nur diesen Filter aktiv
        if (e.altKey || e.shiftKey) {
          set.clear();
          set.add(key);
        } else if (set.has(key)) {
          set.delete(key);
          if (set.size === 0) entries.forEach(([k]) => set.add(k)); // nie alles leer
        } else {
          set.add(key);
        }
        syncChips(container, entries, set);
        render();
      });
      container.appendChild(b);
    }
  }
  function syncChips(container, entries, set) {
    [...container.children].forEach((b, i) => b.setAttribute("aria-pressed", String(set.has(entries[i][0]))));
  }

  /* ---------- Übersichtsachse ---------- */
  const axis = $("axis");
  const t = (d) => new Date(d + "T00:00:00Z").getTime();
  const firstYear = Number(EVENTS[0].date.slice(0, 4));
  const lastYear = Number(EVENTS[EVENTS.length - 1].date.slice(0, 4)) + 1;
  const t0 = t(`${firstYear}-01-01`), t1 = t(`${lastYear}-01-01`);
  const pos = (d) => ((t(d) - t0) / (t1 - t0)) * 100;

  function buildAxis() {
    let html = "";
    for (let y = firstYear; y <= lastYear; y++) {
      const showLabel = (y - firstYear) % 2 === 0 || y === lastYear;
      if (showLabel) html += `<span class="year" style="left:${pos(`${y}-01-01`)}%">${y}</span>`;
    }
    // Ereignisse in Reihen stapeln, wenn sie sich überlappen
    const rows = [];
    EVENTS.forEach((ev) => {
      const x = pos(ev.date);
      let row = rows.findIndex((last) => x - last > 2.2);
      if (row === -1) { rows.push(x); row = rows.length - 1; } else rows[row] = x;
      html += `<button class="tick" type="button" data-id="${ev.id}"
        style="left:${x}%;bottom:${10 + row * 15}px;background:${catColor(ev.category)}"
        title="${esc(dateFmt.format(new Date(ev.date)))} – ${esc(ev.title)}"
        aria-label="${esc(ev.title)}"></button>`;
    });
    axis.innerHTML = html;
    axis.addEventListener("click", (e) => {
      const btn = e.target.closest(".tick");
      if (!btn) return;
      const el = document.getElementById("ev-" + btn.dataset.id);
      if (!el || el.hidden) return;
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      el.classList.add("is-flash");
      setTimeout(() => el.classList.remove("is-flash"), 1400);
    });
  }

  /* ---------- Quellen ---------- */
  const SOURCES = window.SOURCES || {};
  function sourcesHtml(id) {
    const list = SOURCES[id];
    if (!list || !list.length) return `<p class="sources">Quelle: qualitative Einordnung, keine Einzelwerte belegt</p>`;
    const links = list.map((url) => {
      let host = url;
      try { host = new URL(url).hostname.replace(/^www\./, ""); } catch (e) {}
      return `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(host)}</a>`;
    }).join(", ");
    return `<p class="sources">${list.length > 1 ? "Quellen" : "Quelle"}: ${links}</p>`;
  }

  /* ---------- Karten ---------- */
  function cardHtml(ev) {
    const rows = ev.reactions.map((r) => {
      const dir = r.move == null ? "" : r.move > 0 ? "up-txt" : "down-txt";
      const dim = state.classes.has(r.class) ? "" : "is-dim";
      return `<tr class="${dim}">
        <td class="r-asset">${esc(r.asset)}<small>${esc(CLASSES[r.class])}</small>${r.note ? `<span class="r-note">${esc(r.note)}</span>` : ""}</td>
        <td class="r-bar">${barHtml(r)}</td>
        <td class="r-val ${dir}">${formatMove(r) || `<span class="r-qual">qualitativ</span>`}</td>
        <td class="r-win">${esc(r.window)}</td>
      </tr>`;
    }).join("");

    return `<li class="event" id="ev-${ev.id}" style="--cat:${catColor(ev.category)}">
      <article class="card">
        <div class="meta">
          <time datetime="${ev.date}">${dateFmt.format(new Date(ev.date))}</time>
          <span>${esc(ev.region)}</span>
          <span class="tag">${esc(CATS[ev.category].label)}</span>
        </div>
        <h2>${esc(ev.title)}</h2>
        <dl class="chain">
          <dt>Entscheidung</dt><dd>${esc(ev.decision)}</dd>
          <dt>Wirkungskanal</dt><dd>${esc(ev.channel)}</dd>
        </dl>
        <table class="reactions">
          <caption>Marktreaktion</caption>
          <tbody>${rows}</tbody>
        </table>
        ${ev.aftermath ? `<p class="aftermath"><strong>Danach:</strong> ${esc(ev.aftermath)}</p>` : ""}
        ${sourcesHtml(ev.id)}
      </article>
    </li>`;
  }

  function render() {
    const visible = EVENTS.filter(matches);
    $("timeline").innerHTML = visible.map(cardHtml).join("");
    $("empty").hidden = visible.length > 0;
    $("count").textContent = `${visible.length} von ${EVENTS.length} Ereignissen`;
    const ids = new Set(visible.map((e) => e.id));
    axis.querySelectorAll(".tick").forEach((b) => b.classList.toggle("is-hidden", !ids.has(b.dataset.id)));
  }

  /* ---------- Start ---------- */
  const catEntries = Object.entries(CATS).map(([k, v]) => [k, v.label]);
  const classEntries = Object.entries(CLASSES);
  buildChips($("category-chips"), catEntries, state.cats, true);
  buildChips($("asset-chips"), classEntries, state.classes, false);
  buildAxis();

  let timer;
  $("search").addEventListener("input", (e) => {
    clearTimeout(timer);
    timer = setTimeout(() => { state.query = e.target.value.trim().toLowerCase(); render(); }, 120);
  });

  render();
})();
