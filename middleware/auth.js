const jwt = require('jsonwebtoken');
const { send } = require('../utils/response');

// 401 = we do not know who you are (missing / bad / expired token)
function verifyToken(req, res, next) {
  const header = req.headers.authorization || '';
  const [scheme, token] = header.split(' ');

  if (scheme !== 'Bearer' || !token) {
    return send(res, 401, 'Authentication required. Send "Authorization: Bearer <token>"');
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: payload.id, role: payload.role };
    next();
  } catch (err) {
    return send(res, 401, 'Invalid or expired token');
  }
}

// 403 = we know who you are, but you are not allowed to do this
function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return send(res, 403, 'You do not have permission to do this');
    }
    next();
  };
}

module.exports = { verifyToken, requireRole };
