import { createServer } from 'http';
import { Server } from 'socket.io';

const httpServer = createServer();

const io = new Server(httpServer, {
  cors: { origin: '*' }
});

io.on('connection', (socket) => {
  console.log(`+ connected  ${socket.id}  (total: ${io.engine.clientsCount})`);

  socket.on('join', (room) => {
    socket.join(room);
  });

  socket.on('chat:message', (msg) => {
    io.to(msg.room).emit('chat:message', msg);
  });

  socket.on('disconnect', () => {
    console.log(`- disconnected ${socket.id}`);
  });
});

const PORT = 3001;
httpServer.listen(PORT, () => {
  console.log(`Socket.io server listening on :${PORT}`);
});
