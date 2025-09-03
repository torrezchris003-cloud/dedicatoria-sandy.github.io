const canvas = document.getElementById('espacio');
const ctx = canvas.getContext('2d');

let estrellas = [];
const cantidad = 300;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

for (let i = 0; i < cantidad; i++) {
  estrellas.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    z: Math.random() * canvas.width,
  });
}

function dibujar() {
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let estrella of estrellas) {
    estrella.z -= 2;
    if (estrella.z <= 0) {
      estrella.z = canvas.width;
      estrella.x = Math.random() * canvas.width;
      estrella.y = Math.random() * canvas.height;
    }

    let k = 128.0 / estrella.z;
    let px = (estrella.x - canvas.width / 2) * k + canvas.width / 2;
    let py = (estrella.y - canvas.height / 2) * k + canvas.height / 2;

    let tamaño = (1 - estrella.z / canvas.width) * 2;
    ctx.beginPath();
    ctx.arc(px, py, tamaño, 0, Math.PI * 2);
    ctx.fillStyle = 'white';
    ctx.shadowBlur = 8;
    ctx.shadowColor = 'white';
    ctx.fill();
  }

  requestAnimationFrame(dibujar);
}
dibujar();
