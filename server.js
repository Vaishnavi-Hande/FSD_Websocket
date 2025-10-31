const http = require('http');
const fs = require('fs');
const path = require('path');
const WebSocket = require('ws');

const PORT = process.env.PORT || 3000;

// Simple static file server for ./public
const server = http.createServer((req, res) => {
  let urlPath = req.url;
  if (urlPath === '/') urlPath = '/index.html';
  const filePath = path.join(__dirname, 'public', decodeURIComponent(urlPath));

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Not found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const map = {
      '.html': 'text/html',
      '.js': 'application/javascript',
      '.css': 'text/css',
      '.json': 'application/json',
      '.png': 'image/png',
      '.jpg': 'image/jpeg'
    };
    res.writeHead(200, { 'Content-Type': map[ext] || 'application/octet-stream' });
    res.end(data);
  });
});

const wss = new WebSocket.Server({ server });

// Broadcast helper
wss.broadcast = function (data, sender) {
  wss.clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN && client !== sender) {
      client.send(data);
    }
  });
};

wss.on('connection', (ws, req) => {
  const addr = req.socket.remoteAddress + ':' + req.socket.remotePort;
  console.log('Client connected:', addr);

  ws.send(JSON.stringify({ type: 'welcome', message: 'Welcome! You are connected.' }));

  ws.on('message', (raw) => {
    let msg = raw.toString();
    console.log('Received:', msg);
    // Echo back to sender
    try {
      ws.send(JSON.stringify({ type: 'echo', message: msg }));
    } catch (e) {}

    // Broadcast to others
    try {
      wss.broadcast(JSON.stringify({ type: 'broadcast', from: addr, message: msg }), ws);
    } catch (e) {}
  });

  ws.on('close', () => {
    console.log('Client disconnected:', addr);
  });
});

server.listen(PORT, () => {
  console.log(`HTTP + WebSocket server listening on http://localhost:${PORT}`);
});
