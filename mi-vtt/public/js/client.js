const socket = io();
let playerName = '';

function setPlayerName() {
  const input = document.getElementById('player-name');
  playerName = input.value.trim();
  if (!playerName) return;

  document.getElementById('player-setup').style.display = 'none';
  document.getElementById('game-area').style.display = 'flex';
  addToLog(`🟢 Te uniste como <strong>${playerName}</strong>`, 'system');
}

function rollDice(formula) {
  if (!playerName) return alert('Primero ingresá tu nombre');
  socket.emit('roll-dice', { formula, playerName });
}

function rollCustom() {
  const formula = document.getElementById('custom-formula').value.trim();
  if (formula) rollDice(formula);
}

function sendChat() {
  const input = document.getElementById('chat-input');
  const message = input.value.trim();
  if (!message || !playerName) return;
  socket.emit('chat-message', { playerName, message });
  input.value = '';
}

// Recibir resultado de dados
socket.on('dice-result', ({ playerName, formula, result, timestamp }) => {
  if (!result) return;
  const detalle = result.tiradas.join(', ');
  const mod = result.modificador !== 0 
    ? ` ${result.modificador > 0 ? '+' : ''}${result.modificador}` 
    : '';
  addToLog(
    `🎲 <strong>${playerName}</strong> tiró ${formula}: 
     [${detalle}]${mod} = <span class="roll-total">${result.total}</span>`,
    'roll'
  );
});

// Recibir mensajes de chat
socket.on('chat-message', ({ playerName, message, timestamp }) => {
  addToLog(`💬 <strong>${playerName}</strong>: ${message}`, 'chat');
});

function addToLog(html, type) {
  const log = document.getElementById('chat-log');
  const entry = document.createElement('div');
  entry.className = `log-entry ${type}`;
  entry.innerHTML = html;
  log.appendChild(entry);
  log.scrollTop = log.scrollHeight;
}