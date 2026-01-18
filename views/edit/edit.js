const title = document.getElementById("title");
const A = document.getElementById("A");
const B = document.getElementById("B");
const C = document.getElementById("C");
const D = document.getElementById("D");
const correct = document.getElementById("correct");
const saveBtn = document.getElementById("save");
const message = document.getElementById("message");

let questions = JSON.parse(localStorage.getItem("questions")) || [];

saveBtn.addEventListener("click", () => {
  let question = {
    title: title.value,
    choiceA: A.value,
    choiceB: B.value,
    choiceC: C.value,
    choiceD: D.value,
    correct: correct.value
  };

  questions.push(question);
  localStorage.setItem("questions", JSON.stringify(questions));

  message.innerText = "Question saved ✔";

  title.value = "";
  A.value = "";
  B.value = "";
  C.value = "";
  D.value = "";
});
