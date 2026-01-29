const correctPassword = "Malak";

// تحقق من الباسورد
function checkPassword() {
  const pass = document.getElementById("password").value;
  if (pass === correctPassword) {
    document.getElementById("login").style.display = "none";
    document.getElementById("content").classList.remove("hidden");
    typeText();
    startTimer();
    playMusic(); // 🔊 شغل الموسيقى
  } else {
    alert("Wrong password 💔");
  }
}

// تشغيل الموسيقى
function playMusic() {
  const music = document.getElementById("bgMusic");
  if (music) {
    music.muted = false;
    music.volume = 0.7;
    music.play().catch(() => {});
  }
}

// كتابة النص
const message = `
عيونك نور يملأ قلبي،
فيها الأمان وفيها حبي،
عيونك بحر ولم أبلغ سواحله،
بل تهت فيه وضيعت اتجاهاتي
`;

let i = 0;
function typeText() {
  if (i < message.length) {
    document.getElementById("text").innerHTML += message.charAt(i);
    i++;
    setTimeout(typeText, 75);
  }
}

// العداد من 2/1/2025
function startTimer() {
  const startDate = new Date("2025-01-02T00:00:00");

  setInterval(() => {
    const now = new Date();
    let diff = now - startDate;
    if (diff < 0) diff = 0;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById("days").innerText = `${days} days`;
    document.getElementById("time").innerText =
      `${hours}h ${minutes}m ${seconds}s`;
  }, 1000);
}

// القلوب
setInterval(() => {
  const heart = document.createElement("span");
  heart.innerHTML = "💜";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 18 + 14 + "px";
  document.querySelector(".hearts").appendChild(heart);
  setTimeout(() => heart.remove(), 8000);
}, 400);