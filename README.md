# SeChat

Real-time chat demo with two windows sharing one channel, built with Vue 3, Vite, Tailwind CSS, and Socket.io.

## Stack

- **Vue 3** + TypeScript (`<script setup>`)
- **Vite 6** + `@tailwindcss/vite` 
- **Socket.io 4** — client + minimal Node server

## Getting started

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173` — two chat windows side by side, each as a different user (Alice / Bob). Messages sent from either window appear in both in real time.

## How it works

- `server.js` — bare Socket.io server on `:3001`, no Express. Clients join a named room on connect; messages are broadcast only to that room.
- Vite proxies `/socket.io` -> `:3001` so no CORS issues in dev.
- Each `ChatWindow` opens its own socket connection, simulating two independent users in the same browser tab.

## Screenshot

![SeChat example](ss/example.png)
