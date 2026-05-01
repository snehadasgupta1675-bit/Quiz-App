const questions = [
  { question: "1. What does HTML stand for?", answers: [
    { text: "A. Hyper Text Markup Language", correct: true },
    { text: "B. Home Tool Markup Language", correct: false },
    { text: "C. Hyperlinks Text Mark Language", correct: false },
    { text: "D. None", correct: false }
  ]},
  { question: "2. What does CSS stand for?", answers: [
    { text: "A. Cascading Style Sheets", correct: true },
    { text: "B. Creative Style System", correct: false },
    { text: "C. Computer Style Sheets", correct: false },
    { text: "D. Color Style Sheets", correct: false }
  ]},
  { question: "3. Which language is used for web interactivity?", answers: [
    { text: "A. JavaScript", correct: true },
    { text: "B. HTML", correct: false },
    { text: "C. CSS", correct: false },
    { text: "D. C++", correct: false }
  ]},
  { question: "4. Which tag is used for inserting image in HTML?", answers: [
    { text: "A. <img>", correct: true },
    { text: "B. <image>", correct: false },
    { text: "C. <pic>", correct: false },
    { text: "D. <src>", correct: false }
  ]},
  { question: "5. Which symbol is used for comments in JavaScript?", answers: [
    { text: "A. //", correct: true },
    { text: "B. <!-- -->", correct: false },
    { text: "C. ** **", correct: false },
    { text: "D. ##", correct: false }
  ]},
  { question: "6. Which is not a programming language?", answers: [
    { text: "A. HTML", correct: true },
    { text: "B. Python", correct: false },
    { text: "C. Java", correct: false },
    { text: "D. C++", correct: false }
  ]},
  { question: "7. Which tag is used for paragraph in HTML?", answers: [
    { text: "A. <p>", correct: true },
    { text: "B. <para>", correct: false },
    { text: "C. <text>", correct: false },
    { text: "D. <pg>", correct: false }
  ]},
  { question: "8. What does DOM stand for?", answers: [
    { text: "A. Document Object Model", correct: true },
    { text: "B. Data Object Model", correct: false },
    { text: "C. Digital Output Model", correct: false },
    { text: "D. None", correct: false }
  ]},
  { question: "9. Which company created JavaScript?", answers: [
    { text: "A. Netscape", correct: true },
    { text: "B. Microsoft", correct: false },
    { text: "C. Google", correct: false },
    { text: "D. Apple", correct: false }
  ]},
  { question: "10. Which CSS property changes text color?", answers: [
    { text: "A. color", correct: true },
    { text: "B. text-color", correct: false },
    { text: "C. font-color", correct: false },
    { text: "D. bgcolor", correct: false }
  ]},
  { question: "11. Which HTML tag creates a link?", answers: [
    { text: "A. <a>", correct: true },
    { text: "B. <link>", correct: false },
    { text: "C. <href>", correct: false },
    { text: "D. <url>", correct: false }
  ]},
  { question: "12. Which is used to store multiple values in JavaScript?", answers: [
    { text: "A. Array", correct: true },
    { text: "B. Variable", correct: false },
    { text: "C. Function", correct: false },
    { text: "D. Object only", correct: false }
  ]},
  { question: "13. Which operator is used for assignment?", answers: [
    { text: "A. =", correct: true },
    { text: "B. ==", correct: false },
    { text: "C. ===", correct: false },
    { text: "D. +=", correct: false }
  ]},
  { question: "14. Which HTML tag is used for line break?", answers: [
    { text: "A. <br>", correct: true },
    { text: "B. <lb>", correct: false },
    { text: "C. <break>", correct: false },
    { text: "D. <hr>", correct: false }
  ]},
  { question: "15. What is used to style a website?", answers: [
    { text: "A. CSS", correct: true },
    { text: "B. HTML", correct: false },
    { text: "C. Python", correct: false },
    { text: "D. Java", correct: false }
  ]}
];

/* ELEMENTS */
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const startBtn = document.getElementById("start-btn");

const questionEl = document.getElementById("question");
const answerBox = document.getElementById("answer-buttons");
const nextBtn = document.getElementById("next-btn");
const timerEl = document.getElementById("timer");
const scoreBox = document.getElementById("score-box");

let index = 0;
let score = 0;
let time = 90;
let timer;
let answered = false;

/* START */
startBtn.onclick = () => {
  startScreen.style.display = "none";
  quizScreen.classList.remove("hide");
  startQuiz();
};

function startQuiz() {
  index = 0;
  score = 0;
  showQuestion();
}

/* TIMER */
function startTimer() {
  if(timer) {
  clearInterval(timer);
  }

  time = 90;
  timerEl.innerText = time;

  timer = setInterval(() => {
    time--;
    timerEl.innerText = time;

    if (time <= 0) {
      clearInterval(timer);
      lockQuestion();
      nextBtn.style.display = "block";
    }
  }, 1000);
}

/* QUESTION */
function showQuestion() {
  clearInterval(timer);

  reset();
  answered = false;

  let q = questions[index];
  questionEl.innerText = q.question;

  q.answers.forEach(a => {
    const btn = document.createElement("button");
    btn.innerText = a.text;
    btn.classList.add("btn");

    if (a.correct) btn.dataset.correct = "true";

    btn.onclick = selectAnswer;
    answerBox.appendChild(btn);
  });

  startTimer();
}

/* RESET */
function reset() {
  nextBtn.style.display = "none";
  answerBox.innerHTML = "";
}

/* ANSWER LOGIC (FIXED COLORS) */
function selectAnswer(e) {
  if (answered) return;
  answered = true;

  clearInterval(timer);

  const selected = e.target;
  const isCorrect = selected.dataset.correct === "true";

  if (isCorrect) {
    selected.classList.add("correct");
    score++;
  } else {
    selected.classList.add("wrong");
  }

  // ONLY show correct answer (NOT all wrong answers)
  Array.from(answerBox.children).forEach(btn => {
    if (btn.dataset.correct === "true") {
      btn.classList.add("correct");
    }
    btn.disabled = true;
  });

  nextBtn.style.display = "block";
}

/* TIME OUT LOCK */
function lockQuestion() {
  answered = true;

  Array.from(answerBox.children).forEach(btn => {
    if (btn.dataset.correct === "true") {
      btn.classList.add("correct");
    }
    btn.disabled = true;
  });
}

/* NEXT BUTTON */
nextBtn.onclick = () => {
  index++;

  if (index < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
};

/* CONFETTI */
function confetti() {
  const el = document.createElement("div");
  el.innerHTML = "🎉🎊✨ PERFECT SCORE ✨🎊🎉";
  el.style.position = "fixed";
  el.style.top = "50%";
  el.style.left = "50%";
  el.style.transform = "translate(-50%,-50%)";
  el.style.fontSize = "40px";
  document.body.appendChild(el);

  setTimeout(() => el.remove(), 3000);
}

/* SHARE TEXT */
function text() {
  return `I scored ${score}/15 in Quiz App 🚀`;
}

/* SHARE */
function shareWhatsApp() {
  window.open(`https://wa.me/?text=${encodeURIComponent(text())}`, "_blank");
}

function shareTwitter() {
  window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text())}`, "_blank");
}

function shareLinkedIn() {
  window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${window.location.href}`, "_blank");
}

function copyScore() {
  navigator.clipboard.writeText(text());
  alert("Score copied!");
}

function copyLink() {
  navigator.clipboard.writeText(window.location.href);
  alert("Link copied!");
}

/* RESULT */
function showResult() {
  clearInterval(timer);
  reset();

  questionEl.innerText = "Quiz Completed 🎉";

  let msg = "";

  if (score === 15) {
    msg = "🔥 Perfect Score! Genius!";
    confetti();
  } else if (score >= 10) {
    msg = "🎉 Great Job!";
  } else {
    msg = "🙂 Keep Practicing!";
  }

  let cert = "";

if (score === 15) {
  cert = `
  <div class="certificate">
    <h2>🏅 Certificate of Excellence</h2>
    <p>This certifies that</p>
    <h3>Quiz Participant</h3>
    <p>has successfully scored <b>${score}/15</b></p>
  </div>
  `;
}

  scoreBox.classList.remove("hide");

  scoreBox.innerHTML = `
    <p>Your Score: ${score}/15</p>
    <p class="sweet">${msg}</p>

    <p>You can share your score:</p>

    ${cert}


    <div class="share-box">
  <button onclick="shareWhatsApp()">
    <i class="fa-brands fa-whatsapp"></i> WhatsApp
  </button>

  <button onclick="shareTwitter()">
    <i class="fa-brands fa-x-twitter"></i> Twitter
  </button>

  <button onclick="shareLinkedIn()">
    <i class="fa-brands fa-linkedin"></i> LinkedIn
  </button>

  <button onclick="copyScore()">
    <i class="fa-solid fa-copy"></i> Copy Score
  </button>

  <button onclick="copyLink()">
    <i class="fa-solid fa-link"></i> Copy Link
  </button>
</div>
  `;

  nextBtn.innerText = "Restart";
  nextBtn.style.display = "block";
  nextBtn.onclick = () => location.reload();
}



