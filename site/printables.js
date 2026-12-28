// WonderNest v4 — Wave 1 Printable Library & Real Sheet Generator
const PRINTABLE_CATALOG = {
  math: [
    {
      id: "math-before-after",
      title: "Before & After Numbers",
      meta: "Ages 5–7 • Math",
      desc: "Fill in the missing neighbor numbers to build number-line fluency.",
      type: "table",
      rows: [
        ["___", "8", "___"],
        ["___", "15", "___"],
        ["___", "24", "___"],
        ["___", "39", "___"],
        ["___", "50", "___"]
      ]
    },
    {
      id: "math-patterns",
      title: "Skip-Counting & Patterns",
      meta: "Ages 6–9 • Math",
      desc: "Spot the rule and complete the next two numbers in each sequence.",
      type: "list",
      items: [
        "2, 4, 6, 8, ___, ___",
        "5, 10, 15, 20, ___, ___",
        "10, 20, 30, ___, ___, 60",
        "3, 6, 9, ___, ___, 18",
        "100, 90, 80, ___, ___, 50"
      ]
    },
    {
      id: "math-mental",
      title: "Mental Math Sprint (10 Qs)",
      meta: "Ages 7–10 • Math",
      desc: "Quick daily warm-up problems for home or morning bell-work.",
      type: "math-gen",
      op: "add",
      level: 2
    },
    {
      id: "math-mul-drill",
      title: "Multiplication Facts Sheet",
      meta: "Ages 7–10 • Math",
      desc: "Practice tables up to 10 with clean write-in boxes.",
      type: "math-gen",
      op: "mul",
      level: 2
    }
  ],
  inclusive: [
    {
      id: "inc-first-then",
      title: "Printable First–Then Board",
      meta: "All Ages • Visual Support",
      desc: "Educational visual support (not a medical/diagnostic tool) for calm transitions.",
      type: "cards",
      cards: [
        { label: "FIRST", title: "3 Math Sums or Reading", icon: "📘" },
        { label: "THEN", title: "Drawing / LEGO / Break", icon: "🎨" }
      ]
    },
    {
      id: "inc-morning-routine",
      title: "Morning & Hygiene Cards",
      meta: "Ages 3–10 • Life Skills",
      desc: "Large-symbol cards to cut out, laminate, or check off each morning.",
      type: "cards",
      cards: [
        { label: "Step 1", title: "Wake & Stretch", icon: "🌅" },
        { label: "Step 2", title: "Brush Teeth", icon: "🪥" },
        { label: "Step 3", title: "Wash Hands & Face", icon: "🧼" },
        { label: "Step 4", title: "Breakfast & Pack Bag", icon: "🎒" }
      ]
    },
    {
      id: "inc-emotions",
      title: "Feelings & Calm-Down Chart",
      meta: "Ages 4–12 • Self-Regulation",
      desc: "Simple emotion check-in with optional calm-down actions.",
      type: "cards",
      cards: [
        { label: "Happy", title: "Share a smile", icon: "😊" },
        { label: "Tired", title: "Rest eyes 1 min", icon: "😴" },
        { label: "Frustrated", title: "3 belly breaths", icon: "🌬️" },
        { label: "Ready", title: "Start next task", icon: "⭐" }
      ]
    }
  ],
  corners: [
    {
      id: "corner-reading-log",
      title: "Weekly Reading Tracker",
      meta: "Parent’s Corner • Ages 5–12",
      desc: "Track minutes read or books finished across 7 days.",
      type: "table",
      rows: [
        ["Mon", "Title: ______________", "Mins: ___"],
        ["Tue", "Title: ______________", "Mins: ___"],
        ["Wed", "Title: ______________", "Mins: ___"],
        ["Thu", "Title: ______________", "Mins: ___"],
        ["Fri–Sun", "Title: ______________", "Mins: ___"]
      ]
    },
    {
      id: "corner-exit-ticket",
      title: "Classroom Exit Ticket",
      meta: "Teacher’s Corner • Grades 1–6",
      desc: "Quick end-of-lesson check-in for students before packing up.",
      type: "list",
      items: [
        "One thing I learned today: ___________________________",
        "One question I still have: ___________________________",
        "Circle how today felt:  [ Easy ]   [ Just Right ]   [ Tricky ]"
      ]
    },
    {
      id: "corner-reward-chart",
      title: "10-Star Goal Chart",
      meta: "Home & Class • Rewards",
      desc: "Color or sticker 10 stars toward a non-screen family or class reward.",
      type: "cards",
      cards: [
        { label: "Stars 1–5", title: "☆ ☆ ☆ ☆ ☆", icon: "🌟" },
        { label: "Stars 6–10", title: "☆ ☆ ☆ ☆ ☆", icon: "🏆" }
      ]
    }
  ]
};

function renderPrintableLibrary(category = "all") {
  const container = document.getElementById("lib-cards");
  if (!container) return;
  const entries = [];
  Object.keys(PRINTABLE_CATALOG).forEach(cat => {
    if (category !== "all" && category !== cat) return;
    PRINTABLE_CATALOG[cat].forEach(item => entries.push({ ...item, cat }));
  });

  container.innerHTML = entries.map(item => `
    <div class="card">
      <div style="font-size:0.78rem; font-weight:800; color:var(--sage-dark); text-transform:uppercase;">${item.meta}</div>
      <h3 style="margin-top:0.25rem;">${item.title}</h3>
      <p>${item.desc}</p>
      <button class="btn btn-primary btn-sm" onclick="openPrintableSheet('${item.cat}', '${item.id}')">📄 Open &amp; Print Sheet</button>
    </div>
  `).join("");
}

function openPrintableSheet(cat, id) {
  const item = (PRINTABLE_CATALOG[cat] || []).find(x => x.id === id);
  if (!item) return;
  const sheet = document.getElementById("sheet-preview");
  let bodyHtml = "";

  if (item.type === "table") {
    bodyHtml = `<table class="print-table">${item.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;
  } else if (item.type === "list") {
    bodyHtml = `<ol class="print-list">${item.items.map(i => `<li>${i}</li>`).join("")}</ol>`;
  } else if (item.type === "cards") {
    bodyHtml = `<div class="print-cards">${item.cards.map(c => `<div class="print-card"><div style="font-size:2rem;">${c.icon}</div><strong>${c.label}</strong><div>${c.title}</div></div>`).join("")}</div>`;
  } else if (item.type === "math-gen") {
    const qs = generateWorksheet(item.op, item.level, 10);
    bodyHtml = `<div class="ws-grid">${qs.map(q => `<div class="ws-item"><div>${q.prompt} = _____</div></div>`).join("")}</div>`;
  }

  sheet.innerHTML = `
    <div class="card" style="border:2px solid var(--sage-dark); margin-top:1rem;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
        <div>
          <div style="font-size:0.8rem; font-weight:800; color:var(--muted);">${item.meta}</div>
          <h3 style="margin:0;">${item.title}</h3>
        </div>
        <div class="no-print" style="display:flex; gap:0.4rem;">
          <button class="btn btn-warm btn-sm" onclick="window.print()">🖨 Print / Save PDF</button>
          <button class="btn btn-light btn-sm" onclick="document.getElementById('sheet-preview').innerHTML=''">✕ Close</button>
        </div>
      </div>
      <p style="margin-top:0.5rem;">Name: ______________________ &nbsp;&nbsp; Date: ______________</p>
      ${bodyHtml}
    </div>
  `;
  sheet.scrollIntoView({ behavior: "smooth" });
}
