// Para actualizar el marcador
import { updateScore } from '../scoreboard.js';

export function init(container) {
  container.innerHTML="";
  container.id = "game-container";//el contenedor tiene siempre el mismo id

  // Limpias clases previas y aplicas la clase del juego actual
  container.className = "operations";

  initOperationsGame(container, { total: 10, timePerQuestion: 10 });
}

function initOperationsGame(container, { total = 10, timePerQuestion = 10 } = {}) {
  container.classList.add('operations');
  let current = 0;
  let score = 0;
  let timer = timePerQuestion;
  let interval;

  const questions = generateOperations(total); // Genera todas las operaciones

  // HTML inicial
  container.innerHTML = `
    <h2 id="game-title"></h2>
    <div class="d-flex justify-content-between mb-3">
      <div>Tiempo: <span id="time">${timer}</span>s</div>
      <div>Aciertos: <span id="score">0</span> / ${total}</div>
    </div>
    <div id="operation-question" class="fs-4 mb-3"></div>
    <div id="operation-options" class="d-grid gap-2 mb-3"></div>
  `;

  const titleEl = container.querySelector('#game-title');
  const questionEl = container.querySelector('#operation-question');
  const optionsEl = container.querySelector('#operation-options');
  const scoreEl = container.querySelector('#score');
  const timeEl = container.querySelector('#time');

  // Mostrar la pregunta actual
  function showQuestion() {
    clearInterval(interval);
    if (current >= questions.length) return endGame();

    const q = questions[current];

    // Actualizar título según la operación
    switch (q.op) {
      case '+': titleEl.textContent = 'Suma'; break;
      case '-': titleEl.textContent = 'Resta'; break;
      case '*': titleEl.textContent = 'Multiplicación'; break;
      case '/': titleEl.textContent = 'División'; break;
    }

    questionEl.textContent = `¿Cuánto es ${q.text}?`;

    // Generar opciones: 1 correcta + 2 distractores
    const optionsSet = new Set([q.result]);
    while (optionsSet.size < 3) {
      const rand = q.result + Math.floor(Math.random() * 10 - 5);
      if (rand !== q.result && rand >= 0) optionsSet.add(rand);
    }
    const options = Array.from(optionsSet).sort(() => Math.random() - 0.5);

    // Mostrar botones
    optionsEl.innerHTML = '';
    options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'btn btn-outline-primary';
      btn.textContent = opt;
      btn.onclick = () => checkAnswer(opt, q.result);
      optionsEl.appendChild(btn);
    });

    // Iniciar temporizador de 10 segundos
    timer = timePerQuestion;
    timeEl.textContent = timer;
    interval = setInterval(() => {
      timer--;
      timeEl.textContent = timer;
      if (timer <= 0) checkAnswer(null, q.result); // Si se acaba el tiempo
    }, 1000);
  }

  // Revisar respuesta y mostrar modal
  function checkAnswer(selected, correct) {
    clearInterval(interval);

    const isCorrect = selected === correct;

    //  modal
    const modal = document.createElement('div');
    modal.className = 'modal fade show';
    modal.style.display = 'block';
    modal.innerHTML = `
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header ${isCorrect ? 'bg-success' : 'bg-danger'} text-white">
            <h5 class="modal-title">${isCorrect ? '¡Correcto!' : 'Incorrecto'}</h5>
          </div>
          <div class="modal-body">
            ${isCorrect ? '¡Bien hecho!' : `La respuesta correcta era ${correct}`}
          </div>
          <div class="modal-footer">
            <button class="btn btn-primary">Continuar</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    modal.querySelector('button').onclick = () => {
      modal.remove();
      if (isCorrect) {
        score++;
        scoreEl.textContent = score;
      }
      current++;
      showQuestion();
    };
  }


  // Final del juego
  function endGame(backToMenu = false) {
    clearInterval(interval);

    const total = questions.length;
    const porcentaje = Math.round((score / total) * 100);
    const gano = porcentaje >= 80;

    // Registrar en el marcador
    updateScore("operations", gano ? "win" : "loss");

    if (!backToMenu) {
      container.innerHTML = `
      <h3>Resultado final</h3>
      <p>Acertaste <strong>${score}</strong> de <strong>${total}</strong> operaciones.</p>
      <p>Porcentaje: <strong>${porcentaje}%</strong></p>

      <h2 class="${gano ? "text-success" : "text-danger"} mt-3">
        ${gano ? "🎉 ¡GANASTE!" : "❌ PERDISTE"}
      </h2>

      <div id="resultado-animacion" class="text-center mt-4">
        <div class="${gano ? "anim-win" :
          "anim-loss"}">
          ${gano ? "🏆" : "💣"}
          </div>
      </div>
    `;
    }

    // Botón de retorno
    const backButton = document.createElement("button");
    backButton.className = "btn btn-outline-primary mt-4";
    backButton.textContent = "Menú principal";
    backButton.onclick = () => {
      container.innerHTML = "";
      container.classList.remove("fullscreen-game");
      document.getElementById("game-menu").classList.remove("d-none");
      document.querySelector("header")?.classList.remove("d-none");
      document.querySelector("footer")?.classList.remove("d-none");
    };

    container.appendChild(backButton);
  }


  // Generador de operaciones aleatorias
  function generateOperations(count) {
    const ops = ['+', '-', '*', '/'];
    const questions = [];

    for (let i = 0; i < count; i++) {
      let op, a, b, result, text;

      do {
        op = ops[Math.floor(Math.random() * ops.length)];
        a = Math.floor(Math.random() * 99) + 1; // 1 a 99
        b = Math.floor(Math.random() * 99) + 1; // 1 a 99

        switch (op) {
          case '+':
            result = a + b;
            break;
          case '-':
            if (b > a) [a, b] = [b, a]; // evitar negativos
            result = a - b;
            break;
          case '*':
            result = a * b;
            break;
          case '/':
            // generar resultado entero <=99
            result = Math.floor(Math.random() * 99) + 1;
            b = Math.floor(Math.random() * 9) + 1; // divisor entre 1 y 9
            a = result * b;
            break;
        }
      } while (result > 99); // repetir si el resultado > 2 dígitos

      // Asignar el texto de la operación
      switch (op) {
        case '+': text = `${a} + ${b}`; break;
        case '-': text = `${a} - ${b}`; break;
        case '*': text = `${a} × ${b}`; break;
        case '/': text = `${a} ÷ ${b}`; break;
      }

      questions.push({ op, text, result });
    }

    return questions;
  }


  showQuestion(); // iniciar primera pregunta
}
