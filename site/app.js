import { makeSheet } from "./gen.js";
const $ = (id) => document.getElementById(id);
let sheet = [];
function show() {
  $("questions").replaceChildren(...sheet.map((q) => {
    const li = document.createElement("li");
    li.textContent = `${q.text} ${$("answers").checked ? q.answer : "____"}`;
    return li;
  }));
}
function make() {
  const layout = $("layout").value;
  sheet = makeSheet({ grade: $("grade").value, op: $("op").value, layout });
  $("sheet").className = layout;
  show();
}
["grade", "op", "layout"].forEach((id) => $(id).addEventListener("change", make));
$("make").addEventListener("click", make);
$("answers").addEventListener("change", show);
$("print").addEventListener("click", () => window.print());
make();
