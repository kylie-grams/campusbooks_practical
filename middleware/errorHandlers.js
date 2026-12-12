const { send } = require('../utils/response');

// JSON 404 for any route that did not match
function notFound(req, res) {
  return send(res, 404, `Route not found: ${req.method} ${req.originalUrl}`);
}

// Four parameters = Express treats it as the error handler
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  if (err.type === 'entity.parse.failed') {
    return send(res, 400, 'Invalid JSON in request body');
  }
  console.error(err);
  return send(res, err.status || 500, err.status ? err.message : 'Internal server error');
}

module.exports = { notFound, errorHandler };
