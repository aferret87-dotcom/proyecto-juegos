//Para actualizar el marcador
import { updateScore } from '../scoreboard.js';
//Para importar la información de data.js
import { questions } from "./trivia-data.js";

export function init(container) {
  container.id = "game-container";
  container.className = "trivia";
  initTrivia(container, questions);
  
}

export function initTrivia(container, questions) {
  container.id = 'trivia-container'; // CSS aplicado
  const username = localStorage.getItem("playerName") || "Jugador";

  // Variables de juego
  let current = 0;
  let score = 0;
  let timer = 60;
  let interval;

  // Actualizamos header con nombre del jugador
  const playerNameDisplay = document.getElementById('player-name');
if (playerNameDisplay) playerNameDisplay.textContent = `👤 ${username}`;

  // HTML inicial
  container.innerHTML = `
    <div class="d-flex justify-content-between mb-3">
      <div id="trivia-timer">Tiempo: ${timer}s</div>
      <button id="back-button" class="btn btn-outline-primary btn-sm">Menú principal</button>
    </div>
    <div id="trivia-question" class="mb-3"></div>
    <div id="trivia-options" class="d-grid gap-2"></div>
    <div id="trivia-feedback" class="mt-3"></div>
  `;

  const questionEl = container.querySelector('#trivia-question');
  const optionsEl = container.querySelector('#trivia-options');
  const feedbackEl = container.querySelector('#trivia-feedback');
  const timerEl = container.querySelector('#trivia-timer');
  const backButton = container.querySelector('#back-button');

  // Botón de regreso al menú principal
  backButton.onclick = () => endGame(false, true);

  // Mostrar pregunta
  function showQuestion(index) {
    const q = questions[index];
    questionEl.textContent = `Pregunta ${index + 1}: ${q.question}`;
    optionsEl.innerHTML = '';

    // Mezclar opciones
    const optionsWithIndex = q.options.map((opt, i) => ({ text: opt, index: i }));
    for (let i = optionsWithIndex.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [optionsWithIndex[i], optionsWithIndex[j]] = [optionsWithIndex[j], optionsWithIndex[i]];
    }

    optionsWithIndex.forEach((optObj) => {
      const btn = document.createElement('button');
      btn.className = 'btn btn-outline-primary';
      btn.textContent = optObj.text;
      btn.onclick = () => handleAnswer(optObj.index, q.answer[0], q.explanation);
      optionsEl.appendChild(btn);
    });

    // Reiniciar temporizador
    timer = 15;
    timerEl.textContent = `Tiempo: ${timer}s`;
    clearInterval(interval);
    interval = setInterval(() => {
      timer--;
      timerEl.textContent = `Tiempo: ${timer}s`;
      if (timer <= 0) handleAnswer(null, q.answer[0], "Se acabó el tiempo");
    }, 1000);
  }

  // Función de respuesta seleccionada
  function handleAnswer(selected, correct, explanation) {
    clearInterval(interval);
    const isCorrect = selected === correct;

    if (isCorrect) {
      score++;
    }

    feedbackEl.innerHTML = `
      <div class="alert ${isCorrect ? 'alert-success' : 'alert-danger'}">
        ${isCorrect ? '¡Correcto!' : 'Incorrecto'}<br>${explanation}
      </div>
    `;

    setTimeout(() => {
      feedbackEl.innerHTML = '';
      current++;
      if (current < questions.length) {
        showQuestion(current);
      } else {
        endGame(true);
      }
    }, 1500);
  }

  //Funcion para finalizar el juego
  function endGame(finished = false, backToMenu = false) {
    clearInterval(interval);

    const total = questions.length;
    const porcentaje = Math.round((score / total) * 100);
    const gano = porcentaje >= 80;

    if (!backToMenu) {
      container.innerHTML = `
      <h3>Resultado final</h3>
      <p><strong>${username}</strong>, acertaste <strong>${score}</strong> de <strong>${total}</strong> preguntas.</p>
      <h2 class="${gano ? "text-success" : "text-danger"}">
        ${gano ? "🎉 ¡GANASTE!" : "❌ PERDISTE"}
      </h2>

      <div id="resultado-animacion" class="text-center mt-3">
  <span style="font-size: 120px;">
    ${gano ? "🏆" : "❌"}
  </span>
</div>
    `;
    }

    // Registra en el marcador
    updateScore('trivia', gano ? 'win' : 'loss');

    // Dispara confetti
    if (gano) {
      lanzarConfetti();
    }

    // Botón menú
    const backBtn = document.createElement('button');
    backBtn.className = 'btn btn-outline-primary mt-4';
    backBtn.textContent = 'Menú principal';
    backBtn.onclick = () => {
      container.innerHTML = '';
      container.classList.remove('fullscreen-game');
      document.getElementById('game-menu').classList.remove('d-none');
      document.querySelector('header')?.classList.remove('d-none');
      document.querySelector('footer')?.classList.remove('d-none');
    };
    container.appendChild(backBtn);
  }
  showQuestion(current);
}
function lanzarConfetti() {
  const canvas = document.getElementById('confetti-canvas');

  if (!canvas) return;

  const myConfetti = confetti.create(canvas, { resize: true });

  const duration = 2500;
  const end = Date.now() + duration;

  (function frame() {
    myConfetti({
      particleCount: 7,
      startVelocity: 35,
      spread: 60,
      ticks: 60,
      origin: { y: 0.6 }
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}