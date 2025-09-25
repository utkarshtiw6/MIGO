js:// Love Timer
function updateTimer() {
  const start = new Date('2022-02-08T00:00:00'),
    now = new Date(),
    days = Math.floor((now - start) / (1000 * 60 * 60 * 24));
  document.getElementById('daysTimer').innerText =
    `We’ve been together for ${days} days... and counting 💞`;
}
setInterval(updateTimer, 1000);
updateTimer();

// Emoji Rain
function emojiRain() {
  const d = document.createElement('div');
  d.className = 'falling-emoji';
  d.innerText = '🌸';
  d.style.left = (Math.random() * 100) + 'vw';
  d.style.fontSize = (20 + Math.random() * 20) + 'px';
  document.body.appendChild(d);
  setTimeout(() => d.remove(), 5000);
}
setInterval(emojiRain, 400);

// Floating Hearts
function floatingHeart() {
  const d = document.createElement('div');
  d.className = 'floating-heart';
  d.innerText = '💗';
  d.style.left = (Math.random() * 100) + 'vw';
  document.getElementById('hearts-container').appendChild(d);
  setTimeout(() => d.remove(), 4000);
}
setInterval(floatingHeart, 1500);

// Quiz Game
const quizData = [
  { question: "What day did we meet?", options: ["14 Feb 2022", "8 Feb 2022", "1 Jan 2022"], answer: "8 Feb 2022" },
  { question: "Who messaged first?", options: ["Utkarsh", "Maanya", "Both"], answer: "Utkarsh" },
  { question: "Where did we meet?", options: ["Instagram", "Discord", "WhatsApp"], answer: "Discord" }
];
let qIndex = 0;
function loadQuiz() {
  const q = quizData[qIndex],
    qEl = document.getElementById('question'),
    opts = document.getElementById('options'),
    res = document.getElementById('quizResult');
  if (!qEl || !opts || !res) return;
  qEl.innerText = q.question;
  opts.innerHTML = '';
  res.innerText = '';
  q.options.forEach(o => {
    const b = document.createElement('button');
    b.className = 'quiz-option';
    b.innerText = o;
    b.onclick = () => guessAnswer(o);
    opts.appendChild(b);
  });
}
function guessAnswer(choice) {
  const res = document.getElementById('quizResult'),
    correct = quizData[qIndex].answer;
  if (!res) return;
  if (choice === correct) {
    res.innerText = 'Correct! You’re brilliant 🥰';
    qIndex++;
    if (qIndex < quizData.length) setTimeout(loadQuiz, 1500);
    else res.innerText = "Amazing! You finished the quiz! 💖";
  } else res.innerText = 'Oops! Try again 😅';
}
loadQuiz();

// Surprise & Confession
function revealSurprise() {
  document.getElementById('surpriseBox')?.classList.remove('hidden');
}
function showLoveNote() {
  document.getElementById('loveNote')?.classList.remove('hidden');
}
document.getElementById('heartBtn').addEventListener('click', showLoveNote);

// Stay-with-me sequence with 6 No-limit
let stayCount = 0;
let yesStreak = 0;

const yesBtn = document.getElementById('yesBtn'),
  noBtn = document.getElementById('noBtn'),
  stayMsg = document.getElementById('stayMessage');

yesBtn.addEventListener('click', () => handleStay(true));
noBtn.addEventListener('click', () => handleStay(false));

function handleStay(isYes) {
  stayCount++;

  if (isYes) {
    yesStreak++;
    const yesScale = 1 + stayCount * 0.1;
    yesBtn.style.transform = `scale(${yesScale})`;

    if (yesStreak >= 2) {
      yesBtn.remove();
      noBtn?.remove();
      stayMsg.innerText = "Yay! Forever starts now! 🎉";
      triggerFireworks();
      return;
    }
  } else {
    yesStreak = 0; // Reset yes streak if interrupted
    if (stayCount >= 6) {
      noBtn.remove();
      stayMsg.innerText = "No button gone… now just click YES ❤️";
      yesBtn.style.transform = `scale(1.6)`;
      return;
    }
    const noScale = Math.max(0.4, 1 - stayCount * 0.15);
    noBtn.style.transform = `scale(${noScale})`;
    noBtn.style.opacity = `${Math.max(0, 1 - stayCount * 0.2)}`;
    shakeButton(noBtn);
  }

  const yesMessages = [
    "Sure? Click YES again 💞",
    "Promise forever? 💫",
    "One more YES… 😊",
    "I need your YES!",
    "Final YES now?"
  ];
  const noMessages = [
    "Say that again? 🥺",
    "Really won’t stay? 😢",
    "Your heart changed? 💔",
    "Please say YES…",
    "Last chance!"
  ];

  stayMsg.innerText = isYes
    ? (yesMessages[stayCount - 1] || "Almost there! One more YES ❤️")
    : (noMessages[stayCount - 1] || "");
}


function shakeButton(el) {
  el.animate([{ transform: 'translateX(-10px)' }, { transform: 'translateX(10px)' }, { transform: 'translateX(0)' }], { duration: 400, iterations: 2 });
}

function finalizeStay() {
  yesBtn.remove();
  stayMsg.innerText = "Yay! Forever starts now! 🎉";
  triggerFireworks();
}

// Fireworks (4 seconds)
function triggerFireworks() {
  const c = document.getElementById('fireworksCanvas');
  if (!c) return;
  const ctx = c.getContext('2d');
  c.width = window.innerWidth;
  c.height = window.innerHeight;

  let parts = [], frames = 0;

  function emit() {
    const x = Math.random() * c.width;
    const y = Math.random() * c.height / 2;
    for (let i = 0; i < 30; i++) {
      parts.push({
        x, y,
        vx: (Math.random() - 0.5) * 6,
        vy: (Math.random() - 0.5) * 6,
        alpha: 1,
        size: Math.random() * 3 + 2
      });
    }
  }

  function update() {
    ctx.clearRect(0, 0, c.width, c.height);
    parts = parts.filter(p => p.alpha > 0);
    parts.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.alpha -= 0.02;
      ctx.fillStyle = `rgba(255,200,${Math.floor(Math.random() * 55)},${p.alpha})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function animate() {
    frames++;
    if (frames % 10 === 0) emit();
    update();
    if (frames < 250) requestAnimationFrame(animate);
    else ctx.clearRect(0, 0, c.width, c.height);
  }
  animate();
}

// Circular Anniversary Countdown (auto-reset + fireworks)
function updateVisualCountdown() {
  const now = new Date();
  let targetYear = now.getFullYear();

  const target = new Date(`${targetYear}-02-08T00:00:00`);
  if (now > target) target.setFullYear(targetYear + 1); // Reset every year

  const diff = target - now;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  const display = diff > 0
    ? `🎉 Days Left: <strong>${days}</strong><br>⏳ Time: <strong>${hours}h ${mins}m ${secs}s</strong>`
    : `💖 Happy Anniversary Maanya! 🎆`;

  const el = document.getElementById("countdownCircle");
  if (el) el.innerHTML = display;

  if (diff <= 0 && !window._annivFireworksShown) {
    window._annivFireworksShown = true;
    triggerFireworks(); // Fireworks already in your code!
  }
}
setInterval(updateVisualCountdown, 1000);
updateVisualCountdown();

function birthdayCountdown(targetMonth, targetDay, elementId) {
  const now = new Date();
  let targetYear = now.getFullYear();
  let target = new Date(targetYear, targetMonth - 1, targetDay);

  if (now > target) {
    target.setFullYear(targetYear + 1); // Reset yearly
  }

  const diff = target - now;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  const el = document.getElementById(elementId);
  if (el) {
    el.innerHTML = diff > 0
      ? `🎂 In <strong>${days}</strong> days<br>⏳ <strong>${hours}h ${mins}m ${secs}s</strong>`
      : `🎉 Happy Birthday! 🎊`;
  }
}

setInterval(() => {
  birthdayCountdown(9, 26, 'maanyaCountdown');   // Maanya: Sept 26
  birthdayCountdown(7, 14, 'utkarshCountdown'); // You: July 14
}, 1000);

document.getElementById("toggleGalleryBtn").addEventListener("click", function () {
  const gallery = document.getElementById("memoryGallery");
  gallery.classList.toggle("hidden");
});

