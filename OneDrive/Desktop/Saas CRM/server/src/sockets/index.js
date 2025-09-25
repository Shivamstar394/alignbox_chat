module.exports = function(io) {
// namespace per tenant
io.of(/^\/tenant-\w+$/).on('connection', socket => {
const namespace = socket.nsp.name; // /tenant-<tenantId>
socket.on('joinRoom', room => socket.join(room));
socket.on('message', async (payload) => {
// persist to DB, then emit to room
const Message = require('../models/Message');
const msg = await Message.create({ tenantId: namespace.split('-')[1], from: payload.from, toRoom: payload.to, text: payload.text });
socket.to(payload.to).emit('message', msg);
socket.emit('message', msg); // echo back
});
});
}