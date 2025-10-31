const WebSocket = require('ws');
const url = 'ws://localhost:3000';

const ws = new WebSocket(url);

ws.on('open', () => {
  console.log('connected to', url);
  ws.send('hello from test-client');
});

ws.on('message', (msg) => {
  console.log('message:', msg.toString());
  // close after first exchange
  setTimeout(() => ws.close(), 200);
});

ws.on('close', () => {
  console.log('closed');
});

ws.on('error', (err) => {
  console.error('error', err.message);
});
