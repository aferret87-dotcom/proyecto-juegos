export function loadGame(gameType) {
  // Ocultar menú principal
  document.getElementById('game-menu').classList.add('d-none');


  // Obtener o crear el contenedor del juego
  let gameContainer = document.getElementById('game-container');
  if (!gameContainer) {
    gameContainer = document.createElement('section');
    gameContainer.id = 'game-container';
    gameContainer.className = 'container mt-5 fullscreen-game';
    document.body.appendChild(gameContainer);
  }

  // Limpiar contenido anterior
  gameContainer.innerHTML = '<p class="text-center">Cargando juego...</p>';
  gameContainer.classList.add('fullscreen-game');

  // Cargar el juego dinámicamente
  import(`./games/${gameType}.js`)
    .then(module => module.init(gameContainer))
    .catch(() => {
      gameContainer.innerHTML = '<p>Juego no disponible.</p>';
    });
}
//Para que los botones funcionen
window.loadGame = loadGame;

// Ocultar header y footer cuando entras a un juego
document.querySelector('header')?.classList.add('d-none');
document.querySelector('footer')?.classList.add('d-none');
