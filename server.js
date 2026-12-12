require('dotenv').config(); // must stay on the first line

const path = require('path');
const express = require('express');

const connectDB = require('./config/db');
const logger = require('./middleware/logger');
const { notFound, errorHandler } = require('./middleware/errorHandlers');
const bookRoutes = require('./routes/bookRoutes');
const authRoutes = require('./routes/authRoutes');

if (!process.env.JWT_SECRET) {
  console.error('JWT_SECRET is missing. Check your .env file.');
  process.exit(1);
}

const app = express();

// express.json() BEFORE the routes, otherwise req.body is undefined
app.use(express.json());
app.use(logger);

// Serve the front end (public/home.html)
app.use(express.static(path.join(__dirname, 'public')));
app.get('/', (req, res) => res.redirect('/home.html'));

app.use('/api/auth', authRoutes);
app.use('/api/books', bookRoutes);

// Order matters: 404 handler after all routes, error handler last
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

connectDB()
  .then(() => {
    app.listen(PORT, () => console.log(`CampusBooks running at http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  });
