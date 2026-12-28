let activeCategory = "all";
let activeExpSubject = "all";

RESOURCES.forEach((r, idx) => { r.id = "res-" + idx; r.kind = "printable"; });
EXPERIMENTS.forEach(e => { e.kind = "experiment"; });

function switchView(view) {
  document.getElementById("tab-experiments").classList.toggle("active", view === "experiments");
  document.getElementById("tab-printables").classList.toggle("active", view === "printables");
  document.getElementById("view-experiments").style.display = view === "experiments" ? "block" : "none";
  document.getElementById("view-printables").style.display = view === "printables" ? "block" : "none";
}

function renderRecommendations() {
  const allItems = [...EXPERIMENTS, ...RESOURCES];
  const recs = getRecommendations(allItems, 4);
  const grid = document.getElementById("rec-grid");
  grid.innerHTML = recs.map(item => {
    const label = item.kind === "experiment" ? `🧪 ${item.subject}` : `📄 ${item.cat}`;
    const btnFn = item.kind === "experiment"
      ? `openExperiment('${item.id}')`
      : `openSheet(${RESOURCES.indexOf(item)})`;
    return `
      <div class="rec-card">
        <div>
          <span class="badge" style="margin-bottom:0.2rem;">${label}</span>
          <div style="font-weight:700; font-size:0.95rem;">${item.title}</div>
          <div style="font-size:0.8rem; color:var(--muted);">${item.age}</div>
        </div>
        <button class="btn btn-primary" style="padding:0.4rem 0.75rem; font-size:0.8rem;" onclick="${btnFn}">Open</button>
      </div>
    `;
  }).join("");
}

function clearRecs() {
  resetProfile();
  renderRecommendations();
  renderExperiments();
  renderLibrary();
}

function setExpSubject(subj, btn) {
  activeExpSubject = subj;
  document.querySelectorAll("#exp-cat-bar .cat-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderExperiments();
}

function renderExperiments() {
  const q = (document.getElementById("exp-search").value || "").toLowerCase().trim();
  const profile = loadProfile();
  const completedCount = EXPERIMENTS.filter(e => profile.completed[e.id]).length;
  document.getElementById("exp-completed-badge").textContent = `${completedCount} / ${EXPERIMENTS.length} Completed`;

  const filtered = EXPERIMENTS.filter(e => {
    const matchSubj = activeExpSubject === "all" || e.subject === activeExpSubject;
    const matchQ = !q ||
      e.title.toLowerCase().includes(q) ||
      e.subject.toLowerCase().includes(q) ||
      e.intro.toLowerCase().includes(q) ||
      e.materials.join(" ").toLowerCase().includes(q);
    return matchSubj && matchQ;
  });

  document.getElementById("exp-count-bar").textContent = `Showing ${filtered.length} experiment${filtered.length === 1 ? "" : "s"}${activeExpSubject !== "all" ? " in " + activeExpSubject : ""}`;

  const grid = document.getElementById("exp-grid");
  grid.innerHTML = filtered.map(e => {
    const liked = profile.likes[e.id] ? "liked" : "";
    const disliked = profile.dislikes[e.id] ? "disliked" : "";
    const done = profile.completed[e.id] ? "done" : "";
    return `
      <div class="card">
        <div>
          <span class="badge">${e.subject} • ${e.difficulty}</span>
          <h3>${e.title}</h3>
          <p>${e.age} • ${e.time}</p>
          <p style="margin-top:0.35rem; font-size:0.86rem;">${e.intro}</p>
        </div>
        <div class="card-actions">
          <button class="btn btn-primary" style="flex:1;" onclick="openExperiment('${e.id}')">Open Guide</button>
          <button class="icon-btn ${liked}" title="Like" onclick="onLike('${e.id}','experiment')">👍</button>
          <button class="icon-btn ${disliked}" title="Dislike" onclick="onDislike('${e.id}','experiment')">👎</button>
          <button class="icon-btn ${done}" title="Mark completed" onclick="onComplete('${e.id}','experiment')">${done ? "✓ Done" : "○ Done"}</button>
        </div>
      </div>
    `;
  }).join("");
}

function onLike(id, kind) {
  const item = kind === "experiment" ? EXPERIMENTS.find(x => x.id === id) : RESOURCES.find(x => x.id === id);
  toggleLike(id, item);
  renderRecommendations();
  renderExperiments();
  renderLibrary();
}
function onDislike(id, kind) {
  const item = kind === "experiment" ? EXPERIMENTS.find(x => x.id === id) : RESOURCES.find(x => x.id === id);
  toggleDislike(id, item);
  renderRecommendations();
  renderExperiments();
  renderLibrary();
}
function onComplete(id, kind) {
  const item = kind === "experiment" ? EXPERIMENTS.find(x => x.id === id) : RESOURCES.find(x => x.id === id);
  toggleCompleted(id, item);
  renderRecommendations();
  renderExperiments();
  renderLibrary();
}

function openExperiment(id) {
  const e = EXPERIMENTS.find(x => x.id === id);
  if (!e) return;
  trackView(id, e);
  renderRecommendations();
  const profile = loadProfile();
  const done = !!profile.completed[id];
  const content = document.getElementById("sheet-content");
  content.innerHTML = `
    <div class="sheet-header">
      <div>
        <div class="sheet-meta">${e.subject} • ${e.age} • ${e.difficulty} • ${e.time}</div>
        <h2 style="margin:0.2rem 0 0;">${e.title}</h2>
      </div>
      <div class="no-print" style="display:flex; gap:0.4rem; flex-wrap:wrap;">
        <button class="icon-btn ${done ? "done" : ""}" onclick="onComplete('${e.id}','experiment'); openExperiment('${e.id}')">${done ? "✓ Completed" : "○ Mark Complete"}</button>
        <button class="btn btn-primary" onclick="window.print()">Print / Save PDF</button>
        <button class="btn btn-secondary" onclick="closeSheet()">Close</button>
      </div>
    </div>

    <div class="sheet-instructions"><strong>Overview:</strong> ${e.intro}</div>
    ${typeof getExperimentAnimation === "function" ? getExperimentAnimation(e) : ""}

    <div class="exp-section">
      <h4>Learning Objectives</h4>
      <ul>${e.objectives.map(o => `<li>${o}</li>`).join("")}</ul>
    </div>

    <div class="exp-section">
      <h4>Materials Required</h4>
      <ul>${e.materials.map(m => `<li>${m}</li>`).join("")}</ul>
      <p><strong>Preparation:</strong> ${e.prep}</p>
    </div>

    <div class="exp-section">
      <h4>Safety First</h4>
      <div class="safety-box">${e.safety}</div>
    </div>

    <div class="exp-section">
      <h4>Let’s Get Started (Question &amp; Hypothesis)</h4>
      <p><strong>Question:</strong> ${e.question}</p>
      <p><strong>Prediction Prompt:</strong> ${e.predictionPrompt}</p>
      <div class="write-box" style="min-height:70px;">My Hypothesis (I think this will happen because...)</div>
    </div>

    <div class="exp-section">
      <h4>Step-by-Step Instructions</h4>
      <ol class="ws-list">${e.steps.map(s => `<li>${s}</li>`).join("")}</ol>
    </div>

    <div class="exp-section">
      <h4>The Science Behind It</h4>
      <p>${e.science}</p>
      <p><strong>Interesting Fact:</strong> ${e.facts}</p>
      <p><strong>Everyday Connection:</strong> ${e.everyday}</p>
    </div>

    <div class="exp-section">
      <h4>Experiment Results &amp; Observation</h4>
      <div class="write-box" style="min-height:80px;">What actually happened? What surprised you? What would you change next time?</div>
    </div>

    <div class="exp-section">
      <h4>Think Further</h4>
      <ul>${e.thinkFurther.map(q => `<li>${q}</li>`).join("")}</ul>
      <p><strong>Related Experiment:</strong> ${e.related}</p>
    </div>

    <div class="no-print exp-section">
      <h4>Supporting Printable Worksheets</h4>
      <div class="support-bar">
        <button class="btn btn-secondary" onclick="printSupportSheet('${e.id}','checklist')">Materials Checklist</button>
        <button class="btn btn-secondary" onclick="printSupportSheet('${e.id}','hypothesis')">Hypothesis Worksheet</button>
        <button class="btn btn-secondary" onclick="printSupportSheet('${e.id}','observation')">Observation &amp; Results</button>
      </div>
    </div>
  `;
  document.getElementById("sheet-modal").classList.add("open");
}

function printSupportSheet(id, type) {
  const e = EXPERIMENTS.find(x => x.id === id);
  if (!e) return;
  const content = document.getElementById("sheet-content");
  let title = "", body = "";
  if (type === "checklist") {
    title = `Materials Checklist — ${e.title}`;
    body = `<ul>${e.materials.map(m => `<li style="margin:0.6rem 0; font-size:1.05rem;">☐ ${m}</li>`).join("")}</ul>`;
  } else if (type === "hypothesis") {
    title = `Hypothesis Worksheet — ${e.title}`;
    body = `<p><strong>Question:</strong> ${e.question}</p><div class="write-box" style="min-height:140px;">My Prediction:</div><div class="write-box" style="min-height:140px;">Why I think this will happen:</div>`;
  } else {
    title = `Observation & Results — ${e.title}`;
    body = `<div class="write-box" style="min-height:110px;">What I observed during the experiment:</div><div class="write-box" style="min-height:110px;">What I learned:</div><div class="write-box" style="min-height:110px;">My conclusion:</div>`;
  }
  content.innerHTML = `
    <div class="sheet-header">
      <div><div class="sheet-meta">STEM Lab Printable</div><h2 style="margin:0.2rem 0 0;">${title}</h2></div>
      <div class="no-print" style="display:flex; gap:0.4rem;">
        <button class="btn btn-secondary" onclick="openExperiment('${e.id}')">← Back to Guide</button>
        <button class="btn btn-primary" onclick="window.print()">Print / Save PDF</button>
      </div>
    </div>
    <div class="sheet-lines"><span>Name: _______________________</span><span>Date: _____________</span></div>
    ${body}
  `;
}

function setCategory(cat, btn) {
  activeCategory = cat;
  document.querySelectorAll("#cat-bar .cat-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderLibrary();
}

function renderLibrary() {
  const q = (document.getElementById("search-box").value || "").toLowerCase().trim();
  const profile = loadProfile();
  const filtered = RESOURCES.filter(r => {
    const matchCat = activeCategory === "all" || r.cat === activeCategory;
    const matchQ = !q ||
      r.title.toLowerCase().includes(q) ||
      r.cat.toLowerCase().includes(q) ||
      r.sub.toLowerCase().includes(q) ||
      r.instructions.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  document.getElementById("total-badge").textContent = `${RESOURCES.length} Free Printables`;
  document.getElementById("count-bar").textContent = `Showing ${filtered.length} printable${filtered.length === 1 ? "" : "s"}${activeCategory !== "all" ? " in " + activeCategory : ""}`;

  const grid = document.getElementById("library-grid");
  grid.innerHTML = filtered.map(r => {
    const realIdx = RESOURCES.indexOf(r);
    const liked = profile.likes[r.id] ? "liked" : "";
    const disliked = profile.dislikes[r.id] ? "disliked" : "";
    return `
      <div class="card">
        <div>
          <span class="badge">${r.cat}</span>
          <h3>${r.title}</h3>
          <p>${r.sub} • ${r.age}</p>
        </div>
        <div class="card-actions">
          <button class="btn btn-primary" style="flex:1;" onclick="openSheet(${realIdx})">Open &amp; Print</button>
          <button class="icon-btn ${liked}" title="Like" onclick="onLike('${r.id}','printable')">👍</button>
          <button class="icon-btn ${disliked}" title="Dislike" onclick="onDislike('${r.id}','printable')">👎</button>
        </div>
      </div>
    `;
  }).join("");
}

function openSheet(index) {
  const r = RESOURCES[index];
  if (!r) return;
  trackView(r.id, r);
  renderRecommendations();
  const content = document.getElementById("sheet-content");
  let bodyHtml = "";
  if (r.type === "list") {
    bodyHtml = `<ol class="ws-list">${r.items.map(it => `<li>${it}</li>`).join("")}</ol>`;
  } else if (r.type === "cards") {
    bodyHtml = `<div class="ws-grid-boxes">${r.cards.map(c => `<div class="ws-box"><div class="big">${c.icon}</div><strong>${c.label}</strong><div>${c.text}</div></div>`).join("")}</div>`;
  } else if (r.type === "table") {
    const head = r.headers ? `<thead><tr>${r.headers.map(h => `<th>${h}</th>`).join("")}</tr></thead>` : "";
    const rows = r.rows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join("")}</tr>`).join("");
    bodyHtml = `<table class="sheet-table">${head}<tbody>${rows}</tbody></table>`;
  } else if (r.type === "draw") {
    bodyHtml = `<p><strong>Prompt:</strong> ${r.prompt}</p><div class="write-box" style="min-height:240px;">Draw or create your picture in this space</div>` +
      (r.questions ? `<ol class="ws-list">${r.questions.map(q => `<li>${q}</li>`).join("")}</ol>` : "");
  }
  const disclaimer = r.cat === "Inclusive Learning"
    ? `<div class="disclaimer">Note: This is a practical educational support designed for visual and structured learning. It is not a medical treatment or diagnostic tool.</div>`
    : `<div class="disclaimer">WonderNest Learning • Free for personal, classroom, and home use.</div>`;
  content.innerHTML = `
    <div class="sheet-header">
      <div><div class="sheet-meta">${r.cat} • ${r.sub} • ${r.age}</div><h2 style="margin:0.2rem 0 0;">${r.title}</h2></div>
      <div class="no-print" style="display:flex; gap:0.45rem; flex-wrap:wrap;">
        <button class="btn btn-primary" onclick="window.print()">Print / Save PDF</button>
        <button class="btn btn-secondary" onclick="closeSheet()">Close</button>
      </div>
    </div>
    <div class="sheet-lines"><span>Name: _______________________</span><span>Date: _____________</span></div>
    <div class="sheet-instructions"><strong>Directions:</strong> ${r.instructions}</div>
    ${bodyHtml}
    ${disclaimer}
  `;
  document.getElementById("sheet-modal").classList.add("open");
}

function closeSheet() {
  document.getElementById("sheet-modal").classList.remove("open");
}

document.getElementById("sheet-modal").addEventListener("click", (e) => {
  if (e.target.id === "sheet-modal") closeSheet();
});

renderRecommendations();
renderExperiments();
renderLibrary();

function refreshUserHeader() {
  const user = getCurrentUser();
  const g = document.getElementById("user-greeting");
  const r = document.getElementById("rec-user-name");
  if (g) g.textContent = user.isGuest ? "Guest Explorer" : `${user.name} (${user.ageGroup})`;
  if (r) r.textContent = user.isGuest ? "You" : user.name;
}

function openAuthModal() {
  const user = getCurrentUser();
  const content = document.getElementById("sheet-content");
  const subjects = ["Chemistry","Physics","Biology","Engineering","Environmental Science","Earth Science","Space Science","Mathematics","English"];
  const signedInBlock = !user.isGuest ? `
    <div class="sheet-instructions" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
      <span>Signed in as <strong>${user.name}</strong> (${user.ageGroup})</span>
      <button class="btn btn-secondary" onclick="logoutAccount(); refreshUserHeader(); renderRecommendations(); renderExperiments(); renderLibrary(); closeSheet();">Switch to Guest / Sign Out</button>
    </div>` : "";
  content.innerHTML = `
    <div class="sheet-header">
      <div><div class="sheet-meta">Easy Local Profile</div><h2 style="margin:0.2rem 0 0;">Sign Up or Log In</h2></div>
      <button class="btn btn-secondary" onclick="closeSheet()">Close</button>
    </div>
    ${signedInBlock}
    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:1.25rem;">
      <div>
        <h3 style="margin-top:0;">Create Free Profile</h3>
        <div class="form-field"><label>Name</label><input id="su-name" placeholder="e.g., Maya" /></div>
        <div class="form-field"><label>Email (optional)</label><input id="su-email" type="email" placeholder="parent@example.com" /></div>
        <div class="form-field"><label>4-Digit PIN (optional)</label><input id="su-pin" type="password" placeholder="e.g., 1234" /></div>
        <div class="form-field"><label>Age Group</label>
          <select id="su-age"><option>Ages 3–5</option><option selected>Ages 5–8</option><option>Ages 8–12</option><option>Parent / Teacher</option></select>
        </div>
        <div class="form-field"><label>Favourite Subjects</label>
          <div class="subj-checks">${subjects.map(s => `<label><input type="checkbox" class="su-subj" value="${s}" /> ${s}</label>`).join("")}</div>
        </div>
        <button class="btn btn-primary" onclick="handleSignUp()">Create Account &amp; Personalize</button>
        <div id="su-msg" style="font-size:0.85rem; margin-top:0.4rem; color:#c62828;"></div>
      </div>
      <div>
        <h3 style="margin-top:0;">Returning User</h3>
        <div class="form-field"><label>Name or Email</label><input id="li-id" placeholder="Maya or email" /></div>
        <div class="form-field"><label>PIN (if set)</label><input id="li-pin" type="password" /></div>
        <button class="btn btn-primary" onclick="handleLogin()">Log In</button>
        <div id="li-msg" style="font-size:0.85rem; margin-top:0.4rem; color:#c62828;"></div>
        <p style="font-size:0.8rem; color:var(--muted); margin-top:1rem;">Note: Accounts are saved privately in your browser (<code>localStorage</code>) on this static GitHub Pages site.</p>
      </div>
    </div>
  `;
  document.getElementById("sheet-modal").classList.add("open");
}

function handleSignUp() {
  const favs = [...document.querySelectorAll(".su-subj:checked")].map(el => el.value);
  const res = createAccount({
    name: document.getElementById("su-name").value,
    email: document.getElementById("su-email").value,
    pin: document.getElementById("su-pin").value,
    ageGroup: document.getElementById("su-age").value,
    favouriteSubjects: favs
  });
  if (!res.ok) { document.getElementById("su-msg").textContent = res.error; return; }
  refreshUserHeader(); renderRecommendations(); renderExperiments(); renderLibrary(); closeSheet();
}

function handleLogin() {
  const res = loginAccount(document.getElementById("li-id").value, document.getElementById("li-pin").value);
  if (!res.ok) { document.getElementById("li-msg").textContent = res.error; return; }
  refreshUserHeader(); renderRecommendations(); renderExperiments(); renderLibrary(); closeSheet();
}

refreshUserHeader();
