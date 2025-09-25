const jwt = require('jsonwebtoken');
const User = require('../models/user');


module.exports = async function(req, res, next) {
const authHeader = req.headers.authorization;
if (!authHeader) return res.status(401).send({ message: 'Missing token' });
const token = authHeader.split(' ')[1];
try {
const payload = jwt.verify(token, process.env.JWT_SECRET);
req.user = { id: payload.sub, role: payload.role, tenantId: payload.tid };
// Optionally load full user
req.userDoc = await User.findById(payload.sub).select('-passwordHash');
next();
} catch (err) {
return res.status(401).send({ message: 'Invalid token' });
}
};