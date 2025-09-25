const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const bcrypt = require('bcrypt');
const User = require('../models/user');


function signAccessToken(user){
return jwt.sign({ role: user.role, tid: user.tenantId }, process.env.JWT_SECRET, { subject: user._id.toString(), expiresIn: '15m' });
}


async function signRefreshToken(user){
const raw = crypto.randomBytes(64).toString('hex');
const hash = await bcrypt.hash(raw, 10);
user.refreshTokenHash = hash;
await user.save();
return raw;
}


async function rotateRefreshToken(userId, providedToken){
const user = await User.findById(userId);
if (!user) throw new Error('Invalid');
const ok = await bcrypt.compare(providedToken, user.refreshTokenHash);
if (!ok) throw new Error('Invalid');
return await signRefreshToken(user);
}


module.exports = { signAccessToken, signRefreshToken, rotateRefreshToken };