let activeCategory = "all";

function setCategory(cat, btn) {
  activeCategory = cat;
  document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderLibrary();
}

function renderLibrary() {
  const q = (document.getElementById("search-box").value || "").toLowerCase().trim();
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
  if (filtered.length === 0) {
    grid.innerHTML = `<div class="card"><p>No matching worksheets found. Try another search word.</p></div>`;
    return;
  }

  grid.innerHTML = filtered.map((r, i) => {
    const realIdx = RESOURCES.indexOf(r);
    return `
      <div class="card">
        <div>
          <span class="badge">${r.cat}</span>
          <h3>${r.title}</h3>
          <p>${r.sub} • ${r.age}</p>
        </div>
        <button class="btn btn-primary" onclick="openSheet(${realIdx})">Open &amp; Print / Save PDF</button>
      </div>
    `;
  }).join("");
}

function openSheet(index) {
  const r = RESOURCES[index];
  if (!r) return;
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
    bodyHtml = `<p><strong>Prompt:</strong> ${r.prompt}</p><div class="write-box" style="min-height:260px;">Draw or create your picture in this space</div>` +
      (r.questions ? `<ol class="ws-list">${r.questions.map(q => `<li>${q}</li>`).join("")}</ol>` : "");
  }

  const disclaimer = r.cat === "Inclusive Learning"
    ? `<div class="disclaimer">Note: This is a practical educational support designed for visual and structured learning. It is not a medical treatment or diagnostic tool.</div>`
    : `<div class="disclaimer">WonderNest Learning • Free for personal, classroom, and home use.</div>`;

  content.innerHTML = `
    <div class="sheet-header">
      <div>
        <div class="sheet-meta">${r.cat} • ${r.sub} • ${r.age}</div>
        <h2 id="sheet-title" style="margin:0.2rem 0 0;">${r.title}</h2>
      </div>
      <div class="no-print" style="display:flex; gap:0.45rem; flex-wrap:wrap;">
        <button class="btn btn-primary" onclick="window.print()">Print / Save PDF</button>
        <button class="btn btn-secondary" onclick="closeSheet()">Close</button>
      </div>
    </div>
    <div class="sheet-lines">
      <span>Name: _______________________</span>
      <span>Date: _____________</span>
    </div>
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

renderLibrary();
