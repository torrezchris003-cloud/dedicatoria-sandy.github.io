function crearCorazones() {
  const heartsContainer = document.querySelector('.corazones');
  setInterval(() => {
    const heart = document.createElement('div');
    heart.classList.add('corazón');
    heart.textContent = '❤';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
    heart.style.animationDuration = (Math.random() * 5 + 5) + 's';
    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 8000);
  }, 500);
}

crearCorazones();

const correctPassword = '0110';
let input = '';

function enterDigit(digit) {
  if (input.length < 4) {
    input += digit;
    updateDisplay();
  }
}

function deleteLast() {
  input = input.slice(0, -1);
  updateDisplay();
}

function updateDisplay() {
  document.getElementById('inputDisplay').textContent = input.padEnd(4, '•');
}

function checkPassword() {
  if (input.length === 4) {
    if (input === correctPassword) {
      document.getElementById('passwordScreen').classList.remove('activo');
      document.getElementById('notepadScreen').classList.add('activo');
    } else {
      alert('Contraseña incorrecta, intenta de nuevo');
      input = '';
      updateDisplay();
    }
  } else {
    alert('Debes ingresar los 4 dígitos.');
  }
}

function goBack() {
  document.getElementById('notepadScreen').classList.remove('activo');
  document.getElementById('passwordScreen').classList.add('activo');
  input = '';
  updateDisplay();
}
