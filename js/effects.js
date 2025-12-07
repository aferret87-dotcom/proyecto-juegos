import * as confetti from 'https://cdn.jsdelivr.net/npm/canvas-confetti@1.5.1/dist/confetti.browser.min.js';

const canvas = document.getElementById("confetti-canvas");
const myConfetti = confetti.create(canvas, { resize: true, useWorker: true });

// 🎉 Confeti de victoria
export function lanzarConfeti() {
  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      myConfetti({
        particleCount: 150,
        spread: 90,
        origin: { y: 0.6 },
        colors: ['#bb0000', '#ffffff', '#00bb00']
      });
    }, i * 300);
  }
}

// 💣 Explosión estilo bombas
export function lanzarBombas() {
  myConfetti({
    particleCount: 80,
    angle: 60,
    spread: 55,
    origin: { x: 0 },
    colors: ['#000000', '#555555', '#ff0000']
  });
  myConfetti({
    particleCount: 80,
    angle: 120,
    spread: 55,
    origin: { x: 1 },
    colors: ['#000000', '#555555', '#ff0000']
  });
}

// 🌧️ Lluvia de partículas (derrota)
export function lanzarLluvia() {
  const duration = 2 * 1000;
  const end = Date.now() + duration;

  (function frame() {
    myConfetti({
      particleCount: 5,
      startVelocity: 30,
      spread: 360,
      ticks: 60,
      origin: { x: Math.random(), y: 0 },
      colors: ['#666666', '#999999', '#cccccc']
    });
    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}