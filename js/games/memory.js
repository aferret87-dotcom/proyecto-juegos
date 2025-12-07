// memory.js

import { updateScore} from '../scoreboard.js';



export function init(container, mode = 'numeric', difficulty = 'easy') {
    
    // Configuración por dificultad
    const settings = {
        easy: { size: 4, time: 60 },  // 4x4
        hard: { size: 6, time: 180 }  // 6x6
    };
    const { size, time } = settings[difficulty];
    const totalCards = size * size;

    // Generar pares y mezclarlos
    const pairs = generatePairs(mode, totalCards / 2);
    const shuffledCards = shuffle([...pairs, ...pairs]);

    // Variables del juego
    let moves = 0;
    let matched = 0;
    let timer = time;
    let interval;
    let lockBoard = false;
    let firstCard = null;

    // Render inicial
    container.innerHTML = `
  <h3 class="mb-3">Juego de Memoria</h3>
  <div class="d-flex justify-content-between mb-3">
    <div>Tiempo: <span id="time">${timer}</span>s</div>
    <div>Movimientos: <span id="moves">0</span></div>
  </div>
  <div class="d-grid gap-2" style="grid-template-columns: repeat(${size}, 1fr);" id="grid"></div>
`;
    const grid = container.querySelector('#grid');

    // Crear cartas
    shuffledCards.forEach((value, index) => {
        const card = document.createElement('button');
        card.className = 'card';
        card.dataset.value = value;
        card.dataset.index = index;

        card.innerHTML = `
            <div class="card-inner">
                <div class="card-front"></div>
                <div class="card-back">
                    ${mode === 'graphic' ? `<img src="${value}" class="img-fluid">` : value}
                </div>
            </div>
        `;

        card.addEventListener('click', () => handleCardClick(card));
        grid.appendChild(card);
    });

    // Temporizador
    interval = setInterval(() => {
        timer--;
        container.querySelector('#time').textContent = timer;
        if (timer === 0) endGame(false);
    }, 1000);

    // Manejo del clic en carta
    function handleCardClick(card) {
        if (lockBoard || card.classList.contains('revealed') || card.classList.contains('matched')) return;

        card.classList.add('revealed');

        if (!firstCard) {
            firstCard = card;
        } else {
            moves++;
            container.querySelector('#moves').textContent = moves;
            lockBoard = true;

            if (firstCard.dataset.value === card.dataset.value) {
                firstCard.classList.add('matched');
                card.classList.add('matched');
                matched += 2;
                resetTurn();
                if (matched === totalCards) endGame(true);
            } else {
                setTimeout(() => {
                    firstCard.classList.remove('revealed');
                    card.classList.remove('revealed');
                    resetTurn();
                }, 800);
            }
        }
    }

    function resetTurn() {
        firstCard = null;
        lockBoard = false;
    }
    function lanzarConfeti() {
        confetti({
            particleCount:500, // más partículas para llenar
            spread: 100,        // dispersión  amplia
            origin: { y: 0.6 }, // altura desde donde caen
            gravity: 0.8
        });
    }

    // Final del juego
    // Función para lanzar confeti a pantalla completa
    function lanzarConfeti() {
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                confetti({
                    particleCount: 200,
                    spread: 100,
                    origin: { y: 0.6 },
                    gravity: 0.8
                });
            }, i * 300);
        }
    }
    // Funcion que se ejecuta al finalizar el juego
    function endGame(win) {
        clearInterval(interval); // detiene el temporizador
        updateScore('memory', win ? 'win' : 'loss'); // actualiza marcador

        // Mensaje de victoria o derrota con animación
        container.innerHTML += `
        <div class="mt-4 text-center">
            <h3 class="animate__animated ${win ? 'animate__bounceIn text-success' : 'animate__shakeX text-danger'}">
                ${win ? '¡Ganaste!' : '¡Perdiste!'}
            </h3>
        </div>
    `;

        // dispara confeti solo si gana
        if (win) lanzarConfeti();

        // Botón para volver al menú principal
        const backButton = document.createElement('button');
        backButton.className = 'btn btn-outline-primary mt-4';
        backButton.textContent = 'Menú principal';
        backButton.onclick = () => {
            container.innerHTML = '';
            container.classList.remove('fullscreen-game');
            document.getElementById('game-menu').classList.remove('d-none');
            document.querySelector('header')?.classList.remove('d-none');
            document.querySelector('footer')?.classList.remove('d-none');
        };
        container.appendChild(backButton);
    }



    // Genera pares 
    function generatePairs(mode, count) {
        if (mode === 'numeric') {
            return Array.from({ length: count }, (_, i) => i + 1);
        } else {
            // Imagenes
            const images = [
                '../assets/images/bird-8156308_1280.jpg',
                '../assets/images/butterfly-4392735_1280.jpg',
                '../assets/images/dolphin-203875_1280.jpg',
                '../assets/images/fox-1310840_1280.jpg',
                '../assets/images/gorilla-448731_1280.jpg',
                '../assets/images/Jirafa.jpg',
                '../assets/images/lion-2327225_1280.jpg',
                '../assets/images/snail-6290772_1280.jpg',
                'assets/images/chicken-3741129_1280.jpg',
                'assets/images/deer-643340_1280.jpg',
                '../assets/images/elephant.jpg',
                'assets/images/duckling-3524213_1280.jpg',
                'assets/images/iceland-1979445_1280.jpg',
                'assets/images/raccoon-4377383_1280.jpg',
                'assets/images/red-panda-1852861_1280.jpg',
                'assets/images/red-squirrel-570936_1280.jpg',
                'assets/images/sea-2361247_1280.jpg',
                'assets/images/snake-1634293_1280.jpg'
            ];

            return Array.from({ length: count }, (_, i) => images[i % images.length]);
        }
    }

    // Mezcla aleatoria de cartas
    function shuffle(array) {
        return array.sort(() => Math.random() - 0.5);
    }
}

