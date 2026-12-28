const STATE_KEY = "wondernest_v4_state";
let state = { xp: 0, streak: 0, quizCount: 0 };
try {
  const saved = JSON.parse(localStorage.getItem(STATE_KEY) || "null");
  if (saved) state = { ...state, ...saved };
} catch {}

function saveState() {
  localStorage.setItem(STATE_KEY, JSON.stringify(state));
  document.getElementById("hud-xp").textContent = state.xp;
  document.getElementById("hud-streak").textContent = state.streak;
  document.getElementById("hud-level").textContent = "Lv " + (Math.floor(state.xp / 100) + 1);
}

function switchTab(name) {
  document.querySelectorAll(".panel").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
  document.getElementById("panel-" + name).classList.add("active");
  document.querySelector(`.tab-btn[data-tab="${name}"]`).classList.add("active");
}

function filterLib(cat, btn) {
  document.querySelectorAll("#panel-library .chip").forEach(c => c.classList.remove("active"));
  btn.classList.add("active");
  renderPrintableLibrary(cat);
}

let currentWS = [];
function buildWorksheet() {
  const op = document.getElementById("ws-op").value;
  const level = Number(document.getElementById("ws-level").value);
  currentWS = generateWorksheet(op, level, 12);
  document.getElementById("ws-container").innerHTML = currentWS
    .map(q => `<div class="ws-item">${q.prompt} = _____</div>`)
    .join("");
}

const bank = [
  { q: "Which planet is known as the Red Planet?", opts: ["Venus", "Mars", "Jupiter"], ans: 1 },
  { q: "What is 6 × 7?", opts: ["36", "42", "48"], ans: 1 },
  { q: "Which part of a plant drinks water?", opts: ["Roots", "Petals", "Seeds"], ans: 0 }
];
let curQ = bank[0];

function loadNextQuiz() {
  curQ = bank[Math.floor(Math.random() * bank.length)];
  document.getElementById("quiz-q").textContent = curQ.q;
  document.getElementById("quiz-fb").textContent = "";
  const box = document.getElementById("quiz-opts");
  box.innerHTML = "";
  curQ.opts.forEach((opt, i) => {
    const b = document.createElement("button");
    b.className = "btn btn-light";
    b.textContent = opt;
    b.onclick = () => {
      state.quizCount += 1;
      if (i === curQ.ans) {
        state.xp += 10;
        state.streak += 1;
        document.getElementById("quiz-fb").textContent = "Correct! +10 XP";
      } else {
        state.streak = 0;
        document.getElementById("quiz-fb").textContent = "Not quite — try Next Question!";
      }
      saveState();
    };
    box.appendChild(b);
  });
}

saveState();
renderPrintableLibrary("all");
buildWorksheet();
loadNextQuiz();
