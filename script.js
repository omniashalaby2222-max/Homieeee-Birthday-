let current = 1;

/* intro */
window.onload = () => {
  setTimeout(() => {
    document.getElementById("intro").style.display = "none";
    show(1);
  }, 3500);

  createParticles();
};

function show(n) {
  document.querySelectorAll(".scene").forEach(s => s.classList.remove("active"));
  const next = document.getElementById("scene" + n);
  if (next) next.classList.add("active");
}

function nextScene() {
  current++;

  if (current === 6) typeText();

  show(current);
}

/* typing */
function typeText() {
  const text = "I hope this year brings you everything you've been quietly wishing for...";
  let i = 0;
  const el = document.getElementById("typing");
  el.textContent = "";

  let interval = setInterval(() => {
    el.textContent += text[i];
    i++;
    if (i >= text.length) clearInterval(interval);
  }, 45);
}

/* cake blow */
function blow() {
  document.getElementById("flame").style.opacity = "0";

  setTimeout(() => {
    current++;
    show(current);
  }, 900);
}

/* particles */
function createParticles() {
  const container = document.querySelector(".floaters");

  for (let i = 0; i < 30; i++) {
    let dot = document.createElement("div");
    dot.classList.add("dot");

    dot.style.left = Math.random() * 100 + "vw";
    dot.style.animationDuration = (5 + Math.random() * 5) + "s";

    container.appendChild(dot);
  }
}