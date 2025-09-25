module.exports = function(allowedRoles = []) {
return function(req, res, next) {
if (!req.user) return res.status(401).end();
if (allowedRoles.includes(req.user.role) || req.user.role === 'admin') return next();
return res.status(403).send({ message: 'Forbidden' });
}
}