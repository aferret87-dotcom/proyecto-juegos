

// Importaciones
import { initUser } from './user.js';
import { setupScoreboard } from './scoreboard.js';
import { loadGame } from './router.js';
import { initTrivia } from './games/trivia.js';
import { questions } from './games/trivia-data.js';
import { init as initMemory } from './games/memory.js';
import { init as initOperations } from './games/operations.js';

// Hacer loadGame accesible globalmente 
window.loadGame = loadGame;

// Función genérica para iniciar juegos
function startGame(container, gameInitFunc, ...args) {
  document.getElementById('game-menu').classList.add('d-none');
  document.querySelector('footer').classList.add('d-none');
  document.querySelector('header').classList.remove('d-none');

  container.classList.add('fullscreen-game');
  container.innerHTML = '';

  gameInitFunc(container, ...args);
}

// Mostrar opciones del juego de memoria
window.showMemoryOptions = function () {
  document.getElementById('memory-options').classList.remove('d-none');
};

// Inicia juego de Memoria
document.getElementById('start-memory').addEventListener('click', () => {
  const mode = document.getElementById('mode').value;
  const difficulty = document.getElementById('difficulty').value;
  const container = document.getElementById('game-container');
  startGame(container, initMemory, mode, difficulty);
});

// Inicia Trivia
window.startTrivia = function () {
  const container = document.getElementById('game-container');
  startGame(container, initTrivia, questions);
};

// Inicia Operaciones
window.startOperations = function () {
  const container = document.getElementById('game-container');
  startGame(container, initOperations);
};

// Botón de ver marcador
document.getElementById('view-scoreboard').addEventListener('click', () => {
  const modalElement = document.getElementById('scoreboard-modal');
  const modal = new bootstrap.Modal(modalElement);
  modal.show();
});

// Inicialización al cargar la página
document.addEventListener('DOMContentLoaded', () => {
  initUser(); // aquí se maneja todo el flujo de bienvenida y nombre
  setupScoreboard(); // inicializa marcador
  console.log("Sistema listo.");
});