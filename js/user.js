// user.js

// Mostrar pantalla de bienvenida
function showWelcomeScreen() {
  document.getElementById('welcome-screen')?.classList.remove('d-none');
  document.getElementById('game-menu')?.classList.add('d-none');
  document.querySelector('header')?.classList.add('d-none'); // ocultar header hasta que escriba nombre
}

// Mostrar menú principal
function showMainMenu() {
  document.getElementById('welcome-screen')?.classList.add('d-none');
  document.getElementById('game-menu')?.classList.remove('d-none');
  document.querySelector('header')?.classList.remove('d-none');
}

// Mostrar nombre en pantalla
function displayPlayerName(name) {
  const display = document.getElementById('player-name');
  display.textContent = name ? `👤 ${name}` : "";
}

// Guardar nombre solo durante la sesión
function savePlayerName(name) {
  sessionStorage.setItem('playerName', name);
}

// Borrar nombre si lo necesitamos
export function clearPlayerName() {
  sessionStorage.removeItem('playerName');
  displayPlayerName("");
  showWelcomeScreen();
}

// Inicialización del usuario
export function initUser() {
  const nameForm = document.getElementById("name-form");
  const usernameInput = document.getElementById("username");

  // Siempre pedimos el nombre desde cero
  sessionStorage.removeItem('playerName');

  showWelcomeScreen();

  // Al enviar el formulario
  nameForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = usernameInput.value.trim();
    if (name === "") return;

    savePlayerName(name);
    displayPlayerName(name);
    showMainMenu();
  });
}

