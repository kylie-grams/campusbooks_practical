const { send } = require('../utils/response');

// Used with router.param('id', validateId): bad ids get 400 before reaching a controller.
module.exports = function validateId(req, res, next, id) {
  // Strict 24-hex check (mongoose.isValidObjectId also accepts any 12-character string)
  if (!/^[0-9a-fA-F]{24}$/.test(id)) {
    return send(res, 400, 'Invalid book id');
  }
  next();
};
