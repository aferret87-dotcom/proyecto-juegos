// scoreboard.js

// Referencias a elementos del DOM
const scoreboardBtn = document.getElementById('view-scoreboard');
const scoreboardModalEl = document.getElementById('scoreboard-modal');
const scoreboardModal = new bootstrap.Modal(scoreboardModalEl, {
  backdrop: false,
  keyboard: true
});

const scoreboardData = document.getElementById('scoreboard-data');
const playerNameDisplay = document.getElementById('player-name');
const scoreDisplay = document.getElementById('score');

// Marcador inicial
const defaultScore = {
  memory: { wins: 0, losses: 0, attempts: 0 },
  trivia: { wins: 0, losses: 0, attempts: 0 },
  operations: { wins: 0, losses: 0, attempts: 0 }
};

// Obtener marcador desde localStorage
function getScoreboard() {
  return JSON.parse(localStorage.getItem('scoreboard')) || defaultScore;
}

// Guardar marcador en localStorage
function saveScoreboard(score) {
  localStorage.setItem('scoreboard', JSON.stringify(score));
}

// Actualizar marcador de un juego
function updateScore(game, result) {
  const score = getScoreboard();

  score[game].attempts += 1;
  if (result === 'win') score[game].wins += 1;
  if (result === 'loss') score[game].losses += 1;

  saveScoreboard(score);

  // Actualizar header en tiempo real
  refreshHeaderScore();
}

// Refrescar marcador y nombre del jugador en el header
function refreshHeaderScore() {
  const score = getScoreboard();
  const totalWins = Object.values(score).reduce((acc, g) => acc + g.wins, 0);
  const totalLosses = Object.values(score).reduce((acc, g) => acc + g.losses, 0);
  const totalAttempts = Object.values(score).reduce((acc, g) => acc + g.attempts, 0);

  if (scoreDisplay) {
    scoreDisplay.textContent = `Intentos: ${totalAttempts} | Victorias: ${totalWins} | Derrotas: ${totalLosses}`;
  }

  const savedName = sessionStorage.getItem('playerName') || 'Jugador';
  if (playerNameDisplay) {
    playerNameDisplay.textContent = `👤 ${savedName}`;
  }
}

// Inicializar marcador al cargar la página
export function setupScoreboard() {
  const savedName = sessionStorage.getItem('playerName') || 'Jugador';
  if (playerNameDisplay) playerNameDisplay.textContent = `👤 ${savedName}`;
  refreshHeaderScore();
}

// Renderizar contenido del modal de marcador
function renderScoreboardModal() {
  const score = getScoreboard();
  scoreboardData.innerHTML = Object.entries(score)
    .map(([game, stats]) => `
      <tr>
        <td class="text-capitalize">${game}</td>
        <td>${stats.attempts}</td>
        <td>${stats.wins}</td>
        <td>${stats.losses}</td>
      </tr>
    `).join('');
}

// Renderizar marcador en cualquier contenedor
export function renderScoreboard(container) {
  if (!container) return;
  const score = getScoreboard();
  container.innerHTML = `
    <table class="table table-bordered text-center">
      <thead>
        <tr>
          <th>Juego</th>
          <th>Intentos</th>
          <th>Victorias</th>
          <th>Derrotas</th>
        </tr>
      </thead>
      <tbody>
        ${Object.entries(score).map(([game, stats]) => `
          <tr>
            <td class="text-capitalize">${game}</td>
            <td>${stats.attempts}</td>
            <td>${stats.wins}</td>
            <td>${stats.losses}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

// Evento del botón para abrir el modal
if (scoreboardBtn) {
  scoreboardBtn.addEventListener('click', () => {
    renderScoreboardModal();
    scoreboardModal.show();
  });
}

// Cargar componentes HTML del marcador si existe
async function loadScoreboardComponent() {
  const response = await fetch('components/scoreboard.html');
  const html = await response.text();
  document.body.insertAdjacentHTML('beforeend', html);
}

loadScoreboardComponent();

export { updateScore, getScoreboard };
