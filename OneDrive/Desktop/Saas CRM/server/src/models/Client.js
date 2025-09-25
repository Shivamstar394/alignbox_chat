const mongoose = require('mongoose');
const ClientSchema = new mongoose.Schema({
tenantId: { type: mongoose.Schema.Types.ObjectId, required: true, index: true },
name: String,
email: String,
phone: String,
company: String,
metadata: Object,
createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Client', ClientSchema);