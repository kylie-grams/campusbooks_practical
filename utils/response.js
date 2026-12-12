// Every API response has the same shape: { success, message, data }
function send(res, status, message, data = null, extra = {}) {
  return res.status(status).json({ success: status < 400, message, data, ...extra });
}

module.exports = { send };
