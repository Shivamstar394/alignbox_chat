// src/middlewares/tenant.middleware.js
module.exports = function tenantMiddleware(req, res, next) {
  const fromAuth = req.auth && req.auth.tenantId;
  const fromHeader = req.headers['x-tenant-id'];
  const tenantId = fromAuth || fromHeader;
  if (!tenantId) return res.status(400).json({ message: 'Tenant context missing (include x-tenant-id header or use tenant token)' });
  req.tenantId = tenantId;
  next();
};