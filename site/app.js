import { makeSheet } from "./gen.js";
const $ = (id) => document.getElementById(id);
const pick = (name) => document.querySelector(`input[name="${name}"]:checked`).value;
let sheet = [];
function show() {
  $("questions").replaceChildren(...sheet.map((q) => {
    const li = document.createElement("li");
    li.textContent = `${q.text} ${$("answers").checked ? q.answer : "_____"}`;
    return li;
  }));
}
function make() {
  const layout = pick("layout");
  sheet = makeSheet({ grade: pick("grade"), op: pick("op"), layout });
  $("sheet").className = layout;
  show();
}
document.querySelector(".panel").addEventListener("change", (e) => (e.target.id === "answers" ? show() : make()));
$("make").addEventListener("click", make);
$("print").addEventListener("click", () => window.print());
make();
