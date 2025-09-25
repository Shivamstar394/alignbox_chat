import io from 'socket.io-client';

let socket;

export function initSocket(tenantId) {
  if (socket) socket.disconnect();
  socket = io(`http://localhost:4000/tenant-${tenantId}`);
  return socket;
}

export function getSocket() {
  return socket;
}

export function disconnectSocket() {
  if (socket) socket.disconnect();
}
