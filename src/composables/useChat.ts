import { ref, onUnmounted } from 'vue';
import { io } from 'socket.io-client';
import type { Message } from '../types';

export function useChat(userId: string, username: string, room: string) {
  const messages = ref<Message[]>([]);
  const connected = ref(false);

  const socket = io({ path: '/socket.io' });

  socket.on('connect', () => {
    connected.value = true;
    socket.emit('join', room);
  });

  socket.on('disconnect', () => {
    connected.value = false;
  });

  socket.on('chat:message', (msg: Message) => {
    messages.value.push(msg);
  });

  function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || !connected.value) return;

    const msg: Message = {
      id: crypto.randomUUID(),
      userId,
      username,
      text: trimmed,
      timestamp: new Date().toISOString(),
      room,
    };
    socket.emit('chat:message', msg);
  }

  onUnmounted(() => {
    socket.disconnect();
  });

  return { messages, connected, send };
}
