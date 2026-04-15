const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Servir archivos estáticos desde /public
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// Cuando alguien se conecta por WebSocket
io.on('connection', (socket) => {
  console.log(`Usuario conectado: ${socket.id}`);

  // Escuchar tiradas de dados
  socket.on('roll-dice', ({ formula, playerName }) => {
    const result = rollDice(formula);
    // Transmitir a TODOS los jugadores
    io.emit('dice-result', {
      playerName,
      formula,
      result,
      timestamp: new Date().toLocaleTimeString()
    });
  });

  // Escuchar mensajes de chat
  socket.on('chat-message', ({ playerName, message }) => {
    io.emit('chat-message', { playerName, message,
      timestamp: new Date().toLocaleTimeString()
    });
  });

  socket.on('disconnect', () => {
    console.log(`Usuario desconectado: ${socket.id}`);
  });
});

// Función para tirar dados: "2d6+3", "1d20", etc.
function rollDice(formula) {
  const match = formula.match(/(\d+)d(\d+)([+-]\d+)?/i);
  if (!match) return null;

  const cantidad = parseInt(match[1]);
  const caras = parseInt(match[2]);
  const modificador = parseInt(match[3] || 0);

  const tiradas = [];
  for (let i = 0; i < cantidad; i++) {
    tiradas.push(Math.floor(Math.random() * caras) + 1);
  }

  const suma = tiradas.reduce((a, b) => a + b, 0);
  return {
    tiradas,
    suma,
    total: suma + modificador,
    modificador
  };
}

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`VTT corriendo en http://localhost:${PORT}`);
});