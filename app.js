const PAGES = {home:"Home",basics:"SQL Basics",roadmap:"Roadmap",schedule:"Schedule",resources:"Resources",notes:"Notes",career:"Career"};
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
// Storage can be blocked (private mode); the site still works without it.
const store = {
  get(k, d){ try { return JSON.parse(localStorage.getItem("r2de-"+k)) ?? d; } catch { return d; } },
  set(k, v){ try { localStorage.setItem("r2de-"+k, JSON.stringify(v)); } catch {} }
};
let done = store.get("done", {});
const link = (url, text) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(text)}</a>`;
const box = (key, html) => `<label class="task"><input type="checkbox" data-key="${key}" ${done[key]?"checked":""}><span>${html}</span></label>`;
const weekKey = w => "week-"+w.n;
const count = keys => keys.filter(k => done[k]).length;
let phase = null, openWeeks = new Set([1]);

const dsaTrack = () => `<section class="noprint" id="sheet-track"><h2>DSA track</h2><p>About 3 hours a week. Solve in Python, then note the pattern.</p><div class="grid">${DSA.map(([name,week,list])=>`<div class="card"><span class="tag">From week ${week}</span><h3>${esc(name)}</h3>${list.map(p=>{const [slug,title]=p.split(":");return box("d-"+slug,link(`https://leetcode.com/problems/${slug}/`,title))}).join("")}</div>`).join("")}</div></section>`;
const views = {
  home(){
    return `<h1 class="hero">Roadmap to <span>Data Engineer</span></h1>
    <p class="lead">A 26-week, ~12–15 hrs/week plan that reuses your SQL strength and adds Python, Spark, Cloud, Airflow, dbt &amp; a portfolio — targeting a <b>₹18 LPA</b> offer.</p>
    <div class="stats">${[["26","Weeks"],["6","Phases"],["4","Portfolio projects"],["18 LPA","Target CTC"]].map(([n,l])=>`<div class="stat"><b>${n}</b><span>${l}</span></div>`).join("")}</div>
    <p class="cta"><a class="btn primary" href="#roadmap">Start the roadmap →</a> <a class="btn" href="#schedule">Weekly schedule</a> <a class="btn" href="#basics">New to SQL? Start here</a></p>
    <div class="edge"><b>Your edge:</b> Strong SQL, Oracle internals, performance tuning (AWR, plans, stats), batch jobs and production support are exactly what data teams struggle with. Market yourself as <i>“Data Engineer with deep database &amp; performance expertise.”</i></div>
    <hr>${views.roadmap()}`;
  },
  basics(){
    const keys=BASICS.map((_,i)=>"basic-"+i);
    return `<h1>SQL &amp; PL/SQL from basics</h1><p>8 modules, from your first SELECT to the point where week 1 of the Data Engineer roadmap makes sense. Go at your own pace; about one module a week is a reasonable start.</p>
    <p class="muted" id="bText">${count(keys)} / ${keys.length} modules done</p><progress id="bBar" max="${keys.length}" value="${count(keys)}" aria-label="Basics progress"></progress>
    <div class="grid cols">${BASICS.map((m,i)=>`<article class="card ${done[keys[i]]?"done":""}"><span class="tag">${m.level}</span><h3>${i+1}. ${esc(m.title)}</h3><ul>${m.topics.map(t=>`<li>${esc(t)}</li>`).join("")}</ul><p><b>Practice:</b> ${esc(m.practice)}</p><details><summary>Example</summary><pre>${esc(m.code)}</pre></details>${box(keys[i],"Module done")}</article>`).join("")}</div>
    <h2>Free study material</h2><ul>${BASICS_LINKS.map(([t,u])=>`<li>${link(u,t)}</li>`).join("")}</ul>
    <p><a class="btn primary" href="#schedule">Next: the 26-week roadmap →</a></p>`;
  },
  roadmap(){
    return `<h2>Roadmap — 6 Phases</h2><ol class="timeline">${PHASES.map((p,i)=>{const ws=WEEKS.filter(w=>w.phase===i);return `<li><span class="num">${i+1}</span><div class="card"><h3>${esc(p.name)}</h3><p class="muted">Weeks ${ws[0].n}–${ws.at(-1).n} · Month ${i+1}</p><p>${esc(p.desc)}</p><p>${p.tags.map(t=>`<span class="tag">${t}</span>`).join(" ")}</p><a href="#schedule" data-week="${ws[0].n}">Go to week ${ws[0].n} →</a></div></li>`}).join("")}</ol>
    <p class="noprint"><button id="export">Export progress</button> <button id="import">Import progress</button> <button id="reset">Reset progress</button><input type="file" id="file" accept=".json" hidden></p>`;
  },
  schedule(){
    const chips=[["All",null],...PHASES.map((_,i)=>["Phase "+(i+1),i])];
    const ul=l=>`<ul>${l.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`;
    return `<h1>Week-wise Study Schedule</h1><p class="muted">Click a week to expand. Tick it when done — progress is saved in your browser.</p>
    <p class="chips">${chips.map(([l,i])=>`<button data-phase="${i??""}" aria-pressed="${phase===i}">${l}</button>`).join(" ")}</p>
    ${WEEKS.filter(w=>phase===null||w.phase===phase).map(w=>`<article class="card week ${weekDone(w)?"done":""}" id="week-${w.n}">
      <div class="whead"><button class="wtoggle" data-open="${w.n}" aria-expanded="${openWeeks.has(w.n)}"><b>Week ${w.n}</b><span>${esc(w.title)}</span></button>
      <input type="checkbox" data-key="${weekKey(w)}" ${weekDone(w)?"checked":""} aria-label="Week ${w.n} done"></div>
      <div class="wbody" ${openWeeks.has(w.n)?"":"hidden"}><div><h4>📘 Topics</h4>${ul(w.topics)}<h4>🛠 Hands-on / Deliverables</h4>${ul(w.hands)}</div>
      <div><h4>🔗 Study material</h4>${w.mat.map(id=>RESOURCES.find(r=>r.id===id)).filter(Boolean).map(r=>`<p>${link(r.url,r.title)} <span class="tag">${r.type}</span></p>`).join("")}<p class="muted">Phase ${w.phase+1}: ${esc(PHASES[w.phase].name)}<br>DSA: ${esc(w.dsa)}</p></div></div>
    </article>`).join("")}`;
  },
  resources(){
    return `<h1>Material Guide</h1><div class="filters"><input id="q" type="search" placeholder="Search resources (e.g. spark, airflow, youtube)…" aria-label="Search resources"></div>
    <p class="muted" id="n"></p><div class="grid cols" id="list"></div>`;
  },
  notes(){
    const body = s => s.type==="code" ? `<pre>${esc(s.body)}</pre>`
      : s.type==="list" ? `<ul>${s.body.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`
      : s.type==="qa" ? s.body.map(([q,a])=>`<div class="qa"><p><b>${esc(q)}</b><br>${esc(a)}</p></div>`).join("")
      : `<div class="scroll"><table><tr>${s.body[0].map(h=>`<th>${esc(h)}</th>`).join("")}</tr>${s.body.slice(1).map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table></div>`;
    return `<h1 class="noprint">Cheat Sheets (printable PDF)</h1><p class="muted noprint">Notes for this roadmap. Click <b>Print / Save as PDF</b> to download.</p><p class="noprint"><button data-print="all">Print all / save as PDF</button></p>
    ${SHEETS.map(s=>`<section class="card sheet" id="sheet-${s.id}"><h2>${esc(s.title)}</h2>${body(s)}<button class="noprint btn primary" data-print="${s.id}">🖨 Print / Save as PDF</button></section>`).join("")}${dsaTrack()}`;
  },
  career(){
    const cards=l=>`<div class="grid">${l.map(([h,items])=>`<div class="card"><h3>${esc(h)}</h3><ul>${items.map(i=>`<li>${esc(i)}</li>`).join("")}</ul></div>`).join("")}</div>`;
    return `<h1>Job Strategy for 18 LPA</h1>${cards(CAREER)}<h2>Reality check</h2>${cards(REALITY)}
    <p class="muted">Salary source: ${link("https://www.masaischool.com/resources/data-engineer-salary-in-india","Masai summary of self-reported AmbitionBox data")}. Figures change; check again before negotiating.</p>`;
  }
};

function filterResources(){
  const q=$("#q").value.trim().toLowerCase();
  const hits=RESOURCES.filter(r=>`${r.title} ${r.type}`.toLowerCase().includes(q));
  $("#n").textContent=`${hits.length} resource${hits.length===1?"":"s"}`;
  $("#list").innerHTML=[...new Set(hits.map(r=>r.type))].map(t=>`<div class="card"><h4 class="type">${t}</h4>${hits.filter(r=>r.type===t).map(r=>`<p>${link(r.url,r.title)} <span class="tag">${t}</span></p>`).join("")}</div>`).join("");
}
const page = () => Object.hasOwn(PAGES, location.hash.slice(1)) ? location.hash.slice(1) : "home";
const weekDone = w => !!done[weekKey(w)];
function updateProgress(){ const c=WEEKS.filter(weekDone).length; $("#bar").value=c; $("#barText").textContent=`${c} / ${WEEKS.length} weeks`; }
function render(){
  const p=page();
  $("#view").innerHTML=views[p]();
  document.title=`${PAGES[p]} · Roadmap to Data Engineer`;
  $(".topnav").innerHTML=Object.entries(PAGES).map(([k,v])=>`<a href="#${k}" ${k===p?'aria-current="page"':""}>${v}</a>`).join("");
  const weeks=PHASES.map((_,i)=>`<h4>Phase ${i+1}</h4>${WEEKS.filter(w=>w.phase===i).map(w=>`<a href="#schedule" data-week="${w.n}">W${w.n} · ${esc(w.title)}</a>`).join("")}`).join("");
  const sheets=p==="notes"?`<h4>Notes</h4>${SHEETS.map(s=>`<button class="jump" data-sheet="${s.id}">${esc(s.title)}</button>`).join("")}<button class="jump" data-sheet="track">DSA track</button>`:"";
  $("#side").innerHTML=`<div class="mobnav">${$(".topnav").innerHTML}</div><p class="ov">Overall progress</p><progress id="bar" max="${WEEKS.length}" value="0"></progress><p class="muted" id="barText"></p>${sheets}${weeks}`;
  if(p==="resources"){ $("#q").oninput=filterResources; filterResources(); }
  updateProgress();
}
const jump = id => document.getElementById(id)?.scrollIntoView({block:"start"});
const mobile = matchMedia("(max-width:1050px)");
const openMenu = v => { document.body.classList.toggle("open",v); $("#menu").setAttribute("aria-expanded",v); };
let pendingWeek = null;
addEventListener("hashchange",()=>{ openMenu(false); render(); scrollTo(0,0); if(pendingWeek){ jump("week-"+pendingWeek); pendingWeek=null; } });
addEventListener("afterprint",()=>{ document.body.classList.remove("print-one"); document.querySelector(".printing")?.classList.remove("printing"); });

document.addEventListener("click",e=>{
  const t=e.target.closest("button,a"); if(!t) return;
  if(t.id==="menu"){ if(mobile.matches) return openMenu(!document.body.classList.contains("open")); return document.body.classList.toggle("closed"); }
  if(t.id==="theme") return setTheme(document.documentElement.dataset.theme==="dark"?"light":"dark",true);
  if(t.dataset.week){ openMenu(false); const n=+t.dataset.week; openWeeks.add(n); phase=null; if(page()==="schedule"){ e.preventDefault(); render(); jump("week-"+n); } else pendingWeek=n; }
  if(t.dataset.open){ const n=+t.dataset.open, open=!openWeeks.has(n); openWeeks[open?"add":"delete"](n); t.setAttribute("aria-expanded",open); t.closest("article").querySelector(".wbody").hidden=!open; }
  if(t.dataset.phase!==undefined){ phase=t.dataset.phase===""?null:+t.dataset.phase; render(); }
  if(t.dataset.sheet){ openMenu(false); jump("sheet-"+t.dataset.sheet); }
  if(t.dataset.print){
    if(t.dataset.print!=="all"){ document.body.classList.add("print-one"); $("#sheet-"+t.dataset.print).classList.add("printing"); }
    print();
  }
  if(t.id==="reset" && confirm("Clear all progress?")){ done={}; store.set("done",done); render(); }
  if(t.id==="export"){
    const a=document.createElement("a");
    a.href=URL.createObjectURL(new Blob([JSON.stringify(done)],{type:"application/json"}));
    a.download="roadmap2de-progress.json"; a.click(); URL.revokeObjectURL(a.href);
  }
  if(t.id==="import") $("#file").click();
});
document.addEventListener("change",async e=>{
  if(e.target.id==="file"){
    try { const d=JSON.parse(await e.target.files[0].text()); if(!d||typeof d!=="object") throw 0; done=d; store.set("done",done); render(); }
    catch { alert("That file is not a valid progress export."); }
    return;
  }
  const key=e.target.dataset.key; if(!key) return;
  done[key]=e.target.checked; store.set("done",done); updateProgress();
  if($("#bBar")){ const c=BASICS.filter((_,i)=>done["basic-"+i]).length; $("#bBar").value=c; $("#bText").textContent=`${c} / ${BASICS.length} modules done`; }
  e.target.closest("article")?.classList.toggle("done",e.target.checked);
});
function setTheme(t,save){ document.documentElement.dataset.theme=t; $("#theme").setAttribute("aria-checked",t==="dark"); if(save) store.set("theme",t); }
setTheme(store.get("theme","dark"));
render();
