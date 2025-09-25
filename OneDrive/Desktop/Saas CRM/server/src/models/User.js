const mongoose = require('mongoose');
const bcrypt = require('bcrypt');


const UserSchema = new mongoose.Schema({
tenantId: { type: mongoose.Schema.Types.ObjectId, required: true, index: true },
email: { type: String, required: true, unique: true },
name: { type: String },
role: { type: String, enum: ['admin','manager','employee','client'], default: 'employee' },
passwordHash: { type: String, required: true },
refreshTokenHash: { type: String },
stripeCustomerId: { type: String },
createdAt: { type: Date, default: Date.now }
});


UserSchema.methods.verifyPassword = function(password) {
return bcrypt.compare(password, this.passwordHash);
};


module.exports = mongoose.model('User', UserSchema);