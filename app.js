/* Song Roadmap. Renders window.SR (data/site.js and data/songs.js). No build step, no dependencies.
   Every text that comes from the data files goes through esc(). */
(function () {
  "use strict";
  const SR = window.SR || {};
  const main = document.getElementById("main");
  if (!SR.path || !SR.songs || !SR.year) {
    main.textContent = "The data files did not load. Build them with: uv run --quiet python build/build_data.py";
    return;
  }

  const P = SR.path, M = SR.meta, PH = M.ph, G = SR.goal;
  const TABS = [["path", "Path"], ["songs", "My songs"], ["year", "Plan"], ["top100", "Top 100"], ["makers", "Makers"], ["mind", "Mind"], ["goal", "Goal"]];
  const SEP = ' <span aria-hidden="true">·</span> ';
  const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ESC[c]);
  const cap = s => (s ? s.charAt(0).toUpperCase() + s.slice(1) : "");
  const plural = (n, w) => n + " " + w + (n === 1 ? "" : "s");
  const mmss = v => Math.floor(v / 60) + ":" + String(Math.round(v % 60)).padStart(2, "0");

  // ---- saved state (this browser only) and view state ----------------------------------------
  const KEY = "song-roadmap-v1";
  const state = { done: {}, track: "", songs: 0, seed: {}, pick: {}, kind: {}, arr: {}, gen: { edits: {}, added: [] } };
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "{}") || {};
    if (saved.done && typeof saved.done === "object") state.done = saved.done;
    if (saved.track === "once" || saved.track === "song") state.track = saved.track;
    state.songs = Number(saved.songs) || 0;
    if (saved.seed && typeof saved.seed === "object") state.seed = saved.seed;
    if (saved.pick && typeof saved.pick === "object") state.pick = saved.pick;
    if (saved.kind && typeof saved.kind === "object") state.kind = saved.kind;
    if (saved.arr && typeof saved.arr === "object") state.arr = saved.arr;
    if (saved.gen && typeof saved.gen === "object") state.gen = { edits: saved.gen.edits && typeof saved.gen.edits === "object" ? saved.gen.edits : {}, added: Array.isArray(saved.gen.added) ? saved.gen.added : [] };
  } catch (e) { /* storage is blocked or holds bad data: start empty */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* not saved */ } };

  const ui = { tab: "path", open: new Set(), table: new Set(), stage: "write", stageN: 8, q: "", fStart: "", fSpread: "",
               region: "all", kind: "all", topic: "", song: "", chords: false };
  const flip = (set, k) => { if (set.has(k)) set.delete(k); else set.add(k); };

  // ---- icons and small parts --------------------------------------------------------------------
  const svg = (d, cls) => `<svg viewBox="0 0 20 20" class="${cls} shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const I = {
    chev: open => svg('<path d="M7.5 4.5 13 10l-5.5 5.5"/>', "h-4 w-4 text-dim transition-transform" + (open ? " rotate-90" : "")),
    check: svg('<path d="m4.5 10.5 3.5 3.5 7.5-8"/>', "h-3.5 w-3.5"),
    ext: svg('<path d="M8.5 5H5v10h10v-3.5M11.5 4.5h4v4M15.5 4.5 9 11"/>', "ml-0.5 inline-block h-3 w-3 align-[-1px]"),
    lock: svg('<rect x="4.5" y="9" width="11" height="7.5" rx="1.5"/><path d="M7 9V6.5a3 3 0 0 1 6 0V9"/>', "h-3 w-3"),
  };
  const srcLink = (name, url) => (url
    ? `<a class="link" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(name || "Source")}${I.ext}<span class="sr-only"> (opens in a new tab)</span></a>`
    : esc(name || ""));
  const meter = (done, total, label) => `<div class="meter" role="progressbar" aria-label="${esc(label)}" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${done}"><span style="width:${total ? (done / total * 100).toFixed(1) : 0}%"></span></div>`;
  const tog = (key, label, open) => `<button type="button" class="tog" data-act="tog" data-k="${esc(key)}" data-fk="${esc(key)}" aria-expanded="${open}">${I.chev(open)}<span>${label}</span></button>`;
  const checked = how => `<span class="inline-flex items-center gap-1 text-good">${I.check}${how}</span>`;

  // ---- evidence ---------------------------------------------------------------------------------
  const JUMP = { mind: "See it in Mind", maker: "See the profile", rule: "See it in Big goal", song: "See the song", top: "See the chart" };
  function evBits(e) {
    const bits = [];
    if (e.src) bits.push(srcLink(e.src, e.url));
    if (e.to) bits.push(`<a class="link" href="#${esc(e.to)}">${/\/songs$/.test(e.to) ? "See the songs" : JUMP[e.k]}</a>`);
    return bits.length ? `<p class="mt-0.5 text-xs text-dim">${bits.join(SEP)}</p>` : "";
  }
  function evRow(e) {
    return `<li class="ev"><span class="pill${e.k === "mine" ? " pill-mine" : ""}">${esc(e.tag)}</span>
      <div class="min-w-0"><p class="leading-relaxed">${esc(e.x)}</p>${evBits(e)}</div></li>`;
  }
  function evList(evs, key) {
    if (!evs || !evs.length) return "";
    const k = "ev:" + key, open = ui.open.has(k);
    return `<div class="mt-2">${tog(k, plural(evs.length, "source"), open)}${open ? `<ul class="mt-2.5 space-y-3">${evs.map(evRow).join("")}</ul>` : ""}</div>`;
  }

  // ---- path -------------------------------------------------------------------------------------
  const ONCE = new Set(P.groups.filter(g => g.once).map(g => g.id));
  const GIDX = Object.fromEntries(P.groups.map((g, i) => [g.id, i]));
  const flat = P.phases.flatMap(p => p.steps.map(s => ({ s, p })));
  const trackOf = p => (ONCE.has(p.g) ? "once" : "song");
  const inTrack = t => flat.filter(x => trackOf(x.p) === t);
  const nDone = list => list.reduce((n, x) => n + (state.done[x.s.id] ? 1 : 0), 0);
  const stageNo = p => (p.n === null ? "T" : String(p.n));   // theory is not a playbook stage
  // The song in progress (data/my-songs.js) names its own next steps; they come before the plain order.
  const MY = Array.isArray(window.SR_MY_SONGS) ? window.SR_MY_SONGS : [];
  const curSong = () => MY[MY.length - 1] || null;
  function nextStep(t) {
    const s = t === "song" ? curSong() : null;
    for (const n of (s && s.next) || []) {
      const x = flat.find(f => f.s.id === n.step);
      if (x && trackOf(x.p) === "song" && !state.done[x.s.id]) return x;
    }
    return inTrack(t).find(x => !state.done[x.s.id]) || null;
  }
  function curTrack() {
    const once = inTrack("once");
    return state.track || (MY.length ? "song" : nDone(once) < once.length ? "once" : "song");
  }
  function openNext() {
    const nx = nextStep(curTrack());
    if (nx) ui.open.add("ph:" + nx.p.id);
  }

  function stepBody(s, ctx, short) {
    const rows = [];
    if (short) {
      const k = "more:" + ctx + ":" + s.id, open = ui.open.has(k);
      return `<dl class="kv text-[15px]"><div><dt>Do</dt><dd>${esc(s.do)}</dd></div><div><dt>Done when</dt><dd>${esc(s.done)}</dd></div></dl>
        <div class="mt-1">${tog(k, open ? "Less" : "Why, and what to know", open)}</div>${open ? `<div class="mt-2">${stepBody(s, ctx)}</div>` : ""}`;
    }
    if (s.learn.length) rows.push(["What to know", `<ul class="list-disc space-y-1.5 pl-5">${s.learn.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`]);
    rows.push(["Do", esc(s.do)]);
    rows.push(["Why", esc(s.why) + evList(s.ev, ctx + ":" + s.id)]);
    rows.push(["Done when", esc(s.done)]);
    if (s.link) rows.push(["Template", `<a class="link font-medium" href="${esc(s.link.url)}">${esc(s.link.t)}</a>`]);
    return `<dl class="kv text-[15px]">${rows.map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join("")}</dl>`;
  }

  function hero() {
    const t = curTrack(), list = inTrack(t), done = nDone(list), nx = nextStep(t);
    const seg = ["once", "song"].map(k => {
      const l = inTrack(k);
      return `<button type="button" data-act="track" data-id="${k}" data-fk="track-${k}" aria-pressed="${k === t}">${k === "once" ? "Learn and set up" : "This song"} <span class="ml-1 font-normal tabular-nums text-dim">${nDone(l)}/${l.length}</span></button>`;
    }).join("");
    let body;
    if (nx) {
      const g = P.groups[GIDX[nx.p.g]];
      body = `<p class="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-dim"><span class="dot bg-g${GIDX[nx.p.g] + 1}"></span><span>${esc(g.name)}</span><span aria-hidden="true">›</span><span>${esc(nx.p.name)}</span><span aria-hidden="true">·</span><span>step ${nx.p.steps.indexOf(nx.s) + 1} of ${nx.p.steps.length}</span></p>
        <h2 class="mt-1.5 text-xl font-semibold tracking-tight sm:text-2xl">${esc(nx.s.t)}</h2>
        <div class="mt-2">${stepBody(nx.s, "hero", true)}</div>
        <div class="mt-3 flex flex-wrap items-center gap-2">
          <button type="button" class="btn" data-act="done" data-id="${nx.s.id}" data-fk="hero-done">${I.check}Mark done</button>
          <button type="button" class="btn-ghost" data-act="show" data-id="${nx.s.id}" data-fk="hero-show">Show in the path</button>
          ${t === "song" && curSong() ? `<a class="btn-ghost" href="#songs/${esc(curSong().slug)}">Open ${esc(curSong().title)}</a>` : ""}
          ${t === "song" ? '<button type="button" class="btn-ghost sm:ml-auto" data-act="newsong" data-fk="newsong">Start a new song</button>' : ""}
        </div>`;
    } else if (t === "once") {
      body = `<h2 class="mt-5 text-xl font-semibold tracking-tight sm:text-2xl">Learn and set up are done</h2>
        <p class="mt-2 text-dim">All ${list.length} steps are ticked. Review your set-up every 6 months.</p>
        <div class="mt-4"><button type="button" class="btn" data-act="track" data-id="song" data-fk="track-go">Go to this song</button></div>`;
    } else {
      body = `<h2 class="mt-5 text-xl font-semibold tracking-tight sm:text-2xl">This song is done</h2>
        <p class="mt-2 text-dim">All ${list.length} song steps are ticked. Carry one lesson into the next brief.</p>
        <div class="mt-4"><button type="button" class="btn" data-act="newsong" data-fk="newsong">Start a new song</button></div>`;
    }
    return `<section class="card mt-6 p-4 sm:p-6" aria-labelledby="hero-h">
      <div class="flex flex-wrap items-center justify-between gap-3"><p id="hero-h" class="eyebrow">Your next step</p><div class="seg" role="group" aria-label="Track">${seg}</div></div>
      ${body}
      <div class="mt-5 flex items-center gap-3">${meter(done, list.length, "Steps done")}<span class="shrink-0 text-xs tabular-nums text-dim">${done} of ${list.length} done</span></div>
    </section>`;
  }

  function roadMap() {
    return `<section class="mt-12" aria-labelledby="map-h">
      <h2 id="map-h" class="h2">The whole road</h2>
      <p class="sub">${PH.steps_n} steps in 5 blocks. Under each song stage is the design stage it resembles.</p>
      <ol class="mt-4 grid gap-3 md:grid-cols-5">${P.groups.map((g, i) => {
        const list = flat.filter(x => x.p.g === g.id), d = nDone(list);
        return `<li class="card flex flex-col p-4">
          <p class="flex items-center gap-2 text-xs text-dim"><span class="dot bg-g${i + 1}"></span>Block ${i + 1} · ${g.once ? "once" : "every song"}</p>
          <a href="#path/g-${g.id}" class="mt-1.5 text-base font-semibold hover:underline">${esc(g.name)}</a>
          <p class="text-xs text-dim">Like: ${esc(g.design)}</p>
          <ol class="mt-3 hidden space-y-2.5 md:block">${P.phases.filter(p => p.g === g.id).map(p => `<li><a href="#path/phase-${p.id}" class="group flex gap-2 text-sm">
            <span class="w-4 shrink-0 text-right tabular-nums text-dim">${stageNo(p)}</span>
            <span class="min-w-0"><span class="flex items-center gap-1 font-medium leading-snug group-hover:underline">${esc(p.name)}${p.hard ? `<span class="text-dim">${I.lock}</span><span class="sr-only">hard gate</span>` : ""}</span>
            <span class="block text-xs leading-snug text-dim">${esc(p.design)}</span></span></a></li>`).join("")}</ol>
          <div class="mt-auto flex items-center gap-2 pt-4">${meter(d, list.length, g.name + ": steps done")}<span class="shrink-0 text-xs tabular-nums text-dim">${d}/${list.length}</span></div>
        </li>`;
      }).join("")}</ol>
    </section>`;
  }

  function habits() {
    return `<section class="mt-12" aria-labelledby="hab-h">
      <h2 id="hab-h" class="h2">You already work this way</h2>
      <p class="sub">Six design habits that carry over to songs.</p>
      <div class="mt-2">${tog("habits", ui.open.has("habits") ? "Hide the six habits" : "Show the six habits", ui.open.has("habits"))}</div>
      ${ui.open.has("habits") ? `<ul class="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">${P.habits.map((h, i) => `<li class="card p-4">
        <p class="eyebrow">Design habit</p><h3 class="mt-1 font-semibold">${esc(h.d)}</h3>
        <p class="mt-1.5 text-sm leading-relaxed">${esc(h.s)}</p>${evList(h.ev, "hab" + i)}</li>`).join("")}</ul>` : ""}
    </section>`;
  }

  function stepRow(s) {
    const k = "st:" + s.id, open = ui.open.has(k), done = !!state.done[s.id];
    return `<li id="step-${s.id}">
      <div class="flex items-start gap-1">
        <label class="-ml-2 flex h-11 w-9 shrink-0 cursor-pointer items-center justify-center"><input type="checkbox" class="chk" data-chg="done" data-id="${s.id}" data-fk="cb-${s.id}"${done ? " checked" : ""} aria-label="Done: ${esc(s.t)}"></label>
        <button type="button" class="flex min-h-[2.75rem] min-w-0 flex-1 items-center justify-between gap-3 py-2 text-left" data-act="tog" data-k="${k}" data-fk="${k}" aria-expanded="${open}">
          <span class="${done ? "text-dim line-through" : "font-medium"}">${esc(s.t)}</span>${I.chev(open)}
        </button>
      </div>
      ${open ? `<div class="pb-3 sm:pl-8">${stepBody(s, "tl")}</div>` : ""}
    </li>`;
  }

  function phaseCard(p) {
    const k = "ph:" + p.id, open = ui.open.has(k), d = p.steps.filter(s => state.done[s.id]).length, all = d === p.steps.length;
    return `<li id="phase-${p.id}" class="card">
      <button type="button" class="flex w-full items-center gap-3 p-4 text-left" data-act="tog" data-k="${k}" data-fk="${k}" aria-expanded="${open}">
        <span class="badge${all ? " !bg-good/15 !text-good" : ""}">${all ? I.check + '<span class="sr-only">All done</span>' : stageNo(p)}</span>
        <span class="min-w-0 flex-1"><span class="flex flex-wrap items-center gap-x-2 gap-y-1"><span class="font-semibold">${esc(p.name)}</span>${p.hard ? `<span class="pill pill-gate">${I.lock}Hard gate</span>` : ""}</span>
          <span class="mt-0.5 block text-xs text-dim">Like: ${esc(p.design)} · ${esc(p.when)}</span></span>
        <span class="shrink-0 text-sm tabular-nums text-dim">${d}/${p.steps.length}</span>${I.chev(open)}
      </button>
      ${open ? `<div class="border-t border-line px-4 pb-4">
        <p class="py-3 text-[15px] leading-relaxed"><span class="eyebrow mr-2">Goal</span>${esc(p.goal)}</p>
        <ul class="divide-y divide-line border-y border-line">${p.steps.map(stepRow).join("")}</ul>
        <div class="take mt-4"><p class="eyebrow">${p.hard ? "Hard gate: do not move on until this is true" : "Gate: check this before you move on"}</p><p class="mt-1 font-medium leading-relaxed">${esc(p.gate)}</p></div>
      </div>` : ""}
    </li>`;
  }

  function timeline() {
    return P.groups.map((g, i) => {
      const list = flat.filter(x => x.p.g === g.id), d = nDone(list);
      return `<section id="g-${g.id}" class="mt-12" aria-labelledby="gh-${g.id}">
        <div class="flex items-end justify-between gap-4 border-b border-line pb-3">
          <div class="min-w-0"><p class="eyebrow flex items-center gap-2"><span class="dot bg-g${i + 1}"></span>Block ${i + 1} · Like: ${esc(g.design)}</p>
            <h2 id="gh-${g.id}" class="h2 mt-1">${esc(g.name)}</h2><p class="sub">${esc(g.sub)}</p></div>
          <p class="shrink-0 text-sm tabular-nums text-dim">${d} of ${list.length}</p>
        </div>
        <ol class="mt-4 space-y-3">${P.phases.filter(p => p.g === g.id).map(phaseCard).join("")}</ol>
      </section>`;
    }).join("");
  }

  function viewPath() {
    return `<h1 class="h1">Your path from day one to release</h1>
      <p class="lede">One step at a time. Your songs are in <a class="link" href="#songs">My songs</a>.</p>
      ${hero()}${roadMap()}${habits()}${timeline()}`;
  }

  // ---- top 100 ----------------------------------------------------------------------------------
  const CH = Object.fromEntries(SR.patterns.charts.map(c => [c.id, c]));
  const STAGES = ["write", "demo", "produce", "record", "mix", "release", "spread"];
  const SONG_GRID = "grid grid-cols-[1.75rem_minmax(0,1fr)_1rem] gap-3 md:grid-cols-[1.75rem_minmax(0,1fr)_2.75rem_3rem_4.25rem_13rem_1rem]";

  function chartCard(c) {
    const max = Math.max.apply(null, c.rows.map(r => r[1])), tbl = ui.table.has(c.id), isTime = c.fmt === "mmss";
    const val = v => (isTime ? mmss(v) : String(v));
    const body = tbl
      ? `<table class="tbl"><thead><tr><th scope="col">Group</th><th scope="col" class="text-right">${isTime ? "Median length" : esc(cap(c.unit))}</th></tr></thead>
          <tbody>${c.rows.map(r => `<tr><td>${esc(r[0])}</td><td class="text-right tabular-nums">${val(r[1])}</td></tr>`).join("")}</tbody></table>`
      : `<ul>${c.rows.map(r => {
          const tip = r[0] + ": " + (isTime ? "median length " + val(r[1]) : r[1] + " " + c.ofl);
          return `<li class="bar-row" tabindex="0" data-tip="${esc(tip)}" aria-label="${esc(tip)}"><span class="bar-label">${esc(r[0])}</span>
            <span class="bar-track"><span class="bar-fill" style="width:calc((100% - 2.75rem) * ${(max ? r[1] / max : 0).toFixed(4)})"></span><span class="bar-val">${val(r[1])}</span></span></li>`;
        }).join("")}</ul>`;
    return `<article id="chart-${c.id}" class="card flex flex-col p-4 sm:p-5">
      <div class="flex items-start justify-between gap-3">
        <div class="min-w-0"><h3 class="font-semibold">${esc(c.title)}</h3><p class="mt-0.5 text-sm text-dim">${esc(c.sub)}</p></div>
        <button type="button" class="btn-mini" data-act="table" data-id="${c.id}" data-fk="tbl-${c.id}" aria-pressed="${tbl}">${tbl ? "Show chart" : "Show table"}</button>
      </div>
      <div class="mt-4 flex-1">${body}</div>
      <p class="take mt-4 leading-relaxed"><span class="eyebrow mr-2">For you</span>${esc(c.you)}</p>
      ${c.note ? `<p class="mt-2.5 text-xs leading-relaxed text-dim">${esc(c.note)}</p>` : ""}
    </article>`;
  }

  function factMeta(f) {
    const how = f.ok ? checked(f.fx ? "Confirmed at the source, wording corrected" : "Confirmed at the source")
      : f.yt ? "Video cited by Wikipedia, not watched" : f.wk ? "From the Wikipedia article" : "Cited by Wikipedia, source not opened";
    return `<p class="mt-1 text-xs text-dim">${srcLink(f.src, f.url)}${SEP}${how}</p>`;
  }

  function stageView() {
    const all = [];
    SR.songs.forEach(s => s.facts.forEach(f => { if (f.g === ui.stage) all.push({ s, f }); }));
    all.sort((a, b) => (b.f.ok ? 1 : 0) - (a.f.ok ? 1 : 0) || a.s.r - b.s.r);
    const shown = all.slice(0, ui.stageN), left = all.length - shown.length;
    return `<section id="made" class="mt-12" aria-labelledby="made-h">
      <h2 id="made-h" class="h2">How they were made, stage by stage</h2>
      <p class="sub">${PH.facts_n} facts from the 100 song stories. Facts confirmed at the source come first.</p>
      <div class="mt-4 flex flex-wrap gap-2" role="group" aria-label="Stage">${STAGES.map(g => `<button type="button" class="chip" data-act="stage" data-id="${g}" data-fk="stg-${g}" aria-pressed="${g === ui.stage}">${esc(M.stage_label[g])} <span class="font-normal tabular-nums opacity-70">${M.stage_counts[g] || 0}</span></button>`).join("")}</div>
      <ul class="card mt-4 divide-y divide-line">${shown.map(x => `<li class="grid gap-1 p-4 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-5">
        <div class="min-w-0"><a class="font-medium hover:underline" href="#top100/song-${x.s.r}">${esc(x.s.t)}</a><p class="text-xs text-dim">${esc(x.s.a)} · ${x.s.y}</p></div>
        <div class="min-w-0"><p class="text-[15px] leading-relaxed">${esc(x.f.x)}</p>${factMeta(x.f)}</div></li>`).join("")}</ul>
      ${left > 0 ? `<div class="mt-3"><button type="button" class="btn-ghost" data-act="morestage" data-fk="morestage">Show ${Math.min(8, left)} more<span class="font-normal text-dim">${left} left</span></button></div>` : ""}
      <p class="mt-3 text-xs text-dim">The articles rarely describe mixing and mastering: ${M.stage_counts.mix || 0} facts on mixing, none on mastering.</p>
    </section>`;
  }

  function songMatch(s) {
    if (ui.fStart && s.sg !== ui.fStart) return false;
    if (ui.fSpread && s.tags.indexOf(ui.fSpread) < 0) return false;
    if (!ui.q) return true;
    return (s.t + " " + s.a + " " + s.w.join(" ") + " " + s.p.join(" ")).toLowerCase().indexOf(ui.q.toLowerCase()) >= 0;
  }

  function songStory(s) {
    const rows = [];
    const credits = [["Writers", s.w], ["Producers", s.p], ["Mix", s.mx], ["Mastering", s.ms]].filter(r => r[1].length)
      .map(r => `<p><span class="text-dim">${r[0]}:</span> ${esc(r[1].join(", "))}</p>`).join("");
    if (credits) rows.push(["Credits", credits]);
    const sound = [];
    if (s.key) sound.push(esc(s.key));
    if (s.bpm) sound.push(s.bpm + " BPM" + (s.bpm2 ? " (the article also gives " + s.bpm2.filter(v => v !== s.bpm).join(", ") + ")" : ""));
    sound.push(s.len);
    if (s.g.length) sound.push(esc(s.g.join(", ")));
    rows.push(["Sound", sound.join(SEP)]);
    if (s.lab.length) rows.push(["Label", esc(s.lab.join(", "))]);
    if (s.start) rows.push(["How it began", `<p><span class="pill">${esc(M.start_label[s.st])}</span></p><p class="mt-1.5">${esc(s.start.x)}</p>${factMeta(s.start)}`]);
    if (s.time) rows.push(["Time it took", `<p>${esc(s.time.x)}</p>${factMeta(s.time)}`]);
    if (s.bor) rows.push(["Borrowed", esc(s.bor)]);
    if (s.tags.length) rows.push(["Reached people", `<p class="flex flex-wrap gap-1.5">${s.tags.map(t => `<span class="pill">${esc(M.spread_label[t])}</span>`).join("")}</p>`]);
    const facts = s.facts.slice().sort((a, b) => STAGES.indexOf(a.g) - STAGES.indexOf(b.g));
    rows.push(["Story", `<ul class="space-y-3">${facts.map(f => `<li><p><span class="text-dim">${esc(M.stage_label[f.g])}:</span> ${esc(f.x)}</p>${factMeta(f)}</li>`).join("")}</ul>`]);
    if (s.les) rows.push(["Take this", `<p class="font-medium">${esc(s.les)}</p><p class="mt-0.5 text-xs text-dim">My reading of the story.</p>`]);
    const links = [s.wiki && srcLink("Wikipedia article", s.wiki), s.sp && srcLink("Open in Spotify", s.sp)].filter(Boolean);
    return `<div class="border-t border-line bg-panel2/50 px-4 py-2 md:pl-[3.5rem]">
      <dl class="kv text-sm">${rows.map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join("")}</dl>
      ${links.length ? `<p class="py-2 text-xs text-dim">${links.join(SEP)}</p>` : ""}</div>`;
  }

  function songRow(s) {
    const k = "song:" + s.r, open = ui.open.has(k);
    return `<li id="song-${s.r}">
      <button type="button" class="${SONG_GRID} w-full items-center px-4 py-2.5 text-left hover:bg-panel2/60" data-act="tog" data-k="${k}" data-fk="${k}" aria-expanded="${open}">
        <span class="text-sm tabular-nums text-dim">${s.r}</span>
        <span class="min-w-0"><span class="block truncate font-medium">${esc(s.t)}</span><span class="block truncate text-sm text-dim">${esc(s.a)}<span class="md:hidden"> · ${s.y} · ${s.len}</span></span></span>
        <span class="hidden text-sm tabular-nums text-dim md:block">${s.y}</span>
        <span class="hidden text-sm tabular-nums text-dim md:block">${s.len}</span>
        <span class="hidden text-sm tabular-nums text-dim md:block">${s.s.toFixed(2)} bn</span>
        <span class="hidden truncate text-sm text-dim md:block">${s.st === "none" ? "Not stated" : esc(M.start_label[s.st])}</span>
        ${I.chev(open)}
      </button>
      ${open ? songStory(s) : ""}
    </li>`;
  }

  function songList() {
    const list = SR.songs.filter(songMatch), filtered = ui.q || ui.fStart || ui.fSpread;
    return `<p class="flex items-center gap-3 text-sm text-dim" role="status"><span>${list.length === SR.songs.length ? "All " + list.length + " songs, by plays" : plural(list.length, "song") + " of " + SR.songs.length}</span>
        ${filtered ? '<button type="button" class="tog" data-act="clear" data-fk="clear">Clear filters</button>' : ""}</p>
      <div class="card mt-2 overflow-hidden">
        <div class="${SONG_GRID} eyebrow hidden border-b border-line px-4 py-2 md:grid" aria-hidden="true"><span>#</span><span>Song</span><span>Year</span><span>Length</span><span>Plays</span><span>How it began</span><span></span></div>
        <ol class="divide-y divide-line">${list.map(songRow).join("") || '<li class="p-4 text-sm text-dim">No song matches. Clear the search or the filters.</li>'}</ol>
      </div>`;
  }

  function viewTop() {
    const count = fn => SR.songs.filter(fn).length;
    const opt = (v, label, cur) => `<option value="${esc(v)}"${v === cur ? " selected" : ""}>${esc(label)}</option>`;
    const starts = ["music", "words", "melody", "other", "none"].map(g => opt(g, M.group_label[g] + " (" + count(s => s.sg === g) + ")", ui.fStart)).join("");
    const routes = Object.keys(M.spread_label).map(t => opt(t, M.spread_label[t] + " (" + count(s => s.tags.indexOf(t) >= 0) + ")", ui.fSpread)).join("");
    return `<h1 class="h1">What the top 100 have in common</h1>
      <p class="lede">The 100 most-streamed songs on Spotify, from ${srcLink("Wikipedia's list", M.list_url)} as it stood on ${esc(M.as_of)}. Counted from each song's credits and story.</p>
      <dl class="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">${SR.patterns.tiles.map(t => `<div class="card flex flex-col-reverse justify-end p-4"><dt class="mt-1 text-sm leading-snug text-dim">${esc(t.l)}</dt><dd class="text-2xl font-semibold tracking-tight">${esc(t.v)}</dd></div>`).join("")}</dl>
      ${SR.patterns.sections.map(sec => `<section class="mt-12" aria-labelledby="sec-${sec.id}"><h2 id="sec-${sec.id}" class="h2">${esc(sec.title)}</h2>
        <div class="mt-4 grid items-stretch gap-3 md:grid-cols-2">${sec.ids.map(id => chartCard(CH[id])).join("")}</div></section>`).join("")}
      ${stageView()}
      <section id="songs" class="mt-12" aria-labelledby="songs-h">
        <h2 id="songs-h" class="h2">The 100 songs</h2>
        <p class="sub">Open a song to see its credits, how it began and how it spread.</p>
        <div class="mt-4 grid gap-3 md:grid-cols-[minmax(0,1fr)_15rem_15rem]">
          <label><span class="sr-only">Search songs</span><input type="search" class="field" placeholder="Search title, artist, writer or producer" value="${esc(ui.q)}" data-inp="q" data-fk="q" autocomplete="off"></label>
          <label><span class="sr-only">How the song began</span><select class="field" data-chg="fstart" data-fk="fstart">${opt("", "Any start", ui.fStart)}${starts}</select></label>
          <label><span class="sr-only">How it reached people</span><select class="field" data-chg="fspread" data-fk="fspread">${opt("", "Any route to listeners", ui.fSpread)}${routes}</select></label>
        </div>
        <div id="songlist" class="mt-3">${songList()}</div>
      </section>`;
  }

  // ---- makers -----------------------------------------------------------------------------------
  const BY = { self: "In their own words", collaborator: "Said by a collaborator", journalist: "Described by a journalist" };
  function makerFact(f) {
    const bits = [BY[f.by] || esc(f.by), srcLink(f.src, f.url)];
    if (f.chk) bits.push(checked(f.chk === "ok" ? "Checked twice" : "Corrected on the second read"));
    return `<li><p class="leading-relaxed">${esc(f.x)}</p><p class="mt-1 text-xs text-dim">${bits.join(SEP)}</p></li>`;
  }
  function makerCard(m) {
    const k = "mk:" + m.id, open = ui.open.has(k);
    const col = (title, list) => `<div class="min-w-0"><h3 class="eyebrow">${title}</h3><ul class="mt-2 space-y-3.5 text-[15px]">${list.map(makerFact).join("")}</ul></div>`;
    return `<li id="maker-${m.id}" class="card">
      <button type="button" class="flex w-full items-center gap-3 p-4 text-left" data-act="tog" data-k="${k}" data-fk="${k}" aria-expanded="${open}">
        <span class="min-w-0 flex-1"><span class="block font-semibold">${esc(m.name)}</span>
          <span class="mt-0.5 block text-xs leading-relaxed text-dim">${esc(cap(m.role))} · ${m.region === "india" ? "India" : "International"}${m.known.length ? " · Known for " + esc(m.known.join(", ")) : ""}</span></span>
        ${I.chev(open)}
      </button>
      ${open ? `<div class="border-t border-line p-4">
        <div class="grid gap-6 md:grid-cols-2">${col("Their sound", m.sound)}${col("How they work", m.process)}</div>
        <p class="take mt-5 leading-relaxed"><span class="eyebrow mr-2">Try this</span>${esc(m.les)}</p>
      </div>` : ""}
    </li>`;
  }
  function threadRow(t) {
    const k = "th:" + t.id, open = ui.open.has(k), total = SR.makers.length, tip = t.name + ": " + t.n + " of " + total + " makers";
    return `<li>
      <button type="button" class="grid w-full grid-cols-[minmax(0,1fr)_1rem] items-center gap-x-3 gap-y-1 px-4 py-3 text-left md:grid-cols-[minmax(0,19rem)_minmax(0,1fr)_1rem]" data-act="tog" data-k="${k}" data-fk="${k}" aria-expanded="${open}" data-tip="${esc(tip)}">
        <span class="col-start-1 row-start-1 font-medium leading-snug">${esc(t.name)}</span>
        <span class="bar-track col-span-2 row-start-2 md:col-span-1 md:col-start-2 md:row-start-1"><span class="bar-fill" style="width:calc((100% - 4.5rem) * ${(t.n / total).toFixed(4)})"></span><span class="bar-val">${t.n} of ${total}</span></span>
        <span class="col-start-2 row-start-1 md:col-start-3">${I.chev(open)}</span>
      </button>
      ${open ? `<div class="px-4 pb-4">
        <p class="take leading-relaxed"><span class="eyebrow mr-2">For you</span>${esc(t.you)}</p>
        <ul class="mt-3 space-y-2.5 text-sm">${t.refs.map(r => `<li class="grid gap-0.5 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-4"><a class="link justify-self-start" href="#makers/${esc(r.id)}">${esc(r.name)}</a><span class="leading-relaxed">${esc(r.x)}</span></li>`).join("")}</ul>
      </div>` : ""}
    </li>`;
  }
  function viewMakers() {
    const n = r => SR.makers.filter(m => r === "all" || m.region === r).length;
    const list = SR.makers.filter(m => ui.region === "all" || m.region === ui.region);
    return `<h1 class="h1">How the makers work</h1>
      <p class="lede">Yo Yo Honey Singh, Badshah and ${PH.mk_n - 2} producers. ${PH.mk_facts} facts about their sound and their process, each with its source and who said it. The Try this lines are my suggestions.</p>
      <section class="mt-10" aria-labelledby="th-h">
        <h2 id="th-h" class="h2">Nine habits that keep coming back</h2>
        <p class="sub">My grouping of the ${PH.mk_n} profiles. One maker can fit several habits. Open a row to see who said what.</p>
        <ul class="card mt-4 divide-y divide-line">${SR.threads.map(threadRow).join("")}</ul>
      </section>
      <section class="mt-12" aria-labelledby="mk-h">
        <div class="flex flex-wrap items-end justify-between gap-3">
          <div><h2 id="mk-h" class="h2">The ${PH.mk_n} makers</h2><p class="sub">A second reader re-read ${PH.mk_chk} facts on the source page: ${PH.mk_ok} confirmed, ${PH.mk_fix} corrected.</p></div>
          <div class="seg" role="group" aria-label="Region">${[["all", "All"], ["india", "India"], ["international", "International"]].map(r => `<button type="button" data-act="region" data-id="${r[0]}" data-fk="reg-${r[0]}" aria-pressed="${ui.region === r[0]}">${r[1]} <span class="ml-1 font-normal tabular-nums text-dim">${n(r[0])}</span></button>`).join("")}</div>
        </div>
        <ul class="mt-4 space-y-3">${list.map(makerCard).join("")}</ul>
      </section>`;
  }

  // ---- mind -------------------------------------------------------------------------------------
  function mindCard(x) {
    return `<article id="mind-${x.id}" class="card flex flex-col p-4 sm:p-5">
      <p class="eyebrow">${esc(x.topic)} · ${x.grp === "B" ? "Platform rule" : "Research"}</p>
      <p class="mt-1.5 font-medium leading-relaxed">${esc(x.claim)}</p>
      <dl class="kv mt-1 flex-1 text-sm">
        <div><dt>Use it</dt><dd>${x.use ? esc(x.use) : '<span class="text-dim">Context only. Nothing to act on.</span>'}</dd></div>
        ${x.limit ? `<div><dt>Limit</dt><dd class="text-dim">${esc(x.limit)}</dd></div>` : ""}
      </dl>
      <p class="mt-2 text-xs leading-relaxed text-dim">${[esc(x.who) + (x.year ? ", " + x.year : ""), esc(x.kind), esc(x.read), srcLink(x.src, x.url)].join(SEP)}</p>
    </article>`;
  }
  function viewMind() {
    const topics = Array.from(new Set(SR.mind.map(x => x.topic)));
    const list = SR.mind.filter(x => (ui.kind === "all" || x.grp === ui.kind) && (!ui.topic || x.topic === ui.topic));
    return `<h1 class="h1">What moves listeners</h1>
      <p class="lede">${PH.mind_n} findings. ${PH.mind_a} come from research and industry data. ${PH.mind_b} are official platform rules. Each one says how to use it, and where it stops being true.</p>
      <div class="mt-6 flex flex-wrap items-center gap-3">
        <div class="seg" role="group" aria-label="Kind">${[["all", "All", PH.mind_n], ["A", "Research", PH.mind_a], ["B", "Platform rules", PH.mind_b]].map(r => `<button type="button" data-act="kind" data-id="${r[0]}" data-fk="kind-${r[0]}" aria-pressed="${ui.kind === r[0]}">${r[1]} <span class="ml-1 font-normal tabular-nums text-dim">${r[2]}</span></button>`).join("")}</div>
        <label class="w-full sm:w-56"><span class="sr-only">Topic</span><select class="field" data-chg="topic" data-fk="topic"><option value="">Any topic</option>${topics.map(t => `<option value="${esc(t)}"${t === ui.topic ? " selected" : ""}>${esc(t)}</option>`).join("")}</select></label>
        <p class="text-sm text-dim" role="status">${plural(list.length, "finding")}</p>
      </div>
      <div class="mt-4 grid items-stretch gap-3 md:grid-cols-2">${list.map(mindCard).join("") || '<p class="text-sm text-dim">Nothing matches. Choose another topic.</p>'}</div>`;
  }

  // ---- big goal ---------------------------------------------------------------------------------
  const KIND_LABEL = { yours: "Your schedule", rule: "Official rule", mine: "My arithmetic" };
  const factLink = id => `<a class="link" href="#goal/${esc(id)}">${esc(cap(G.facts[id].topic))}</a>`;
  function factCard(id) {
    const f = G.facts[id];
    const bits = [esc(f.who) + (f.year ? ", " + f.year : ""), esc(f.kind), srcLink(f.src, f.url)];
    if (f.url2) bits.push("Their route: " + srcLink(f.src2, f.url2));
    if (f.chk) bits.push(checked(f.chk === "ok" ? "Checked twice" : "Corrected on the second read"));
    return `<article id="fact-${esc(id)}" class="card flex flex-col p-4 sm:p-5">
      <p class="eyebrow">${esc(f.topic)}</p>
      <p class="mt-1.5 leading-relaxed">${esc(f.claim)}</p>
      <dl class="kv mt-1 flex-1 text-sm">
        ${f.use ? `<div><dt>For you</dt><dd>${esc(f.use)}</dd></div>` : ""}
        ${f.limit ? `<div><dt>Limit</dt><dd class="text-dim">${esc(f.limit)}</dd></div>` : ""}
      </dl>
      <p class="mt-2 text-xs leading-relaxed text-dim">${bits.join(SEP)}</p>
    </article>`;
  }
  const factGrid = ids => `<div class="mt-4 grid items-stretch gap-3 md:grid-cols-2">${ids.map(factCard).join("")}</div>`;
  const uniq = ids => ids.filter((v, i) => ids.indexOf(v) === i);

  function viewGoal() {
    const flowIds = uniq(G.flow.flatMap(s => s.ev));
    const toc = [["sec-plan", "Your plan"], ["sec-dates", "Earliest dates"], ["sec-billboard", "Billboard"], ["sec-grammy", "Grammys"], ["sec-cases", "Who has done it"], ["sec-odds", "Honest odds"]];
    const RUNG = ["md:min-h-[13rem]", "md:min-h-[15.5rem]", "md:min-h-[18rem]", "md:min-h-[20.5rem]"];
    return `<h1 class="h1">Billboard and the Grammys</h1>
      <p class="lede">An honest plan from the official rules and from South Asian artists who got there. Nothing here promises a chart place or an award.</p>
      <nav class="mt-5 flex flex-wrap gap-2" aria-label="On this page">${toc.map(t => `<a class="chip" href="#goal/${t[0]}">${t[1]}</a>`).join("")}</nav>

      <section class="mt-8 grid gap-3 md:grid-cols-2" aria-label="Two different games">
        <div class="card p-4 sm:p-5"><p class="eyebrow">Billboard</p><h2 class="mt-1 text-xl font-semibold tracking-tight">It counts. Nobody votes.</h2>
          <ul class="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed"><li>Official streams and sales are added up each week, Friday to Thursday.</li><li>A paid stream counts more than a free one.</li><li>You climb with a very large audience inside one week.</li></ul>
          <p class="mt-3 text-sm"><a class="link" href="#goal/sec-billboard">See how Billboard counts</a></p></div>
        <div class="card p-4 sm:p-5"><p class="eyebrow">Grammys</p><h2 class="mt-1 text-xl font-semibold tracking-tight">It is voted. Streams do not decide it.</h2>
          <ul class="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed"><li>A member or a registered media company must enter your recording.</li><li>Academy voting members vote in two rounds.</li><li>You get in through craft and the respect of other music makers. This line is my view.</li></ul>
          <p class="mt-3 text-sm"><a class="link" href="#goal/sec-grammy">See how the Grammys work</a></p></div>
      </section>

      <section id="sec-plan" class="mt-12" aria-labelledby="plan-h">
        <h2 id="plan-h" class="h2">Your plan in five stages</h2>
        <p class="sub">The order is my reading of the rules and the cases. Each action shows the facts behind it.</p>
        <ol class="mt-4 space-y-3">${G.plan.map(p => `<li class="card p-4 sm:p-5">
          <div class="flex items-center gap-3"><span class="badge">${p.n}</span><div class="min-w-0"><h3 class="font-semibold">${esc(p.name)}</h3><p class="text-xs text-dim">${esc(p.when)}</p></div></div>
          <p class="mt-3 text-[15px] leading-relaxed"><span class="eyebrow mr-2">Aim</span>${esc(p.aim)}</p>
          <ol class="mt-3 divide-y divide-line border-y border-line">${p.actions.map((a, i) => `<li class="py-3"><p class="text-[15px] leading-relaxed">${esc(a.t)}</p>${evList(a.ev, "plan" + p.n + "-" + i)}</li>`).join("")}</ol>
          ${p.exit.length ? `<div class="take mt-4"><p class="eyebrow">Move on when</p><ul class="mt-1 list-disc space-y-1 pl-5">${p.exit.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>` : ""}
        </li>`).join("")}</ol>
      </section>

      <section id="sec-dates" class="mt-12" aria-labelledby="dates-h">
        <h2 id="dates-h" class="h2">The earliest dates the rules allow</h2>
        <p class="sub">These are the first possible dates. They are not a forecast.</p>
        <ol class="card mt-4 divide-y divide-line">${G.dates.map(d => `<li class="grid gap-1 p-4 sm:grid-cols-[11rem_minmax(0,1fr)_8rem] sm:items-start sm:gap-4">
          <span class="font-medium">${esc(d.d)}</span>
          <span class="text-[15px] leading-relaxed">${esc(d.t)}${d.ev ? ` <a class="link whitespace-nowrap text-sm" href="#goal/${esc(d.ev)}">See the rule</a>` : ""}</span>
          <span class="pill justify-self-start sm:justify-self-end${d.k === "mine" ? " pill-mine" : ""}">${KIND_LABEL[d.k]}</span></li>`).join("")}</ol>
        <p class="mt-3 max-w-2xl text-sm leading-relaxed text-dim">${esc(G.dates_note)}</p>
      </section>

      <section id="sec-billboard" class="mt-12" aria-labelledby="bb-h">
        <h2 id="bb-h" class="h2">Billboard: the ladder</h2>
        <p class="sub">Start with the chart closest to your listeners. Each step up needs a larger audience.</p>
        <ol class="mt-4 grid gap-3 md:grid-cols-4 md:items-end">${G.ladder.map((r, i) => `<li class="card flex flex-col p-4 ${RUNG[i]}">
          <p class="eyebrow">Step ${r.n}</p><h3 class="mt-1 font-semibold leading-snug">${esc(r.name)}</h3>
          <p class="mt-1.5 text-sm leading-relaxed">${esc(r.what)}</p>
          <p class="mt-auto pt-3 text-xs leading-relaxed text-dim">Reached by: ${r.cases.map(factLink).join(", ")}</p>
          <p class="mt-1 text-xs leading-relaxed text-dim">Rules: ${r.ev.map(factLink).join(", ")}</p></li>`).join("")}</ol>
        <h3 class="mt-8 font-semibold">How Billboard counts</h3>${factGrid(G.bb)}
      </section>

      <section id="sec-grammy" class="mt-12" aria-labelledby="gr-h">
        <h2 id="gr-h" class="h2">Grammys: how an entry moves</h2>
        <p class="sub">Five gates between a release and a win.</p>
        <ol class="mt-4 grid gap-3 md:grid-cols-5">${G.flow.map((s, i) => `<li class="card flex flex-col p-4">
          <p class="flex items-center gap-2"><span class="badge">${i + 1}</span><span class="font-semibold">${esc(s.name)}</span></p>
          <p class="mt-2 text-sm leading-relaxed">${esc(s.what)}</p>
          <p class="mt-auto pt-3 text-xs leading-relaxed text-dim">Rules: ${s.ev.map(factLink).join(", ")}</p></li>`).join("")}</ol>
        <h3 class="mt-8 font-semibold">The rules behind each gate</h3>${factGrid(flowIds)}
        <h3 class="mt-8 font-semibold">Categories that could fit your music</h3>${factGrid(G.fit)}
        <h3 class="mt-8 font-semibold">Joining the Recording Academy</h3>${factGrid(G.join)}
      </section>

      <section id="sec-cases" class="mt-12" aria-labelledby="cases-h">
        <h2 id="cases-h" class="h2">Who has done it</h2>
        <p class="sub">South Asian artists, and what each case shows.</p>
        <h3 class="mt-6 font-semibold">Grammy wins and nominations</h3>${factGrid(G.cases_grammy)}
        <h3 class="mt-8 font-semibold">Chart entries and reach</h3>${factGrid(G.cases_chart)}
      </section>

      <section id="sec-odds" class="mt-12" aria-labelledby="odds-h">
        <h2 id="odds-h" class="h2">Honest odds</h2>
        <ul class="card mt-4 divide-y divide-line">${G.odds.map(o => `<li class="grid gap-1.5 p-4 sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:gap-4"><span class="pill justify-self-start self-start${o.mine ? " pill-mine" : ""}">${o.mine ? "My view" : "Sourced"}</span>
          <span class="text-[15px] leading-relaxed">${esc(o.t)}${o.ev ? ` <a class="link whitespace-nowrap text-sm" href="#goal/${esc(o.ev)}">See the case</a>` : ""}</span></li>`).join("")}</ul>
        <h3 class="mt-8 font-semibold">What I could not find or check</h3>
        <ul class="mt-3 max-w-3xl list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-dim">${G.gaps.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
      </section>`;
  }

  // ---- 5 songs ----------------------------------------------------------------------------------
  const Y = SR.year;
  const FIT = [["voice", "Voice fit"], ["pitch", "Pitch risk"], ["skills", "New skills"], ["live", "On stage"]];
  const pct = v => (v * 100).toFixed(3) + "%";
  const stepLink = s => `<a class="link" href="#path/${esc(s.id)}">${esc(s.t)}</a>`;
  const myView = (text, cls) => `<p class="take leading-relaxed ${cls || ""}"><span class="pill pill-mine mr-2 align-middle">My view</span>${esc(text)}</p>`;

  function laneBody(l) {
    const rows = [
      ["Why it fits", `<ul class="space-y-3">${l.why.map(evRow).join("")}</ul>`],
      ["Borrow", `<ul class="space-y-2.5">${l.borrow.map(e => `<li><p class="leading-relaxed">${esc(e.x)}</p>${evBits(e)}</li>`).join("")}</ul>`],
      ["Recipe", l.recipe.map(r => `<p class="leading-relaxed"><span class="text-dim">${esc(r[0])}:</span> ${esc(r[1])}</p>`).join("")
        + '<p class="mt-1 text-xs text-dim">The tempo range is my starting point.</p>'],
      ["Practise", `<ul class="list-disc space-y-1.5 pl-5 leading-relaxed">${l.practise.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
        <p class="mt-2.5 flex items-start gap-2"><span class="pill pill-gate mt-0.5">${I.lock}Gate</span><span class="min-w-0 leading-relaxed">${esc(l.gate)}</span></p>`],
      ["Learn", `<p class="leading-relaxed">${esc(l.learn.topic)}</p><p class="mt-1 text-sm leading-relaxed text-dim">Path steps: ${l.learn.steps.map(stepLink).join(SEP)}</p>`],
      ["Study", `<ul class="space-y-2.5">${l.study.map(r => `<li><p><span class="font-medium">${esc(r[0])}</span><span class="text-dim"> · ${esc(r[1])}</span><span class="pill ml-2 align-middle">${esc(r[3])}</span></p>
          <p class="leading-relaxed">${esc(r[2])}</p></li>`).join("")}</ul>
        <p class="mt-2 text-xs leading-relaxed text-dim">From your benchmark library. Take the technique, never the melody or the words.</p>`],
      ["Proof", `<ul class="space-y-3">${l.proof.map(evRow).join("")}</ul>`],
      ["Risk", `<p class="leading-relaxed">${esc(l.risk)}</p>`],
    ];
    return `<dl class="grid grid-cols-2 gap-x-4 gap-y-3 md:grid-cols-4">${FIT.map(f => `<div><dt class="eyebrow">${f[1]}</dt><dd class="mt-0.5 font-medium leading-snug">${esc(l.fit[f[0]])}</dd></div>`).join("")}</dl>
      <dl class="kv mt-4 border-t border-line pt-2 text-[15px]">${rows.map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join("")}</dl>`;
  }
  function laneCard(l) {
    const k = "ln:" + l.id, open = ui.open.has(k), s = l.slot;
    return `<li id="lane-${esc(l.id)}" class="card">
      <button type="button" class="flex w-full items-start gap-3 p-4 text-left sm:px-5" data-act="tog" data-k="${esc(k)}" data-fk="${esc(k)}" aria-expanded="${open}">
        <span class="badge">${l.n}</span>
        <span class="min-w-0 flex-1"><span class="block font-semibold">${esc(l.name)}</span>
          <span class="mt-0.5 block text-sm leading-relaxed text-dim">${esc(l.what)}</span>
          <span class="mt-1 block text-xs text-dim">Song ${s.n}${s.title ? " · " + esc(s.title) : ""} · out ${esc(s.release)}</span></span>
        <span class="mt-1.5">${I.chev(open)}</span>
      </button>
      ${open ? `<div class="border-t border-line p-4 sm:p-5">${laneBody(l)}</div>` : ""}
    </li>`;
  }
  function laneTable() {
    return `<div class="card mt-4 px-4 py-2 sm:px-5">
      <table class="tbl"><thead><tr><th scope="col" class="pr-3 align-bottom">Lane</th><th scope="col" class="pr-3 align-bottom">Voice fit</th><th scope="col" class="pr-3 align-bottom">Pitch risk</th><th scope="col" class="align-bottom sm:pr-3">New skills</th>
        <th scope="col" class="hidden pr-3 align-bottom md:table-cell">On stage</th><th scope="col" class="hidden text-right align-bottom sm:table-cell">Release</th></tr></thead>
      <tbody>${Y.lanes.map(l => `<tr><td class="pr-3"><a class="link" href="#year/lane-${esc(l.id)}">${l.n}. ${esc(l.name)}</a></td>
        <td class="pr-3">${esc(l.fit.voice)}</td><td class="pr-3">${esc(l.fit.pitch)}</td><td class="sm:pr-3">${esc(l.fit.skills)}</td>
        <td class="hidden pr-3 md:table-cell">${esc(l.fit.live)}</td><td class="hidden whitespace-nowrap text-right tabular-nums sm:table-cell">${esc(l.slot.release_s)}</td></tr>`).join("")}</tbody></table>
    </div>
    <p class="mt-2 text-xs leading-relaxed text-dim">Pitch risk: how much the style shows a note that is out of tune. The ratings are my view.</p>`;
  }

  function calendar() {
    const c = Y.cal, tbl = ui.table.has("cal");
    const now = (Date.now() - Date.parse(c.d0)) / (Date.parse(c.d1) - Date.parse(c.d0));
    const who = r => (r.lane ? "Song " + r.n + ", " + r.name : "Spare slot " + r.n);
    const today = now > 0 && now < 1 ? `<span class="pointer-events-none absolute -inset-y-0.5 w-0.5 -translate-x-1/2 bg-ink" style="left:${pct(now)}" aria-hidden="true"></span>` : "";
    const seg = (a, b, cls) => `<span class="absolute inset-y-0 ${cls}" style="left:calc(${pct(a)} + 1px);width:calc(${pct(b - a)} - 2px)"></span>`;
    const row = r => {
      const tip = who(r) + ": start " + r.start + ", listener test " + r.test + ", upload " + r.upload + ", release " + r.release;
      const bars = r.lane
        ? seg(r.x[0], r.x[1], "rounded-l bg-g3") + seg(r.x[1], r.x[2], "bg-g4") + seg(r.x[2], r.x[3], "rounded-r bg-g5")
        : seg(r.x[0], r.x[3], "rounded border border-dashed border-dim");
      return `<li class="rounded py-1.5" tabindex="0" data-tip="${esc(tip)}" aria-label="${esc(tip)}">
        <div class="flex items-baseline justify-between gap-3 text-sm"><span class="min-w-0 truncate"><span class="font-medium">${r.n}. ${esc(r.name)}</span>${r.title ? `<span class="text-dim"> · ${esc(r.title)}</span>` : ""}</span>
          <span class="shrink-0 text-xs tabular-nums text-dim">out ${esc(r.release_s)}</span></div>
        <div class="relative mt-1.5 h-3 rounded bg-panel2">${bars}${today}<span data-tip-at class="absolute inset-y-0" style="left:${pct(r.x[0])};width:${pct(r.x[3] - r.x[0])}"></span></div></li>`;
    };
    const chart = `<div class="relative mt-4">
        <div class="relative h-4 text-[11px] font-semibold leading-4 text-dim" aria-hidden="true">${c.months.filter(m => m.y).map(m => `<span class="absolute pl-1" style="left:${pct(m.x)}">${m.y}</span>`).join("")}</div>
        <div class="relative h-5 border-b border-line text-[11px] leading-5 text-dim" aria-hidden="true">${c.months.map(m => `<span class="absolute inset-y-0 border-l border-line pl-1" style="left:${pct(m.x)}"><span class="sm:hidden">${m.l.charAt(0)}</span><span class="hidden sm:inline">${m.l}</span></span>`).join("")}</div>
        <ol class="mt-2">${c.rows.map(row).join("")}
          <li class="py-1.5"><div class="text-sm"><span class="font-medium">Voice checks</span><span class="text-dim"> · ${c.checks.length} Saturdays</span></div>
            <div class="relative mt-1.5 h-3 rounded bg-panel2">${c.checks.map(k => `<span class="absolute inset-y-0 flex w-5 -translate-x-1/2 items-center justify-center rounded" style="left:${pct(k.x)}" tabindex="0" data-tip="${esc(k.d + ": " + k.t)}" aria-label="${esc(k.d + ": " + k.t)}"><span class="block h-2 w-2 rotate-45 bg-ink"></span></span>`).join("")}${today}</div></li></ol>
      </div>`;
    const cell = (label, full, short) => `<div><span class="eyebrow block sm:sr-only">${label}</span><span class="block text-sm tabular-nums"><span class="sm:hidden">${esc(short)}</span><span class="hidden sm:inline">${esc(full)}</span></span></div>`;
    const GRID = "sm:grid sm:grid-cols-[minmax(0,1fr)_repeat(4,7.75rem)] sm:gap-x-3";
    const table = `<div class="mt-4">
        <div class="eyebrow hidden border-b border-line pb-1.5 ${GRID}" aria-hidden="true"><span>Song</span><span>Start</span><span>Listener test</span><span>Upload by</span><span>Release</span></div>
        <ol class="divide-y divide-line">${c.rows.map(r => `<li class="py-2.5 sm:items-baseline ${GRID}">
          <p class="text-sm"><span class="font-medium">${r.n}. ${esc(r.name)}</span>${r.title ? `<span class="text-dim"> · ${esc(r.title)}</span>` : ""}</p>
          <div class="mt-1.5 grid grid-cols-4 gap-2 sm:contents">${cell("Start", r.start, r.start_s)}${cell("Test", r.test, r.test_s)}${cell("Upload", r.upload, r.upload_s)}${cell("Release", r.release, r.release_s)}</div></li>`).join("")}</ol>
        <p class="eyebrow mt-4 border-t border-line pt-3">Voice checks</p>
        <ul class="mt-1.5 space-y-1 text-sm leading-relaxed">${c.checks.map(k => `<li><span class="font-medium tabular-nums">${esc(k.d)}</span><span class="text-dim"> · ${esc(k.t)}</span></li>`).join("")}</ul>
      </div>`;
    const key = (mark, label) => `<li class="flex items-center gap-1.5">${mark}${label}</li>`;
    const legend = `<ul class="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-line pt-3 text-xs text-dim" aria-label="Key">
        ${key('<span class="inline-block h-2.5 w-2.5 rounded-sm bg-g3"></span>', "Write and test")}
        ${key('<span class="inline-block h-2.5 w-2.5 rounded-sm bg-g4"></span>', "Produce and upload")}
        ${key('<span class="inline-block h-2.5 w-2.5 rounded-sm bg-g5"></span>', "Tease and release")}
        ${key('<span class="inline-block h-2.5 w-3.5 rounded-sm border border-dashed border-dim"></span>', "Spare slot")}
        ${key('<span class="mx-0.5 inline-block h-2 w-2 rotate-45 bg-ink"></span>', "Voice check")}
        ${key('<span class="mx-1 inline-block h-3 w-0.5 bg-ink"></span>', "Today")}
      </ul>`;
    return `<div class="card mt-4 p-4 sm:p-5">
      <div class="flex items-center justify-between gap-3">
        <p class="min-w-0 text-sm text-dim">${tbl ? "Start and listener test are Mondays. Upload and release are Fridays." : "One bar per song, from its first week to its release."}</p>
        <button type="button" class="btn-mini" data-act="table" data-id="cal" data-fk="tbl-cal" aria-pressed="${tbl}">${tbl ? "Show chart" : "Show table"}</button>
      </div>
      ${tbl ? table : chart + legend}
    </div>
    <p class="mt-3 max-w-2xl text-sm leading-relaxed text-dim">${esc(c.note)}</p>`;
  }

  function viewYear() {
    const n = Y.now, ind = Y.india, song1 = (window.SR_MY_SONGS || []).find(x => x.n === 1);
    const toc = [["sec-now", "Song 1 now"], ["sec-lanes", "The five lanes"], ["sec-cal", "Calendar"], ["sec-makers", "The makers"], ["sec-india", "India in 2026"], ["sec-after", "After song 5"]];
    const MK = "md:grid md:grid-cols-[13rem_minmax(0,1fr)_minmax(0,18rem)] md:gap-5";
    return `<h1 class="h1">${esc(Y.head.title)}</h1>
      <p class="lede">${esc(Y.head.lede)}</p>
      <nav class="mt-5 flex flex-wrap gap-2" aria-label="On this page">${toc.map(t => `<a class="chip" href="#year/${t[0]}">${t[1]}</a>`).join("")}</nav>

      <section id="sec-voice" class="mt-8" aria-labelledby="voice-h">
        <h2 id="voice-h" class="h2">Your voice picks the lanes</h2>
        <p class="sub">${esc(Y.voice_note)}</p>
        <dl class="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">${Y.voice.map(t => `<div class="card flex flex-col-reverse justify-end p-4"><dt class="mt-1 text-sm leading-snug text-dim">${esc(t.l)}</dt><dd class="text-xl font-semibold tracking-tight sm:text-2xl">${esc(t.v)}</dd></div>`).join("")}</dl>
      </section>

      <section id="sec-now" class="mt-12" aria-labelledby="now-h">
        <h2 id="now-h" class="h2">Song 1: do this next</h2>
        <p class="sub">${song1 ? "From your song folder. Updated " + esc(song1.updated || "") + "." : "From your schedule. Checked on " + esc(n.checked) + "."}</p>
        <div class="card mt-4 p-4 sm:p-5">
          <div class="flex items-center gap-3"><span class="badge">1</span><div class="min-w-0"><h3 class="font-semibold">${esc((song1 && song1.title) || n.title || Y.lanes[0].name)}</h3><p class="text-xs text-dim">${song1 || n.title ? esc(Y.lanes[0].name) + " · " : ""}${esc(song1 && song1.state ? song1.state : cap(n.state))}</p></div></div>
          ${n.lines.length ? `<ul class="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed">${n.lines.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
          ${song1 ? `<h4 class="eyebrow mt-5">In this order</h4><div class="mt-2 border-y border-line">${nextList(song1)}</div>` : `<h4 class="eyebrow mt-5">By these dates</h4>
          <ol class="mt-2 divide-y divide-line border-y border-line">${n.todo.map(t => `<li class="grid gap-1 py-3 sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:gap-4"><span class="text-sm font-semibold tabular-nums sm:pt-0.5">${esc(t.by)}</span>
            <div class="min-w-0"><p class="text-[15px] leading-relaxed">${esc(t.t)}</p><p class="mt-0.5 text-xs text-dim">Path step: ${stepLink(t.to)}</p></div></li>`).join("")}</ol>`}
          <p class="take mt-4 leading-relaxed"><span class="eyebrow mr-2">Rule</span>${esc(n.rule)}</p>
          ${song1 ? `<p class="mt-4"><a class="btn-ghost" href="#songs/${esc(song1.slug)}">Open the plan for ${esc(song1.title)}</a></p>` : ""}
        </div>
      </section>

      <section id="sec-lanes" class="mt-12" aria-labelledby="lanes-h">
        <h2 id="lanes-h" class="h2">The five lanes</h2>
        <p class="sub">${esc(Y.lanes_note)}</p>
        ${laneTable()}
        <ol class="mt-6 space-y-3">${Y.lanes.map(laneCard).join("")}</ol>
        <p class="mt-3 text-xs leading-relaxed text-dim">Study tags: Sing fits your range. Transpose needs a new key first. Study is for the idea only.</p>
      </section>

      <section id="sec-cal" class="mt-12" aria-labelledby="cal-h">
        <h2 id="cal-h" class="h2">Seven Fridays, five songs, two spare</h2>
        <p class="sub">Each song takes about 14 weeks from first idea to release. The songs overlap.</p>
        ${calendar()}
      </section>

      <section id="sec-makers" class="mt-12" aria-labelledby="uq-h">
        <h2 id="uq-h" class="h2">What makes them different</h2>
        <p class="sub">Eight makers, from their sourced facts. The Take this lines are my suggestions.</p>
        <div class="card mt-4">
          <div class="eyebrow hidden border-b border-line px-4 py-2 sm:px-5 ${MK}" aria-hidden="true"><span>Maker</span><span>What is different</span><span>Take this</span></div>
          <ul class="divide-y divide-line">${Y.unique.map(u => `<li class="space-y-2 p-4 sm:px-5 md:space-y-0 ${MK}">
            <div class="min-w-0"><a class="font-semibold hover:underline" href="#makers/${esc(u.id)}">${esc(u.name)}</a>
              <p class="mt-0.5 text-xs leading-relaxed text-dim">${esc(cap(u.role))}${u.known.length ? " · " + esc(u.known.join(", ")) : ""}</p></div>
            <div class="min-w-0"><p class="text-[15px] leading-relaxed">${esc(u.diff)}</p>${evList(u.ev, "uq-" + u.id)}</div>
            <div class="min-w-0"><p class="take leading-relaxed">${esc(u.take)}</p>
              <p class="mt-2 text-xs leading-relaxed text-dim">Use it in: ${u.lanes.map(l => `<a class="link" href="#year/lane-${esc(l.id)}">${esc(l.name)}</a>`).join(SEP)}</p></div></li>`).join("")}</ul>
        </div>
        <p class="mt-3 max-w-2xl text-sm leading-relaxed text-dim">${esc(Y.unique_note)} <a class="link" href="#makers">See all ${PH.mk_n} profiles</a>.</p>
      </section>

      <section id="sec-india" class="mt-12" aria-labelledby="india-h">
        <h2 id="india-h" class="h2">What India played in 2026</h2>
        <p class="sub">The 10 most-streamed songs in India on Spotify, as reported by ${ind.src.map(x => srcLink(x[0], x[1])).join(" and ")}. I did not read Spotify's own page.</p>
        <div class="mt-4 grid items-start gap-3 md:grid-cols-2">
          <ol class="card divide-y divide-line">${ind.top.map(r => `<li class="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-3 px-4 py-2.5"><span class="text-sm tabular-nums leading-6 text-dim">${r[0]}</span>
            <span class="min-w-0"><span class="block font-medium">${esc(r[1])}</span><span class="block text-sm leading-snug text-dim">${esc(r[2])}</span></span></li>`).join("")}</ol>
          <div class="card p-4 sm:p-5"><h3 class="font-semibold">What the reports say</h3>
            <ul class="mt-3 space-y-3">${ind.facts.map(evRow).join("")}</ul>
            ${myView(ind.mine, "mt-4")}</div>
        </div>
      </section>

      <section id="sec-after" class="mt-12" aria-labelledby="after-h">
        <h2 id="after-h" class="h2">After song 5: choose your lane</h2>
        <p class="sub">Compare the five songs on four numbers you already log.</p>
        <ol class="card mt-4 divide-y divide-line">${Y.after.rows.map(r => `<li class="grid gap-1 p-4 sm:grid-cols-[8.5rem_minmax(0,1fr)_minmax(0,15rem)] sm:gap-4 sm:px-5">
          <span class="font-medium">${esc(r.m)}</span><span class="text-[15px] leading-relaxed">${esc(r.how)}</span><span class="text-sm leading-relaxed text-dim">Path step: ${stepLink(r.to)}</span></li>`).join("")}</ol>
        ${myView(Y.after.rule, "mt-3")}
        <h3 class="mt-8 font-semibold">Not this year</h3>
        <p class="sub">My view, from your voice report.</p>
        <ul class="card mt-3 divide-y divide-line">${Y.skip.map(x => `<li class="grid gap-1 p-4 sm:grid-cols-2 sm:gap-4 sm:px-5"><span class="font-medium leading-snug">${esc(x.t)}</span><span class="text-[15px] leading-relaxed text-dim">${esc(x.why)}</span></li>`).join("")}</ul>
      </section>`;
  }

  // ---- my songs ---------------------------------------------------------------------------------
  // data/my-songs.js is written by arrangement_map.py --site in the music-mentor repo, one entry per song.
  const STG = P.phases.filter(p => p.n !== null);
  const ST = { done: "Done", partial: "Part done", early: "Early draft", missing: "Not started" };
  const FAM = {
    vocal: ["border-g1/60 bg-g1/25", "border-g1/50 bg-g1/10", "Voice"], guitar: ["border-g2/60 bg-g2/25", "border-g2/50 bg-g2/10", "Main instrument"],
    melodic: ["border-g3/60 bg-g3/25", "border-g3/50 bg-g3/10", "Melody"], low: ["border-g5/60 bg-g5/25", "border-g5/50 bg-g5/10", "Bass"],
    drums: ["border-g4/60 bg-g4/25", "border-g4/50 bg-g4/10", "Percussion"],
  };
  const hi = s => `<span lang="hi">${esc(s)}</span>`;
  const stageOf = s => STG.find(p => p.n === (s.roadmap && s.roadmap.current)) || null;
  const stState = (s, n) => (s.roadmap && s.roadmap.status && s.roadmap.status[n]) || "missing";
  const songNext = s => (s.next || []).find(n => !(n.step && state.done[n.step])) || null;
  const pathStep = id => { const x = flat.find(f => f.s.id === id); return x ? x.s : null; };
  const siteLink = (to, text) => `<a class="link" href="#${esc(to)}">${esc(text)}</a>`;
  const laneOf = s => Y.lanes.find(l => l.id === s.lane) || null;

  function songCard(s) {
    const st = stageOf(s), nx = songNext(s), ln = laneOf(s);
    return `<li class="card p-4 sm:p-5">
      <div class="flex items-start gap-3">${s.n ? `<span class="badge">${esc(s.n)}</span>` : ""}
        <div class="min-w-0 flex-1"><h2 class="text-lg font-semibold tracking-tight"><a class="hover:underline" href="#songs/${esc(s.slug)}">${hi(s.title_display || s.title)}</a></h2>
          <p class="text-sm text-dim">${s.title_display ? esc(s.title) + SEP : ""}${ln ? esc(ln.name) : ""}</p></div>
        ${st ? `<span class="pill shrink-0">Stage ${st.n} of 17${SEP}${esc(st.name)}</span>` : ""}</div>
      ${s.state ? `<p class="mt-3 text-[15px] leading-relaxed">${esc(s.state)}</p>` : ""}
      ${nx ? `<p class="take mt-3 leading-relaxed"><span class="eyebrow mr-2">Next</span>${esc(nx.t)}</p>` : ""}
      <div class="mt-4 flex flex-wrap items-center gap-2"><a class="btn" href="#songs/${esc(s.slug)}">Open the song plan</a>
        <span class="text-xs text-dim">${esc(mmss(s.length_seconds))} planned${SEP}${esc(s.bpm)} BPM${s.updated ? SEP + "updated " + esc(s.updated) : ""}</span></div>
    </li>`;
  }

  function songsHome() {
    return `<h1 class="h1">My songs</h1>
      <p class="lede">Each song you are making, with its stage, next steps, lyrics and arrangement map. The path, the lanes and the research are in the other tabs.</p>
      ${MY.length ? `<ol class="mt-6 space-y-3">${MY.map(songCard).join("")}</ol>` : `<p class="card mt-6 p-5 text-dim">No songs yet.</p>`}
      ${GEN.genres.length ? `<section id="genres" class="mt-12" aria-labelledby="gen-h">
        <h2 id="gen-h" class="h2">Song types</h2>
        <p class="sub">${GEN.genres.length} types in ${GEN.families.length} families, each with what it usually uses, songs to hear it in and the Logic Pro genre button that matches. Use them in any song's arrangement map.</p>
        <p class="mt-3"><a class="btn" href="#songs/types">See all ${GEN.genres.length} on one page</a></p>
        <div class="mt-3 space-y-2">${GEN.families.map(f => { const k = "gf:" + f.id, open = ui.open.has(k), list = GEN.genres.filter(x => x.fam === f.id);
          return `<div class="card"><button type="button" class="flex w-full items-center gap-3 p-4 text-left sm:px-5" data-act="tog" data-k="${k}" data-fk="${k}" aria-expanded="${open}"><span class="min-w-0 flex-1"><span class="block font-semibold">${esc(f.name)}</span><span class="block text-sm text-dim">${esc(list.map(x => x.name).join(", "))}</span></span>${I.chev(open)}</button>
            ${open ? `<ul class="divide-y divide-line border-t border-line">${list.map(x => `<li class="grid gap-1 p-4 sm:px-5 md:grid-cols-[11rem_minmax(0,1fr)_minmax(0,1fr)] md:gap-4"><div><p class="font-medium">${esc(x.name)}</p><p class="text-xs tabular-nums text-dim">${x.bpm[0]} to ${x.bpm[1]} BPM</p></div>
              <div class="min-w-0"><p class="text-[15px] leading-relaxed">${esc(x.use)}</p><p class="mt-1 text-xs text-dim">${esc(logicLine(x))}</p></div><p class="text-sm leading-relaxed">${genreSongs(x)}</p></li>`).join("")}</ul>` : ""}</div>`; }).join("")}</div>
        <p class="take mt-3 leading-relaxed"><span class="pill pill-mine mr-2 align-middle">My view</span>${esc(GEN.note)} ${GEN.note_src ? srcLink(GEN.note_src[0], GEN.note_src[1]) : ""}</p>
      </section>` : ""}
      <section class="mt-12" aria-labelledby="add-h">
        <h2 id="add-h" class="h2">Add or update a song</h2>
        <p class="sub">Songs are not typed in here. They come from your song folders in the music-mentor repo.</p>
        <ol class="card mt-4 list-decimal space-y-2 p-5 pl-9 text-[15px] leading-relaxed">
          <li>Open a Claude session on the music-mentor repo.</li>
          <li>Say: “Add my new song to the Song Roadmap site”, or “Update Teri Hi Baatein on the site”.</li>
          <li>Claude fills the song folder, runs the arrangement map tool with the site option, and pushes. The song then shows here.</li>
        </ol>
      </section>`;
  }

  function songStages(s) {
    const cur = s.roadmap ? s.roadmap.current : null, notes = (s.roadmap && s.roadmap.notes) || {};
    return `<ol class="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-6">${STG.map(p => {
      const state = stState(s, p.n), here = p.n === cur;
      const mark = state === "done" ? `<span class="text-good">${I.check}</span>` : "";
      return `<li><a href="#path/phase-${p.id}" class="card flex h-full flex-col p-3 hover:bg-panel2${here ? " !border-ink" : ""}"${notes[p.n] ? ` data-tip="${esc(notes[p.n])}"` : ""}>
        <span class="flex items-center justify-between gap-1 text-xs tabular-nums text-dim"><span>Stage ${p.n}</span>${mark}</span>
        <span class="mt-0.5 text-sm font-medium leading-snug">${esc(p.name)}</span>
        <span class="mt-auto pt-2 text-xs ${here ? "font-semibold text-ink" : "text-dim"}">${here ? "You are here" : ST[state] || ST.missing}</span></a></li>`;
    }).join("")}</ol>
    ${cur != null && notes[cur] ? `<p class="take mt-3 leading-relaxed"><span class="eyebrow mr-2">Stage ${cur}</span>${esc(notes[cur])}</p>` : ""}`;
  }

  // sound picker: each part offers choices; the pick is saved in this browser
  const pickKey = (s, t) => s.slug + ":" + t.id;
  // The genre library, with this browser's own edits and added types laid over the shipped list.
  const GEN0 = window.SR_GENRES || { families: [], genres: [], roles: {} };
  const GEN = Object.assign({}, GEN0);
  function buildGen() {
    const fix = x => ({ id: String(x.id), fam: String(x.fam || "mine"), name: String(x.name || "My type"), use: String(x.use || ""), logic: String(x.logic || ""),
      bpm: [Number(x.bpm && x.bpm[0]) || 60, Number(x.bpm && x.bpm[1]) || 120],
      songs: (Array.isArray(x.songs) ? x.songs : []).filter(y => Array.isArray(y) && y[0]).map(y => [String(y[0]), String(y[1] || "")]),
      parts: Object.fromEntries(Object.keys(GEN0.roles).map(k => [k, x.parts && x.parts[k] ? String(x.parts[k]) : null])) });
    const mine = state.gen.added.map(x => Object.assign(fix(x), { fam: "mine", mine: true }));
    GEN.genres = GEN0.genres.map(g => (state.gen.edits[g.id] ? Object.assign(fix(Object.assign({}, g, state.gen.edits[g.id])), { fam: g.fam, edited: true }) : g)).concat(mine);
    GEN.families = GEN0.families.concat(mine.length ? [{ id: "mine", name: "My own types" }] : []);
  }
  buildGen();
  // song types a song's folder marks as a good fit: { genre id: [song title, why] }
  const fitsOf = id => MY.filter(s => (s.fits || []).some(f => f.id === id)).map(s => { const f = s.fits.find(f => f.id === id); return [s.title, f.why || "", f.fit === "try" ? "Worth a try for" : "Closest to"]; });
  function optsOf(s, t) {
    if (!t.options || !t.options.length) return null;
    const v = state.pick[pickKey(s, t)];
    if (typeof v === "string" && !t.options.some(o => o.n === v)) {
      const g = curType(s);
      return [{ n: v, where: "Search the Library (Y) and the loops (O) for it.", why: g ? "The usual choice in " + g.name.toLowerCase() + "." : "" }].concat(t.options);
    }
    return t.options;
  }
  function picked(s, t) {
    const list = optsOf(s, t);
    if (!list) return null;
    const v = state.pick[pickKey(s, t)];
    return (typeof v === "string" ? list.find(o => o.n === v) : list[Number(v) || 0]) || list[0];
  }
  const isOut = o => !!o && /^leave it out/i.test(o.n);
  // song type: a genre from the library sets the sound of every part; a part can still be changed after
  function curType(s) {
    const id = state.kind[s.slug];
    return id === "custom" ? null : GEN.genres.find(x => x.id === (id || s.genre)) || null;
  }
  const genreSongs = g => g.songs.map((x, i) => `${esc(x[0])} <span class="text-dim">by ${esc(x[1])}</span>${i ? "" : ' <span class="pill align-middle">Best known</span>'}`).join(SEP);
  const logicLine = g => (g.logic ? "Loop browser (O), Genre, " + g.logic + "." : "No matching Genre button. Use the Instrument tab of the Loop browser instead.");
  function setType(s, id) {
    const g = GEN.genres.find(x => x.id === id);
    if (!g) return;
    s.tracks.forEach(t => {
      if (!t.options || !(t.id in g.parts)) return;
      const want = g.parts[t.id];
      state.pick[pickKey(s, t)] = want == null ? (t.options.find(isOut) || { n: "Leave it out" }).n : want;
    });
    state.kind[s.slug] = id;
    save();
  }
  const FIT_TAG = { close: "Closest to your song", try: "Worth a try" };
  function typeOptions(s) {
    const g = curType(s), fits = (s.fits || []).filter(f => GEN.genres.some(x => x.id === f.id)), lvl = id => (fits.find(f => f.id === id) || {}).fit;
    const opt = (x, top) => `<option value="${esc(x.id)}"${x === g && (top || !lvl(x.id)) ? " selected" : ""}>${esc(x.name)}${lvl(x.id) ? " · " + FIT_TAG[lvl(x.id)] : ""}</option>`;
    const top = k => { const l = fits.filter(f => f.fit === k); return l.length ? `<optgroup label="${FIT_TAG[k]}">${l.map(f => opt(GEN.genres.find(x => x.id === f.id), true)).join("")}</optgroup>` : ""; };
    return `${g ? "" : '<option value="custom" selected>Your own mix</option>'}${top("close")}${top("try")}${GEN.families.map(f => `<optgroup label="${esc(f.name)}">${GEN.genres.filter(x => x.fam === f.id).map(x => opt(x)).join("")}</optgroup>`).join("")}`;
  }
  function typePicker(s) {
    if (!GEN.genres.length) return "";
    const g = curType(s), off = g && (s.bpm < g.bpm[0] || s.bpm > g.bpm[1]);
    return `<div class="rounded-xl border border-line bg-panel2/50 p-4">
      <div class="grid gap-2 md:grid-cols-[9rem_minmax(0,17rem)_minmax(0,1fr)] md:items-center md:gap-4">
        <label class="font-semibold" for="song-type">Song type</label>
        <select id="song-type" class="field" data-chg="kind" data-song="${esc(s.slug)}" data-fk="song-type">${typeOptions(s)}</select>
        <p class="text-sm text-dim">${GEN.genres.length} types in ${GEN.families.length} families. Pick one and every part below changes to match. <a class="link" href="#songs/types">See them all on one page</a>.</p></div>
      ${g ? `<dl class="kv mt-3 text-[15px]"><div><dt>Sounds like</dt><dd>${genreSongs(g)}</dd></div>
        <div><dt>They use</dt><dd>${esc(g.use)}</dd></div>
        <div><dt>Tempo</dt><dd>Usually ${g.bpm[0]} to ${g.bpm[1]} BPM. ${off ? `<span class="pill pill-gate align-middle">Your song is at ${esc(s.bpm)} BPM</span>` : `Your song, at ${esc(s.bpm)} BPM, sits inside that.`}</dd></div>
        ${(s.fits || []).some(f => f.id === g.id) ? `<div><dt>For your song</dt><dd><span class="pill align-middle">${FIT_TAG[s.fits.find(f => f.id === g.id).fit]}</span> ${esc(s.fits.find(f => f.id === g.id).why || "")}</dd></div>` : ""}
        <div><dt>In Logic</dt><dd>${esc(logicLine(g))}</dd></div></dl>` : `<p class="mt-3 text-sm text-dim">You changed single parts, so this is your own mix. Pick a type to start again from it.</p>`}
    </div>`;
  }
  function soundPicker(s) {
    const parts = s.tracks.filter(t => t.options && t.options.length);
    if (!parts.length) return "";
    return `<h3 class="mt-8 font-semibold">Choose your sounds</h3>
      <p class="sub">Nothing here is fixed. Pick one sound for each part and the chart follows. Your picks are saved in this browser.</p>
      <ul class="mt-3 divide-y divide-line rounded-xl border border-line">${parts.map(t => { const o = picked(s, t), k = pickKey(s, t);
        return `<li class="grid gap-2 p-4 md:grid-cols-[9rem_minmax(0,17rem)_minmax(0,1fr)] md:items-start md:gap-4">
          <label class="text-sm font-semibold md:pt-2" for="pick-${esc(t.id)}">${esc(t.role || t.name)}</label>
          <select id="pick-${esc(t.id)}" class="field" data-chg="pick" data-k="${esc(k)}" data-fk="pick-${esc(t.id)}">${optsOf(s, t).map(x => `<option value="${esc(x.n)}"${x === o ? " selected" : ""}>${esc(x.n)}</option>`).join("")}</select>
          <p class="min-w-0 text-sm leading-relaxed">${esc(o.why || "")}${o.where ? `<span class="mt-0.5 block text-dim">${esc(o.where)}</span>` : ""}</p></li>`; }).join("")}</ul>
      <p class="take mt-3 leading-relaxed"><span class="eyebrow mr-2">In Logic Pro</span>Press Y to open the Library and O to open the loops. Apple lists 5,953 patches, 13,552 loops and 3,556 Alchemy presets; your own Loop browser showed 35,532 items on 30 December 2026. So each choice above has many versions to try. More sounds download from Logic Pro, Sound Library. ${srcLink("Apple, Logic Pro specs", "https://www.apple.com/logic-pro/specs/")}. The counts can differ in your version.</p>`;
  }

  // chart edits: each box (one part in one section) can be set to on, soft or off; saved in this browser
  const cellKey = (s, t, x) => s.slug + ":" + t.id + ":" + x.id;
  const hasEdits = s => Object.keys(state.arr).some(k => k.startsWith(s.slug + ":"));
  function cellState(s, t, x) {
    const v = state.arr[cellKey(s, t, x)];
    if (v) return v;
    const own = t.regions.filter(g => g.section === x.id);
    return !own.length ? "off" : own.every(g => g.soft) ? "soft" : "on";
  }
  function regionsOf(s, t) {
    return s.sections.flatMap(x => {
      const v = state.arr[cellKey(s, t, x)];
      if (!v) return t.regions.filter(g => g.section === x.id);
      return v === "off" ? [] : [{ section: x.id, start: x.start, len: x.bars, soft: v === "soft", label: v === "soft" ? "Soft" : "On" }];
    });
  }
  const CELL_NEXT = { off: "on", on: "soft", soft: "off" }, CELL_SAY = { off: "not playing", on: "playing", soft: "playing softly" };

  function songMap(s, full) {
    const W = full ? 30 : 22;
    const N = s.total_bars, rows = s.tracks.length + 2, bar = s.bar_seconds;
    const col = (start, len) => `grid-column:${start + 1}/span ${len}`;
    const stripes = s.sections.map((x, i) => `<div class="${i % 2 ? "bg-panel2/60 " : ""}border-l border-line" style="${col(x.start, x.bars)};grid-row:1/${rows + 1}"></div>`).join("");
    const heads = s.sections.map(x => `<div class="z-[1] min-w-0 px-1 py-1.5" style="${col(x.start, x.bars)};grid-row:1" data-tip="${esc(x.name + ": bars " + x.start + " to " + (x.start + x.bars - 1) + ", starts " + mmss(x.time))}">
      <span class="block truncate text-sm font-semibold">${esc(x.name)}</span><span class="block truncate text-xs tabular-nums text-dim">${mmss(x.time)}</span></div>`).join("");
    const lanes = s.tracks.map((t, r) => {
      const f = FAM[t.family] || FAM.melodic, o = picked(s, t), out = isOut(o), nm = o ? (out ? (t.role || t.name) : o.n) : t.name;
      const cell = o
        ? `<label class="truncate text-[11px] font-normal text-dim" for="cp-${full ? "f-" : ""}${esc(t.id)}">${esc(t.role || t.name)}</label>
           <select id="cp-${full ? "f-" : ""}${esc(t.id)}" class="-ml-1 w-full min-w-0 cursor-pointer truncate rounded border border-line bg-panel py-0.5 pl-1 pr-5 text-[13px] font-medium${out ? " text-dim" : ""}" data-chg="pick" data-k="${esc(pickKey(s, t))}" data-fk="cp-${full ? "f-" : ""}${esc(t.id)}" aria-label="${esc((t.role || t.name) + ": choose a sound")}">${optsOf(s, t).map(x => `<option value="${esc(x.n)}"${x === o ? " selected" : ""}>${esc(x.n)}</option>`).join("")}</select>`
        : `<span class="truncate">${esc(t.name)}</span>`;
      return `<div class="sticky left-0 z-10 flex min-w-0 flex-col justify-center border-r border-t border-line bg-panel px-2 text-[13px] font-medium leading-tight" style="grid-column:1;grid-row:${r + 2}">${cell}</div>
        <div class="border-t border-line" style="grid-column:2/-1;grid-row:${r + 2}"></div>
        ${t.id ? s.sections.map(x => { const st = cellState(s, t, x); return `<button type="button" class="z-[1] cursor-pointer hover:bg-accent/10" style="${col(x.start, x.bars)};grid-row:${r + 2}" data-act="cell" data-k="${esc(cellKey(s, t, x))}" data-v="${CELL_NEXT[st]}" data-fk="cell-${full ? "f-" : ""}${esc(t.id)}-${esc(x.id)}" aria-label="${esc((t.role || t.name) + " in " + x.name + ": " + CELL_SAY[st] + ". Press to change.")}"></button>`; }).join("") : ""}
        ${regionsOf(s, t).map(g => `<div class="pointer-events-none z-[2] my-1 flex min-w-0 items-center rounded border px-1.5 ${out ? "opacity-25 " : ""}${f[g.soft ? 1 : 0]}${g.soft ? " border-dashed" : ""}" style="${col(g.start, g.len)};grid-row:${r + 2}" data-tip="${esc(nm + ": " + g.label + (g.soft ? " (soft)" : "") + ", bars " + g.start + " to " + (g.start + g.len - 1))}"><span class="truncate text-[13px] leading-5">${g.len * W >= 50 ? hi(g.label) : ""}</span></div>`).join("")}`;
    }).join("");
    const energy = `<div class="sticky left-0 z-10 flex items-center border-r border-t border-line bg-panel px-2 text-[13px] font-medium" style="grid-column:1;grid-row:${rows}">Energy</div>
      <div class="border-t border-line" style="grid-column:2/-1;grid-row:${rows}"></div>
      ${s.sections.map(x => `<div class="z-[1] flex items-end gap-1 px-1 pb-1" style="${col(x.start, x.bars)};grid-row:${rows}" data-tip="${esc(x.name + ": energy " + x.energy + " of 10")}"><span class="block w-full rounded-sm bg-series" style="height:${x.energy * 3}px"></span><span class="text-xs tabular-nums leading-none text-dim">${x.energy}</span></div>`).join("")}`;
    const fams = [...new Set(s.tracks.map(t => t.family))].filter(k => FAM[k]);
    return `${full ? "" : `<div class="mt-4 flex flex-wrap items-center justify-between gap-2"><p class="text-sm text-dim">Tap a part’s name to swap its sound. Tap a box to turn that part on, soft or off there. Swipe sideways to see the whole song.</p>
        <span class="flex flex-wrap gap-2">${hasEdits(s) ? `<button type="button" class="btn-ghost" data-act="cellreset" data-id="${esc(s.slug)}" data-fk="cellreset">Undo my chart changes</button>` : ""}<button type="button" class="btn-ghost" data-act="full" data-fk="full">Open full screen</button></span></div>`}
      <div class="card ${full ? "" : "mt-3 "}overflow-x-auto" tabindex="0" role="group" aria-label="Arrangement map. It scrolls sideways. The same plan is in the section list.">
        <div class="grid" style="grid-template-columns:${full ? "13rem" : "10.5rem"} repeat(${N},${W}px);grid-template-rows:auto repeat(${s.tracks.length},3.25rem) 3rem;min-width:max-content">
          <div class="sticky left-0 z-10 flex items-end border-r border-line bg-panel px-2 pb-1.5 text-[11px] text-dim" style="grid-column:1;grid-row:1">${N} bars</div>
          ${stripes}${heads}${lanes}${energy}
        </div>
      </div>
      <p class="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-dim">${fams.map(k => `<span class="inline-flex items-center gap-1.5"><span class="h-3 w-5 rounded border ${FAM[k][0]}"></span>${FAM[k][2]}</span>`).join("")}
        <span class="inline-flex items-center gap-1.5"><span class="h-3 w-5 rounded border border-dashed border-base"></span>Dashed: played softly</span><span>One column is one bar, about ${bar.toFixed(1)} seconds.</span></p>`;
  }

  function songSections(s) {
    const G = "md:grid md:grid-cols-[3rem_8.5rem_minmax(0,1fr)_minmax(0,1.2fr)_3.5rem] md:gap-4";
    return `<div class="card mt-4">
      <div class="eyebrow hidden border-b border-line px-4 py-2 sm:px-5 ${G}" aria-hidden="true"><span>Time</span><span>Section</span><span>You sing</span><span>What plays</span><span class="text-right">Energy</span></div>
      <ol class="divide-y divide-line">${s.sections.map(x => `<li class="space-y-1 p-4 sm:px-5 md:space-y-0 ${G}">
        <span class="text-sm tabular-nums text-dim">${mmss(x.time)}</span>
        <div class="min-w-0"><p class="font-medium leading-snug">${esc(x.name)}</p><p class="text-xs text-dim">${plural(x.bars, "bar")}${x.chords ? SEP + esc(x.chords) : ""}</p></div>
        <p class="min-w-0 text-[15px] leading-relaxed">${hi(x.cue || "")}</p>
        <p class="min-w-0 text-[15px] leading-relaxed">${esc(x.plays || "")}</p>
        <p class="text-sm tabular-nums text-dim md:text-right"><span class="md:hidden">Energy </span>${esc(x.energy)}<span class="md:hidden"> of 10</span></p></li>`).join("")}</ol></div>`;
  }

  function lyricLine(l) {
    if (l.say) return `<p class="text-sm italic text-dim">${esc(l.say)}</p>`;
    const text = l.text.split(/(\[[^\]]+\])/).map(part => (/^\[.+\]$/.test(part)
      ? (ui.chords ? `<span class="mr-0.5 rounded bg-panel2 px-1 text-xs font-semibold text-accent">${esc(part.slice(1, -1))}</span>` : "")
      : esc(part))).join("");
    return `<div>${ui.chords && l.notes ? `<p class="font-mono text-[11px] leading-4 text-dim">${esc(l.notes)}</p>` : ""}<p lang="hi" class="text-[17px] leading-relaxed">${text}</p></div>`;
  }

  const nextDone = n => !!(n.step && state.done[n.step]);
  function nextList(s) {
    return `<ol class="divide-y divide-line">${(s.next || []).map((n, i) => { const ps = pathStep(n.step), d = nextDone(n); return `<li class="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-3 py-3"><span class="badge${d ? " !bg-good/15 !text-good" : ""}">${d ? I.check + '<span class="sr-only">Done</span>' : i + 1}</span>
      <div class="min-w-0"><p class="text-[15px] font-medium leading-relaxed${d ? " text-dim line-through" : ""}">${esc(n.t)}</p>${n.d && !d ? `<p class="text-sm leading-relaxed text-dim">${esc(n.d)}</p>` : ""}${ps && !d ? `<p class="mt-0.5 text-xs text-dim">Path step: ${stepLink(ps)}</p>` : ""}</div></li>`; }).join("")}</ol>`;
  }
  function stageBar(s) {
    const cur = s.roadmap ? s.roadmap.current : null;
    const C = { done: "bg-good", partial: "bg-good/40", early: "bg-good/40", missing: "bg-base/50" };
    return `<div class="flex gap-0.5" aria-hidden="true">${STG.map(p => `<span class="h-1.5 flex-1 rounded-full ${p.n === cur ? "bg-ink" : C[stState(s, p.n)] || C.missing}"></span>`).join("")}</div>`;
  }
  function fold(s, id, title, summary, body) {
    const k = "sg:" + s.slug + ":" + id, open = ui.open.has(k);
    return `<section id="${id}" class="card" aria-labelledby="${id}-h">
      <h2 id="${id}-h"><button type="button" class="flex w-full items-center gap-3 p-4 text-left sm:px-5" data-act="tog" data-k="${esc(k)}" data-fk="${esc(k)}" aria-expanded="${open}">
        <span class="min-w-0 flex-1"><span class="block font-semibold">${title}</span><span class="mt-0.5 block text-sm font-normal leading-snug text-dim">${summary}</span></span>${I.chev(open)}</button></h2>
      ${open ? `<div class="border-t border-line p-4 sm:p-5">${body()}</div>` : ""}</section>`;
  }
  function more(s, id, label, body) {
    const k = "sg:" + s.slug + ":" + id, open = ui.open.has(k);
    return `<div class="mt-5">${tog(k, label, open)}${open ? body() : ""}</div>`;
  }

  function songPage(s) {
    const st = stageOf(s), ln = laneOf(s), checks = s.checks || [], bad = checks.filter(c => !c.ok);
    const steps = s.next || [], left = steps.filter(n => !nextDone(n)), nx = left[0], ps = nx ? pathStep(nx.step) : null;
    const toFill = (s.brief || []).filter(r => /^to fill/i.test(r[1])).length;
    const allK = "sg:" + s.slug + ":steps", allOpen = ui.open.has(allK);
    const mapBody = () => `${typePicker(s)}<ul class="mt-4 flex flex-wrap gap-2">${checks.map(c => `<li class="pill${c.ok ? "" : " pill-gate"} !text-xs">${c.ok ? `<span class="text-good">${I.check}</span>` : ""}${esc(c.label)} ${esc(c.value)}${SEP}${c.ok ? "target " : "over the target, "}${esc(c.target)}</li>`).join("")}</ul>
      ${songMap(s)}
      ${soundPicker(s)}
      ${GEN.note ? `<p class="take mt-3 leading-relaxed"><span class="pill pill-mine mr-2 align-middle">My view</span>${esc(GEN.note)} ${GEN.note_src ? srcLink(GEN.note_src[0], GEN.note_src[1]) : ""}</p>` : ""}
      ${more(s, "sections", "Section by section", () => songSections(s))}
      ${(s.basis || []).length ? more(s, "basis", "Where this arrangement comes from", () => `<ul class="mt-3 divide-y divide-line rounded-xl border border-line">${s.basis.map(b => `<li class="grid gap-1 p-4 sm:grid-cols-[minmax(0,1fr)_13rem] sm:gap-4"><span class="text-[15px] leading-relaxed">${esc(b.t)}</span><span class="text-sm text-dim">${b.to ? siteLink(b.to, b.src) : esc(b.src || "")}</span></li>`).join("")}</ul>${s.basis_note ? myView(s.basis_note, "mt-3") : ""}`) : ""}
      ${(s.notes || []).length ? more(s, "notes", plural(s.notes.length, "production note"), () => `<ul class="mt-3 grid gap-3 sm:grid-cols-2">${s.notes.map(n => `<li class="rounded-xl border border-line p-4"><h4 class="font-medium">${esc(n.title)}</h4><p class="mt-1.5 text-sm leading-relaxed text-dim">${esc(n.text)}</p></li>`).join("")}</ul>`) : ""}`;
    const lyrBody = () => `<div class="flex flex-wrap items-center justify-between gap-3"><p class="text-sm text-dim">${esc(s.chords_label || "Chords")}</p>
        <button type="button" class="btn-mini" data-act="chords" data-fk="chords" aria-pressed="${ui.chords}">${ui.chords ? "Hide chords and notes" : "Show chords and notes"}</button></div>
      <div class="mt-4 grid gap-x-8 gap-y-6 md:grid-cols-2">${(s.lyrics || []).map(sec => `<div><h3 class="eyebrow">${esc(sec.name)}</h3><div class="mt-2 space-y-2">${sec.lines.map(lyricLine).join("")}</div></div>`).join("")}</div>`;
    const briefBody = () => `<dl class="divide-y divide-line">${(s.brief || []).map(r => `<div class="grid gap-1 py-3 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-4"><dt class="text-sm font-medium text-dim">${esc(r[0])}</dt>
      <dd class="min-w-0 text-[15px] leading-relaxed">${/^to fill/i.test(r[1]) ? '<span class="pill pill-gate mr-1.5 align-middle">To fill</span>' : ""}${hi(r[1].replace(/^to fill\.?\s*/i, ""))}${(r[2] || []).length ? `<ul class="mt-1 list-disc space-y-1 pl-5 text-sm text-dim">${r[2].map(x => `<li>${hi(x)}</li>`).join("")}</ul>` : ""}</dd></div>`).join("")}</dl>`;
    return `<p class="text-sm"><a class="link" href="#songs">My songs</a> <span class="text-dim" aria-hidden="true">›</span> <span class="text-dim">${s.n ? "Song " + esc(s.n) : "Song"}</span></p>
      <h1 class="h1 mt-2">${hi(s.title_display || s.title)}</h1>
      <p class="lede">${s.title_display ? esc(s.title) : ""}${ln ? SEP + esc(ln.name) : ""}${s.updated ? SEP + "updated " + esc(s.updated) : ""}</p>
      <div class="mt-5 max-w-2xl">${stageBar(s)}<p class="mt-2 text-sm"><span class="font-semibold">${st ? "Stage " + st.n + " of 17: " + esc(st.name) : "Stage not set"}</span>${s.state ? `<span class="text-dim">${SEP}${esc(s.state)}</span>` : ""}</p></div>

      <section id="sec-next" class="card mt-6 p-4 sm:p-6" aria-labelledby="next-h">
        <p id="next-h" class="eyebrow">Your next step</p>
        ${nx ? `<h2 class="mt-1.5 text-xl font-semibold tracking-tight sm:text-2xl">${esc(nx.t)}</h2>${nx.d ? `<p class="mt-2 max-w-2xl text-[15px] leading-relaxed">${esc(nx.d)}</p>` : ""}
        <div class="mt-4 flex flex-wrap items-center gap-2">
          ${nx.step ? `<button type="button" class="btn" data-act="done" data-id="${esc(nx.step)}" data-fk="song-done">${I.check}Mark done</button>` : ""}
          ${ps ? `<a class="btn-ghost" href="#path/${esc(ps.id)}">How to do it</a>` : ""}
        </div>` : `<h2 class="mt-2 text-lg font-semibold tracking-tight">All ${steps.length} listed steps are done</h2><p class="mt-1 text-sm text-dim">Ask Claude to update this song with the next steps.</p>`}
        <div class="mt-5 flex items-center gap-3">${meter(steps.length - left.length, steps.length, "Steps done")}<span class="shrink-0 text-xs tabular-nums text-dim">${steps.length - left.length} of ${steps.length} done</span></div>
        <div class="mt-3">${tog(allK, allOpen ? "Hide the list" : "All " + plural(steps.length, "step"), allOpen)}${allOpen ? `<div class="mt-2">${nextList(s)}</div>` : ""}</div>
      </section>

      <div class="mt-4 space-y-3">
        ${fold(s, "sec-map", "Arrangement map", `${s.total_bars} bars${SEP}${mmss(s.length_seconds)}${SEP}${plural(s.tracks.filter(t => !isOut(picked(s, t))).length, "part")}${SEP}${bad.length ? esc(bad[0].label.toLowerCase() + " at " + bad[0].value + " is over the target") : "all checks pass"}`, mapBody)}
        ${(s.makers || []).length ? fold(s, "sec-makers", "Research: what the makers do", esc(s.makers.slice(0, 3).map(m => m.name).join(", ")) + (s.makers.length > 3 ? " and " + (s.makers.length - 3) + " more" : "") + ". One habit each, and how this song uses it.", () => `<ul class="divide-y divide-line">${s.makers.map(m => `<li class="grid gap-2 py-4 first:pt-0 md:grid-cols-[10rem_minmax(0,1fr)_minmax(0,1fr)] md:gap-5">
          <a class="font-semibold hover:underline" href="#makers/${esc(m.id)}">${esc(m.name)}</a>
          <div class="min-w-0"><p class="text-[15px] leading-relaxed"><span class="eyebrow mb-0.5 block">What they do</span>${esc(m.does)}</p>
            <p class="mt-1 text-xs text-dim">${(m.sources || []).length ? "Source: " + m.sources.map(x => srcLink(x[0], x[1])).join(SEP) + SEP : ""}<a class="link" href="#makers/${esc(m.id)}">All facts on ${esc(m.name)}</a></p></div>
          <p class="take min-w-0 leading-relaxed"><span class="eyebrow mb-0.5 block">Use it here</span>${hi(m.use)}</p></li>`).join("")}</ul>${s.makers_note ? myView(s.makers_note, "mt-2") : ""}`) : ""}
        ${(s.ideas || []).length ? fold(s, "sec-ideas", "Ideas outside the plan", plural(s.ideas.length, "idea") + " to try on the demo. Keep what gives you a feeling.", () => `<ul class="divide-y divide-line">${s.ideas.map(x => `<li class="py-3 first:pt-0"><p class="font-medium">${hi(x.t)}</p><p class="mt-0.5 text-[15px] leading-relaxed text-dim">${hi(x.d)}</p></li>`).join("")}</ul>${s.ideas_note ? myView(s.ideas_note, "mt-2") : ""}`) : ""}
        ${fold(s, "sec-lyrics", "Lyrics", plural((s.lyrics || []).length, "section") + ". Chords and notes on request.", lyrBody)}
        ${fold(s, "sec-brief", "Brief", toFill ? plural(toFill, "line") + " still to fill" : "Complete", briefBody)}
        ${(s.open || []).length ? fold(s, "sec-open", "Open questions", plural(s.open.length, "question") + ". The key comes first.", () => `<ul class="list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed">${s.open.map(q => `<li>${esc(q)}</li>`).join("")}</ul>`) : ""}
        ${fold(s, "sec-stages", "All stages", "Which of the 18 stages are done for this song", () => `<div class="-mt-4">${songStages(s)}</div>`)}
      </div>`;
  }

  // every song type on one page, with a search box
  function genreList() {
    const q = (ui.gq || "").trim().toLowerCase(), fam = ui.gfam || "";
    if (ui.gedit && !GEN.genres.some(x => x.id === ui.gedit)) ui.gedit = "";
    const hit = x => (fam === "fits" ? fitsOf(x.id).length : !fam || x.fam === fam) && (!q || [x.name, x.use, x.logic].concat(x.songs.map(y => y.join(" ")), Object.values(x.parts)).join(" ").toLowerCase().includes(q));
    const shown = GEN.genres.filter(hit);
    if (!shown.length) return `<p class="card mt-4 p-5 text-dim">No song type matches. Try a shorter word.</p>`;
    return `<p class="mt-4 text-sm text-dim" aria-live="polite">${plural(shown.length, "type")} shown</p>` + GEN.families.map(f => {
      const list = shown.filter(x => x.fam === f.id);
      if (!list.length) return "";
      return `<h2 class="h2 mt-8">${esc(f.name)} <span class="text-sm font-normal text-dim">${list.length}</span></h2>
        <ul class="card mt-3 divide-y divide-line">${list.map(x => (ui.gedit === x.id ? genreForm(x) : `<li id="type-${esc(x.id)}" class="grid gap-3 p-4 sm:px-5 lg:grid-cols-[12rem_minmax(0,1fr)_minmax(0,1fr)] lg:gap-5">
          <div><p class="font-semibold">${esc(x.name)}${x.edited ? ' <span class="pill pill-mine align-middle">Edited</span>' : ""}</p><p class="text-xs tabular-nums text-dim">${x.bpm[0]} to ${x.bpm[1]} BPM</p><p class="mt-1 text-xs text-dim">${esc(logicLine(x))}</p>
            ${fitsOf(x.id).map(f => `<p class="take mt-2 !py-1.5 text-xs leading-snug"><span class="inline-flex items-center gap-1 font-semibold text-good">${I.check}${f[2]} ${esc(f[0])}</span>${f[1] ? `<span class="mt-0.5 block">${esc(f[1])}</span>` : ""}</p>`).join("")}
            <button type="button" class="btn-mini mt-2" data-act="gedit" data-id="${esc(x.id)}" data-fk="ge-${esc(x.id)}">Edit</button></div>
          <div class="min-w-0"><p class="eyebrow">They use</p><p class="mt-0.5 text-[15px] leading-relaxed">${esc(x.use)}</p>
            <dl class="mt-2 grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-3 gap-y-0.5 text-sm">${Object.keys(GEN.roles).map(k => `<dt class="text-dim">${esc(GEN.roles[k])}</dt><dd class="${x.parts[k] ? "" : "text-dim"}">${esc(x.parts[k] || "Left out")}</dd>`).join("")}</dl></div>
          <div class="min-w-0"><p class="eyebrow">Songs to hear it in</p><ul class="mt-0.5 space-y-1 text-[15px] leading-snug">${x.songs.map((y, i) => `<li>${esc(y[0])} <span class="text-dim">by ${esc(y[1])}</span>${i ? "" : ' <span class="pill align-middle">Best known</span>'}</li>`).join("")}</ul></div>
        </li>`)).join("")}</ul>`;
    }).join("");
  }
  function genreForm(x) {
    const f = (id, label, val, extra) => `<div class="min-w-0"><label class="eyebrow block" for="gf-${id}">${label}</label><input id="gf-${id}" name="${id}" class="field mt-1" value="${esc(val == null ? "" : val)}"${extra || ""}></div>`;
    return `<li id="type-${esc(x.id)}" class="p-4 sm:px-5"><form data-form="gedit" data-id="${esc(x.id)}" class="space-y-4">
      <div class="grid gap-3 sm:grid-cols-[minmax(0,1fr)_6rem_6rem]">${f("name", "Name", x.name, ' required data-fk="gf-name"')}${f("lo", "BPM from", x.bpm[0], ' type="number" min="30" max="300"')}${f("hi", "BPM to", x.bpm[1], ' type="number" min="30" max="300"')}</div>
      ${f("use", "They use", x.use)}
      <fieldset><legend class="font-semibold">Sound for each part</legend><p class="text-xs text-dim">Leave a box empty to leave that part out.</p>
        <div class="mt-2 grid gap-3 sm:grid-cols-2">${Object.keys(GEN.roles).map(k => f("p-" + k, esc(GEN.roles[k]), x.parts[k])).join("")}</div></fieldset>
      <div><label class="eyebrow block" for="gf-songs">Songs to hear it in</label><p class="text-xs text-dim">One per line, as: Song - Artist. Put the best-known one first.</p>
        <textarea id="gf-songs" name="songs" rows="5" class="field mt-1 h-auto py-2">${esc(x.songs.map(y => y[0] + " - " + y[1]).join("\n"))}</textarea></div>
      ${f("logic", "Logic Pro genre button", x.logic)}
      <div class="flex flex-wrap gap-2"><button class="btn" type="submit">Save</button><button type="button" class="btn-ghost" data-act="gcancel">Cancel</button>
        ${x.edited ? `<button type="button" class="btn-ghost sm:ml-auto" data-act="greset" data-id="${esc(x.id)}">Back to the original</button>` : ""}${x.mine ? `<button type="button" class="btn-ghost sm:ml-auto" data-act="gdelete" data-id="${esc(x.id)}">Delete this type</button>` : ""}</div>
    </form></li>`;
  }
  function saveGenre(form) {
    const id = form.dataset.id, v = n => (form.elements[n] ? form.elements[n].value.trim() : "");
    const lo = Math.min(Number(v("lo")) || 60, Number(v("hi")) || 120), hi = Math.max(Number(v("lo")) || 60, Number(v("hi")) || 120);
    const rec = { name: v("name") || "My type", bpm: [lo, hi], use: v("use"), logic: v("logic"),
      parts: Object.fromEntries(Object.keys(GEN.roles).map(k => [k, v("p-" + k) || null])),
      songs: v("songs").split("\n").map(l => l.trim()).filter(Boolean).map(l => { const i = l.lastIndexOf(" - "); return i < 0 ? [l, ""] : [l.slice(0, i).trim(), l.slice(i + 3).trim()]; }) };
    const own = state.gen.added.find(x => x.id === id);
    if (own) Object.assign(own, rec); else state.gen.edits[id] = rec;
    ui.gedit = "";
    save(); buildGen(); render();
  }
  function genresPage() {
    return `<p class="text-sm"><a class="link" href="#songs">My songs</a> <span class="text-dim" aria-hidden="true">›</span> <span class="text-dim">Song types</span></p>
      <h1 class="h1 mt-2">All song types</h1>
      <p class="lede">${GEN.genres.length} types in ${GEN.families.length} families on one page: what each uses, the sound for every part, songs to hear it in and the Logic Pro button.</p>
      <div class="mt-5"><label class="sr-only" for="gq">Search song types</label><input id="gq" type="search" class="field max-w-md" placeholder="Search a type, song, artist or instrument" data-inp="gq" data-fk="gq" value="${esc(ui.gq || "")}"></div>
      <div class="mt-3 flex flex-wrap gap-2" role="group" aria-label="Family"><button type="button" class="chip" data-act="gfam" data-id="" data-fk="gfam-all" aria-pressed="${!ui.gfam}">All</button>${MY.some(s => (s.fits || []).length) ? `<button type="button" class="chip" data-act="gfam" data-id="fits" data-fk="gfam-fits" aria-pressed="${ui.gfam === "fits"}">Fits my songs</button>` : ""}${GEN.families.map(f => `<button type="button" class="chip" data-act="gfam" data-id="${esc(f.id)}" data-fk="gfam-${esc(f.id)}" aria-pressed="${ui.gfam === f.id}">${esc(f.name)}</button>`).join("")}</div>
      <div class="mt-4 flex flex-wrap items-center gap-2"><button type="button" class="btn-ghost" data-act="gadd" data-fk="gadd">Add my own type</button>
        <span class="text-xs text-dim">Edits and your own types are saved in this browser only.</span></div>
      <div id="genlist">${genreList()}</div>
      <p class="take mt-6 leading-relaxed"><span class="pill pill-mine mr-2 align-middle">My view</span>${esc(GEN.note)} ${GEN.note_src ? srcLink(GEN.note_src[0], GEN.note_src[1]) : ""}</p>`;
  }

  function mapFull(s) {
    return `<div class="fixed inset-0 z-50 flex flex-col bg-stage" role="dialog" aria-modal="true" aria-label="Arrangement map, full screen">
      <div class="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5">
        <p class="min-w-0 truncate font-semibold">${hi(s.title_display || s.title)} <span class="font-normal text-dim">${SEP}${s.total_bars} bars${SEP}${mmss(s.length_seconds)}</span></p>
        <span class="flex shrink-0 gap-2">${hasEdits(s) ? `<button type="button" class="btn-ghost" data-act="cellreset" data-id="${esc(s.slug)}" data-fk="cellreset-f">Undo my chart changes</button>` : ""}<button type="button" class="btn" data-act="full" data-fk="full">Close</button></span></div>
      <div class="min-h-0 flex-1 overflow-auto p-3 sm:p-5">
        <div class="mb-3 flex flex-wrap items-center gap-x-3 gap-y-2"><label class="text-sm font-semibold" for="song-type-f">Song type</label>
          <select id="song-type-f" class="field w-auto max-w-full" data-chg="kind" data-song="${esc(s.slug)}" data-fk="song-type-f">${typeOptions(s)}</select>
          <span class="text-sm text-dim">Tap a part’s name to swap its sound. Tap a box to turn that part on, soft or off there.</span></div>
        ${songMap(s, true)}</div></div>`;
  }
  MY.forEach(s => ui.open.add("sg:" + s.slug + ":sec-makers"));
  function viewSongs() {
    if (ui.song === "types") { ui.full = false; return genresPage(); }
    const s = MY.find(x => x.slug === ui.song);
    if (!s) ui.full = false;
    return s ? songPage(s) + (ui.full ? mapFull(s) : "") : songsHome();
  }

  // ---- render, routing, events --------------------------------------------------------------------
  const VIEWS = { path: viewPath, songs: viewSongs, year: viewYear, top100: viewTop, makers: viewMakers, mind: viewMind, goal: viewGoal };
  const byFk = fk => main.querySelector('[data-fk="' + (window.CSS && CSS.escape ? CSS.escape(fk) : fk) + '"]');

  function render() {
    const a = document.activeElement, fk = a && a.dataset ? a.dataset.fk : null, y = window.scrollY;
    if (ui.tab !== "songs") ui.full = false;
    main.innerHTML = VIEWS[ui.tab]();
    document.documentElement.style.overflow = ui.full ? "hidden" : "";
    document.getElementById("nav").innerHTML = TABS.map(t => `<a class="tab md:h-12" href="#${t[0]}"${t[0] === ui.tab ? ' aria-current="page"' : ""}>${t[1]}</a>`).join("");
    const openSong = ui.tab === "songs" && (ui.song === "types" ? { title: "All song types" } : MY.find(x => x.slug === ui.song));
    document.title = (openSong ? openSong.title + " · " : "") + TABS.find(t => t[0] === ui.tab)[1] + " · Song Roadmap";
    // on a very narrow screen the tab row scrolls sideways: keep the current tab in view
    const nav = document.getElementById("nav"), cur = nav.querySelector("[aria-current]");
    if (cur && nav.scrollWidth > nav.clientWidth) nav.scrollLeft += cur.getBoundingClientRect().left - nav.getBoundingClientRect().left - (nav.clientWidth - cur.offsetWidth) / 2;
    if (fk) { const el = byFk(fk); if (el) el.focus({ preventScroll: true }); }
    window.scrollTo(0, y);
  }
  function renderSongs() {
    const el = document.getElementById("songlist");
    if (el) el.innerHTML = songList();
  }

  function goTo(target) {
    let id = target;
    if (ui.tab === "path") {
      const st = flat.find(x => x.s.id === target || "step-" + x.s.id === target);
      const ph = P.phases.find(p => "phase-" + p.id === target);
      if (ph) ui.open.add("ph:" + ph.id);
      if (st) { ui.open.add("ph:" + st.p.id); ui.open.add("st:" + st.s.id); id = "step-" + st.s.id; }
    } else if (ui.tab === "year") {
      const m = /^lane-(.+)$/.exec(target);
      if (m && Y.lanes.some(l => l.id === m[1])) ui.open.add("ln:" + m[1]);
    } else if (ui.tab === "top100") {
      const m = /^song-(\d+)$/.exec(target);
      if (m) { ui.q = ""; ui.fStart = ""; ui.fSpread = ""; ui.open.add("song:" + m[1]); }
    } else if (ui.tab === "makers") {
      if (SR.makers.some(m => m.id === target)) { ui.region = "all"; ui.open.add("mk:" + target); id = "maker-" + target; }
    } else if (ui.tab === "mind") {
      if (SR.mind.some(x => x.id === target)) { ui.kind = "all"; ui.topic = ""; id = "mind-" + target; }
    } else if (ui.tab === "songs") {
      // #songs/<song>  or  #songs/<song>/<section on its page>
      const cut = target.indexOf("/"), slug = cut < 0 ? target : target.slice(0, cut), was = ui.song;
      ui.song = slug === "types" || MY.some(x => x.slug === slug) ? slug : "";
      if (cut < 0 || !ui.song) { render(); if (was !== ui.song || cut < 0) window.scrollTo(0, 0); return; }
      id = target.slice(cut + 1);
      ui.open.add("sg:" + ui.song + ":" + id);
    } else if (ui.tab === "goal") {
      if (G.facts[target]) id = "fact-" + target;
    }
    render();
    const el = document.getElementById(id);
    if (!el) return;
    const jump = () => el.isConnected && el.scrollIntoView({ block: "start" });
    jump();
    // Styles for a newly drawn tab arrive a moment later and can move the target, so line it up again.
    setTimeout(jump, 120);
    setTimeout(jump, 400);
    el.classList.remove("flash");
    void el.offsetWidth;
    el.classList.add("flash");
  }

  function route(first) {
    let h = location.hash.slice(1);
    try { h = decodeURIComponent(h); } catch (e) { /* keep the raw text */ }
    const i = h.indexOf("/"), tab = i < 0 ? h : h.slice(0, i), target = i < 0 ? "" : h.slice(i + 1);
    ui.tab = VIEWS[tab] ? tab : "path";
    ui.full = false;
    if (ui.tab === "songs" && !target) ui.song = "";
    if (target) { goTo(target); return; }
    render();
    if (!first) window.scrollTo(0, 0);
  }

  function setDone(id, on) {
    if (on) state.done[id] = 1; else delete state.done[id];
    save();
    openNext();
    render();
  }

  const dlg = document.getElementById("dlg");
  function resetSong() {
    inTrack("song").forEach(x => { delete state.done[x.s.id]; });
    state.songs += 1;
    state.track = "song";
    save();
    openNext();
    render();
    window.scrollTo(0, 0);
  }
  function askNewSong() {
    const text = "This clears the ticks on the " + inTrack("song").length + " song steps. Your learn and set-up ticks stay.";
    if (typeof dlg.showModal !== "function") { if (window.confirm("Start a new song? " + text)) resetSong(); return; }
    document.getElementById("dlg-text").textContent = text;
    dlg.returnValue = "";
    dlg.showModal();
  }
  dlg.addEventListener("close", () => { if (dlg.returnValue === "ok") resetSong(); });

  const ACT = {
    tog: b => { flip(ui.open, b.dataset.k); render(); },
    table: b => { flip(ui.table, b.dataset.id); render(); },
    track: b => { state.track = b.dataset.id; save(); openNext(); render(); },
    done: b => setDone(b.dataset.id, true),
    show: b => goTo(b.dataset.id),
    newsong: askNewSong,
    stage: b => { ui.stage = b.dataset.id; ui.stageN = 8; render(); },
    morestage: () => { ui.stageN += 8; render(); },
    region: b => { ui.region = b.dataset.id; render(); },
    kind: b => { ui.kind = b.dataset.id; render(); },
    full: () => { ui.full = !ui.full; render(); },
    cell: b => { state.arr[b.dataset.k] = b.dataset.v; save(); render(); },
    cellreset: b => { Object.keys(state.arr).forEach(k => { if (k.startsWith(b.dataset.id + ":")) delete state.arr[k]; }); save(); render(); },
    gfam: b => { ui.gfam = b.dataset.id; render(); },
    gedit: b => { ui.gedit = b.dataset.id; render(); const el = document.getElementById("gf-name"); if (el) el.focus(); },
    gcancel: () => { ui.gedit = ""; render(); },
    greset: b => { delete state.gen.edits[b.dataset.id]; ui.gedit = ""; save(); buildGen(); render(); },
    gdelete: b => { state.gen.added = state.gen.added.filter(x => x.id !== b.dataset.id); ui.gedit = ""; save(); buildGen(); render(); },
    gadd: () => { const id = "my-" + Date.now().toString(36); state.gen.added.push({ id, name: "My type", bpm: [80, 110], use: "", logic: "", songs: [], parts: {} }); save(); buildGen(); ui.gq = ""; ui.gfam = ""; ui.gedit = id; render(); const el = document.getElementById("type-" + id); if (el) el.scrollIntoView({ block: "center" }); const n = document.getElementById("gf-name"); if (n) { n.focus(); n.select(); } },
    chords: () => { ui.chords = !ui.chords; render(); },
    clear: () => { ui.q = ""; ui.fStart = ""; ui.fSpread = ""; render(); },
  };
  const CHG = {
    done: el => setDone(el.dataset.id, el.checked),
    pick: el => { state.pick[el.dataset.k] = el.value; state.kind[el.dataset.k.split(":")[0]] = "custom"; save(); render(); },
    kind: el => { const s = MY.find(x => x.slug === el.dataset.song); if (s) setType(s, el.value); render(); },
    fstart: el => { ui.fStart = el.value; renderSongs(); },
    fspread: el => { ui.fSpread = el.value; renderSongs(); },
    topic: el => { ui.topic = el.value; render(); },
  };
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-act]");
    if (b && ACT[b.dataset.act]) ACT[b.dataset.act](b);
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && ui.full) { ui.full = false; render(); } });
  document.addEventListener("submit", e => { if (e.target.dataset && e.target.dataset.form === "gedit") { e.preventDefault(); saveGenre(e.target); } });
  document.addEventListener("change", e => {
    const el = e.target;
    if (el.dataset && CHG[el.dataset.chg]) CHG[el.dataset.chg](el);
  });
  document.addEventListener("input", e => {
    if (e.target.dataset && e.target.dataset.inp === "q") { ui.q = e.target.value; renderSongs(); }
    if (e.target.dataset && e.target.dataset.inp === "gq") { ui.gq = e.target.value; const el = document.getElementById("genlist"); if (el) el.innerHTML = genreList(); }
  });

  // tooltip: one element, shown on hover and on keyboard focus; text is set with textContent
  const tip = document.getElementById("tip");
  function showTip(el) {
    tip.textContent = el.dataset.tip;
    tip.hidden = false;
    const r = (el.querySelector("[data-tip-at]") || el.querySelector(".bar-fill") || el).getBoundingClientRect(), t = tip.getBoundingClientRect();
    const x = Math.max(8, Math.min(r.left + r.width / 2 - t.width / 2, window.innerWidth - t.width - 8));
    const y = r.top - t.height - 8 < 8 ? r.bottom + 8 : r.top - t.height - 8;
    tip.style.left = x + "px";
    tip.style.top = y + "px";
  }
  const tipFrom = e => {
    const el = e.target.closest ? e.target.closest("[data-tip]") : null;
    if (el) showTip(el); else tip.hidden = true;
  };
  document.addEventListener("mouseover", tipFrom);
  document.addEventListener("focusin", tipFrom);
  document.addEventListener("focusout", () => { tip.hidden = true; });
  window.addEventListener("scroll", () => { tip.hidden = true; }, { passive: true });

  // theme: follows the system until the button is used, then remembers the choice
  const themeBtn = document.getElementById("theme");
  function syncTheme() {
    const dark = document.documentElement.classList.contains("dark");
    themeBtn.textContent = dark ? "Light" : "Dark";
    themeBtn.setAttribute("aria-label", dark ? "Switch to the light theme" : "Switch to the dark theme");
    themeBtn.removeAttribute("aria-pressed");
  }
  themeBtn.addEventListener("click", () => {
    const dark = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", dark);
    try { localStorage.setItem("song-roadmap-theme", dark ? "dark" : "light"); } catch (e) { /* not saved */ }
    syncTheme();
  });

  // start
  document.getElementById("notes").innerHTML = M.notes.map(n => `<li>${esc(n)}</li>`).join("");
  document.getElementById("built").textContent = "Built " + M.built + ". Your ticks are saved in this browser only.";
  SR.makers.slice(0, 2).forEach(m => ui.open.add("mk:" + m.id));
  ui.open.add("ln:" + Y.lanes[0].id);
  const cs = curSong();
  if (cs && Array.isArray(cs.path_done) && !state.seed[cs.slug]) {
    cs.path_done.forEach(id => { if (flat.some(f => f.s.id === id)) state.done[id] = 1; });
    state.seed[cs.slug] = 1;
    save();
  }
  openNext();
  syncTheme();
  window.addEventListener("hashchange", () => route(false));
  route(true);
})();
