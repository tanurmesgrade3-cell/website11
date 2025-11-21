// server.js
const WebSocket = require('ws');

const wss = new WebSocket.Server({ port: 8080 });

const clients = {};

wss.on('connection', function connection(ws, req) {
  // Assign player ID from query param
  const url = new URL(req.url, `http://${req.headers.host}`);
  const playerId = url.searchParams.get('player') || 'player1';
  clients[playerId] = ws;

  ws.on('message', function message(data) {
    console.log(`Received from ${playerId}: ${data}`);
  });

  ws.on('close', () => {
    delete clients[playerId];
  });
});

console.log('WebSocket server running on ws://localhost:8080');
