import io from 'socket.io-client';

let socket;

export function initSocket(tenantId) {
  if (socket) socket.disconnect();
  const baseUrl = import.meta.env.VITE_SOCKET_URL || 'http://localhost:4000';
  socket = io(`${baseUrl}/tenant-${tenantId}`);
  return socket;
}

export function getSocket() {
  return socket;
}

export function disconnectSocket() {
  if (socket) socket.disconnect();
}
