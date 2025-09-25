const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const User = require('../models/user');
const { signAccessToken, signRefreshToken } = require('../services/auth.service');


async function login(req, res) {
const { email, password, tenantId } = req.body;
const user = await User.findOne({ email, tenantId });
if (!user) return res.status(401).send({ message: 'Invalid' });
const ok = await user.verifyPassword(password);
if (!ok) return res.status(401).send({ message: 'Invalid' });
const accessToken = signAccessToken(user);
const refreshToken = await signRefreshToken(user);
res.cookie('refreshToken', refreshToken, { httpOnly: true, secure: process.env.NODE_ENV==='production' });
res.send({ accessToken, user: { id: user._id, email: user.email, role: user.role } });
}


module.exports = { login };