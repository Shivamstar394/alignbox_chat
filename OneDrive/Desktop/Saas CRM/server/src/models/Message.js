const mongoose = require('mongoose');
const MessageSchema = new mongoose.Schema({
tenantId: { type: mongoose.Schema.Types.ObjectId, required: true, index: true },
from: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
toRoom: { type: String }, // conversation id or room
text: String,
createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Message', MessageSchema);