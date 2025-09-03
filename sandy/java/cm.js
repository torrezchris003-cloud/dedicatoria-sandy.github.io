// script.js
const container = document.getElementById("container");

const texts = [
  "Sandy 💖",
  "Hay personas que llegan como brisa..",
  "pero tu llegaste con una calma.",
  "sin hacer ruido..pero desde que estas",
  "todo suena más bonito.",
  "este detalle...",
  "cada palabra.... ❤",
  "cada suspiro digital...",
  "es solo una forma de decirte... 🌤",
  "porque entre cada palabra que cae",
  "hay un linda razón más ",
  "por la que me...."
];

function createWord() {
  const word = document.createElement("div");
  word.className = "word";
  word.innerText = texts[Math.floor(Math.random() * texts.length)];
  word.style.left = Math.random() * window.innerWidth + "px";
  word.style.animationDuration = (Math.random() * 3 + 2) + "s";
  container.appendChild(word);

  setTimeout(() => {
    container.removeChild(word);
  }, 5000);
}

// setTimeout(() => {
//   const msg = document.getElementById("dedicatoria");
//   if (msg) msg.remove();
// }, 6000);

setInterval(createWord, 200);