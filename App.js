const sentences = [
  "The quick brown fox jumps over the lazy dog.",
  "JavaScript is a versatile programming language.",
  "Practice typing to improve your speed and accuracy.",
  "Web development is both fun and challenging.",
  "OpenAI powers innovative AI applications.",
  "Typing fast is a useful skill in the digital age.",
  "Learning new things keeps your mind sharp.",
  "Consistent practice leads to great improvement.",
  "Apps made with HTML, CSS, and JS are everywhere.",
  "Great work comes from attention to detail."
];

let currentSentence = "";
let timer = 0;
let interval = null;
let started = false;

const sentenceDiv = document.getElementById('sentence');
const input = document.getElementById('input');
const timerSpan = document.getElementById('timer');
const wpmSpan = document.getElementById('wpm');
const accuracySpan = document.getElementById('accuracy');
const restartBtn = document.getElementById('restart-btn');

function pickSentence() {
  const i = Math.floor(Math.random() * sentences.length);
  return sentences[i];
}

function resetTest() {
  currentSentence = pickSentence();
  sentenceDiv.textContent = currentSentence;
  input.value = '';
  timer = 0;
  started = false;
  clearInterval(interval);
  timerSpan.textContent = "Time: 0s";
  wpmSpan.textContent = "WPM: 0";
  accuracySpan.textContent = "Accuracy: 100%";
  input.disabled = false;
  input.focus();
}

input.addEventListener('input', () => {
  if (!started) {
    started = true;
    interval = setInterval(() => {
      timer++;
      timerSpan.textContent = `Time: ${timer}s`;
      updateStats();
    }, 1000);
  }
  updateStats();
  // If finished
  if (input.value === currentSentence) {
    clearInterval(interval);
    input.disabled = true;
  }
});

function updateStats() {
  // WPM calculation: (typed words / minutes)
  const wordsTyped = input.value.trim().split(/\s+/).filter(Boolean).length;
  const minutes = timer / 60;
  const wpm = minutes > 0 ? Math.round(wordsTyped / minutes) : 0;
  wpmSpan.textContent = `WPM: ${wpm}`;

  // Accuracy calculation
  let correct = 0;
  for (let i = 0; i < input.value.length; i++) {
    if (input.value[i] === currentSentence[i]) correct++;
  }
  const accuracy = input.value.length === 0
    ? 100
    : Math.round((correct / input.value.length) * 100);
  accuracySpan.textContent = `Accuracy: ${accuracy}%`;
}

restartBtn.addEventListener('click', resetTest);

// Start with a fresh test
resetTest();