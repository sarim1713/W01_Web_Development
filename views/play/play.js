const dom_quiz = document.querySelector("#quiz");
const dom_question = document.querySelector("#question");
const dom_choiceA = document.querySelector("#A");
const dom_choiceB = document.querySelector("#B");
const dom_choiceC = document.querySelector("#C");
const dom_choiceD = document.querySelector("#D");
const dom_score = document.querySelector("#scoreContainer");
const dom_start = document.querySelector("#start");

dom_start.addEventListener("click", onStart);

let questions = JSON.parse(localStorage.getItem("questions")) || [];

if (questions.length === 0) {
  questions = [
    {
      title: "What does HTML stand for?",
      choiceA: "Hi Thierry More Laught",
      choiceB: "How To move Left",
      choiceC: "Ho Theary Missed the Laundry !",
      choiceD: "Hypertext Markup Language",
      correct: "D",
    },
    {
      title: "What does CSS stand for?",
      choiceA: "Cisco and Super Start",
      choiceB: "Ci So Sa",
      choiceC: "Cascading Style Sheets",
      choiceD: "I don't know !",
      correct: "C",
    }
  ];
}


let runningQuestionIndex = 0;
let score = 0;

function hide(el) { el.style.display = "none"; }
function show(el) { el.style.display = "block"; }

function onStart() {
  hide(dom_start);
  show(dom_quiz);
  renderQuestion();
}

function renderQuestion() {
  let q = questions[runningQuestionIndex];
  dom_question.innerText = q.title;
  dom_choiceA.innerText = q.choiceA;
  dom_choiceB.innerText = q.choiceB;
  dom_choiceC.innerText = q.choiceC;
  dom_choiceD.innerText = q.choiceD;
}

function checkAnswer(answer) {
  if (answer === questions[runningQuestionIndex].correct) {
    score++;
  }

  runningQuestionIndex++;

  if (runningQuestionIndex < questions.length) {
    renderQuestion();
  } else {
    hide(dom_quiz);
    show(dom_score);
    renderScore();
  }
}

function renderScore() {
  let percentage = Math.round((score / questions.length) * 100);
  let emoji = "";
  
  if (percentage < 20) {
    emoji = "😢";
  } else if (percentage < 40) {
    emoji = "😌";
  } else if (percentage < 60) {
    emoji = "🙃";
  } else if (percentage < 80) {
    emoji = "😳";
  } else {
    emoji = "😊";
  }

  dom_score.innerHTML = `<h2>Score: ${percentage}%</h2> <h1>${emoji}</h1>`;
}

show(dom_start);
hide(dom_quiz);
hide(dom_score);
