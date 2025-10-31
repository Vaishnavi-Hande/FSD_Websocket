# WebSocket Demo

A tiny demo showing an HTTP static server + WebSocket server with a browser client.

Prereqs:
- Node.js (v14+ recommended)

Quick start (PowerShell):

```powershell
cd 'C:\Users\LENOVO\OneDrive\Projects\WebSocket'
npm install
# start server (background)
Start-Process -NoNewWindow -FilePath node -ArgumentList 'server.js'
# or run in the foreground:
# node server.js

# open the demo in a browser: http://localhost:3000

# run a tiny test client (will connect, send a message, print responses):
node test-client.js
```

Files created:
- `server.js` - HTTP static file server + WebSocket server
- `public/index.html` - minimal browser client
- `test-client.js` - simple Node test client

How it behaves:
- When a client connects it receives a welcome message.
- When a client sends a message, the server echoes to that client and broadcasts to other connected clients.

