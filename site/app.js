const questions = [
  {
    q: "Which planet is known as the Red Planet?",
    opts: ["Venus", "Mars", "Jupiter", "Saturn"],
    ans: 1,
    exp: "Mars looks red because of iron oxide (rust) on its surface."
  },
  {
    q: "What is 7 × 6?",
    opts: ["36", "40", "42", "48"],
    ans: 2,
    exp: "Seven groups of six equals 42."
  },
  {
    q: "Which part of a plant absorbs water from the soil?",
    opts: ["Roots", "Leaves", "Petals", "Fruit"],
    ans: 0,
    exp: "Roots anchor the plant and soak up water and nutrients."
  }
];
let idx = 0;
let score = 0;

function renderQuestion() {
  const item = questions[idx];
  document.getElementById("q-text").innerHTML = "<strong>" + item.q + "</strong>";
  document.getElementById("q-feedback").textContent = "";
  const box = document.getElementById("q-options");
  box.innerHTML = "";
  item.opts.forEach((opt, i) => {
    const b = document.createElement("button");
    b.textContent = opt;
    b.onclick = () => checkAnswer(i);
    box.appendChild(b);
  });
}

function checkAnswer(choice) {
  const item = questions[idx];
  const fb = document.getElementById("q-feedback");
  if (choice === item.ans) {
    score += 1;
    document.getElementById("q-score").textContent = score;
    fb.textContent = "Correct! " + item.exp;
  } else {
    fb.textContent = "Not quite — " + item.exp;
  }
}

function nextQuestion() {
  idx = (idx + 1) % questions.length;
  renderQuestion();
}

renderQuestion();
