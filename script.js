const questions = [
  {
    question: "人体で最も大きい臓器はどれですか？",
    choices: ["肝臓", "肺", "心臓", "皮膚"],
    answer: 3,
    explanation: "正解は「皮膚」です。皮膚は体表面全体を覆う最大の臓器で、成人では約1.6〜2㎡にもなります。"
  },
  {
    question: "光が1秒間に進む距離として最も近いのはどれですか？",
    choices: ["約3万km", "約30万km", "約300万km", "約3,000km"],
    answer: 1,
    explanation: "正解は「約30万km」です。光速は真空中でおよそ秒速299,792kmで、地球を約7.5周する速さです。"
  },
  {
    question: "日本で2022年4月から引き下げられた成人年齢は何歳ですか？",
    choices: ["16歳", "17歳", "18歳", "19歳"],
    answer: 2,
    explanation: "正解は「18歳」です。民法改正により、2022年4月1日から成人年齢が20歳から18歳に引き下げられました。"
  },
  {
    question: "世界で最も流通量の多い紙幣の通貨はどれですか？",
    choices: ["ユーロ", "日本円", "米ドル", "人民元"],
    answer: 2,
    explanation: "正解は「米ドル」です。米ドルは世界の外貨準備の約60%を占め、国際決済で最も広く使われています。"
  },
  {
    question: "地球から月までの平均距離として最も近いのはどれですか？",
    choices: ["約38万km", "約15万km", "約77万km", "約5万km"],
    answer: 0,
    explanation: "正解は「約38万km」です。地球から月までの平均距離は約384,400kmで、光でも約1.3秒かかります。"
  }
];

let currentIndex = 0;
let score = 0;
let answered = false;

const startScreen  = document.getElementById("start-screen");
const quizScreen   = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const progressBar    = document.getElementById("progress-bar");
const questionNumber = document.getElementById("question-number");
const questionText   = document.getElementById("question-text");
const choicesEl      = document.getElementById("choices");
const feedbackEl     = document.getElementById("feedback");
const nextBtn        = document.getElementById("next-btn");

document.getElementById("start-btn").addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
document.getElementById("retry-btn").addEventListener("click", retryQuiz);

function startQuiz() {
  currentIndex = 0;
  score = 0;
  show(quizScreen);
  hide(startScreen);
  hide(resultScreen);
  showQuestion();
}

function showQuestion() {
  answered = false;
  const q = questions[currentIndex];

  progressBar.style.width = (currentIndex / questions.length * 100) + "%";
  questionNumber.textContent = `問題 ${currentIndex + 1} / ${questions.length}`;
  questionText.textContent = q.question;

  choicesEl.innerHTML = "";
  q.choices.forEach((text, i) => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.textContent = text;
    btn.addEventListener("click", () => selectAnswer(i));
    choicesEl.appendChild(btn);
  });

  feedbackEl.className = "feedback hidden";
  feedbackEl.textContent = "";
  hide(nextBtn);
}

function selectAnswer(selectedIndex) {
  if (answered) return;
  answered = true;

  const q = questions[currentIndex];
  const buttons = choicesEl.querySelectorAll(".choice-btn");

  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.answer) btn.classList.add("correct");
  });

  if (selectedIndex === q.answer) {
    score++;
    buttons[selectedIndex].classList.add("correct");
    feedbackEl.className = "feedback correct";
    feedbackEl.textContent = "✓ 正解！　" + q.explanation;
  } else {
    buttons[selectedIndex].classList.add("incorrect");
    feedbackEl.className = "feedback incorrect";
    feedbackEl.textContent = "✗ 不正解。　" + q.explanation;
  }

  show(nextBtn);
  nextBtn.textContent = currentIndex === questions.length - 1 ? "結果を見る" : "次の問題へ";
}

function nextQuestion() {
  currentIndex++;
  if (currentIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  progressBar.style.width = "100%";
  hide(quizScreen);
  show(resultScreen);

  document.getElementById("score-text").textContent =
    `${questions.length}問中 ${score}問正解`;

  const ratio = score / questions.length;
  let comment;
  if (ratio === 1)       comment = "パーフェクト！素晴らしい結果です！";
  else if (ratio >= 0.8) comment = "よくできました！あと少しで満点です。";
  else if (ratio >= 0.6) comment = "まずまずです。復習してみましょう。";
  else                   comment = "もう一度チャレンジしてみましょう！";

  document.getElementById("score-comment").textContent = comment;
}

function retryQuiz() {
  hide(resultScreen);
  startQuiz();
}

function show(el) { el.classList.remove("hidden"); }
function hide(el) { el.classList.add("hidden"); }
