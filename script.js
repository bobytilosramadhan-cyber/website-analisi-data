/* =========================
   EFEK KLIK TOMBOL
========================= */
document.querySelectorAll("button").forEach(button => {
  button.addEventListener("click", () => {
    button.classList.add("clicked");
    setTimeout(() => {
      button.classList.remove("clicked");
    }, 200);
  });
});

/* =========================
   PAGE TRANSITION (HANYA LINK)
========================= */
document.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const target = this.href;

    document.body.classList.add("fade-out");

    setTimeout(() => {
      window.location.href = target;
    }, 400);
  });
});

/* =========================
   KUIS INTERAKTIF
========================= */
const questionText = document.getElementById("question");
const options = document.querySelectorAll(".option");
const scoreText = document.getElementById("score");
const feedback = document.getElementById("feedback");

const questions = [
  {
    q: "Data yang berbentuk angka disebut …",
    o: ["Kualitatif", "Kuantitatif", "Visual", "Kategori"],
    a: 1
  },
  {
    q: "Contoh data kualitatif adalah …",
    o: ["Jumlah siswa", "Nilai ulangan", "Warna tas", "Tinggi badan"],
    a: 2
  },
  {
    q: "Alat yang sering digunakan untuk membuat grafik adalah …",
    o: ["Buku tulis", "Kalkulator", "Spreadsheet", "Papan tulis"],
    a: 2
  }
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
  questionText.innerText = questions[currentQuestion].q;
  feedback.innerText = "";

  options.forEach((btn, i) => {
    btn.innerText = questions[currentQuestion].o[i];
    btn.disabled = false;
  });
}

function checkAnswer(index) {
  const correct = questions[currentQuestion].a;

  if (index === correct) {
    feedback.innerText = "✅ Jawaban Benar!";
    score += 10;
    scoreText.innerText = score;
  } else {
    feedback.innerText = "❌ Jawaban Salah!";
  }

  options.forEach(btn => btn.disabled = true);
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    questionText.innerText = "🎉 Kuis selesai! Skor akhir kamu: " + score;
    document.querySelector(".options").style.display = "none";
  }
}

function resetQuiz() {
  currentQuestion = 0;
  score = 0;
  scoreText.innerText = score;
  document.querySelector(".options").style.display = "grid";
  loadQuestion();
}

loadQuestion();
