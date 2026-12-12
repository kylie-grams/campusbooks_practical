const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { send } = require('../utils/response');

const INVALID_LOGIN = 'Invalid email or password'; // same text for wrong email AND wrong password

// POST /api/auth/register
exports.register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return send(res, 400, 'name, email and password are required');
    }
    if (typeof password !== 'string' || typeof email !== 'string' || typeof name !== 'string') {
      return send(res, 400, 'name, email and password must be text');
    }
    if (password.length < 6) {
      return send(res, 400, 'Password must be at least 6 characters');
    }

    const exists = await User.findOne({ email: String(email).toLowerCase() });
    if (exists) return send(res, 409, 'Email is already registered');

    const hashed = await bcrypt.hash(password, 10); // cost 10
    // role is never taken from the body, so nobody can register themselves as admin
    const user = await User.create({ name, email, password: hashed });

    return send(res, 201, 'User registered', {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    });
  } catch (err) {
    if (err.code === 11000) return send(res, 409, 'Email is already registered'); // race condition
    if (err.name === 'ValidationError') return send(res, 400, err.message);
    return next(err);
  }
};

// POST /api/auth/login
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return send(res, 400, 'email and password are required');
    if (typeof email !== 'string' || typeof password !== 'string') {
      return send(res, 400, 'email and password must be text');
    }

    const user = await User.findOne({ email: String(email).toLowerCase() }).select('+password');
    if (!user) return send(res, 401, INVALID_LOGIN);

    const match = await bcrypt.compare(password, user.password);
    if (!match) return send(res, 401, INVALID_LOGIN);

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: '1h',
    });

    return send(res, 200, 'Login successful', {
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    return next(err);
  }
};
