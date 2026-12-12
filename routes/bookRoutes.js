const express = require('express');
const router = express.Router();

const ctrl = require('../controllers/bookController');
const { verifyToken, requireRole } = require('../middleware/auth');
const validateId = require('../middleware/validateId');

// Any route containing :id first passes through validateId (bad id -> 400)
router.param('id', validateId);

// Public
router.get('/', ctrl.getBooks);
// /search MUST come before /:id, otherwise Express matches "search" as an id
router.get('/search', ctrl.searchBooks);
router.get('/:id', ctrl.getBookById);

// Protected
router.post('/', verifyToken, ctrl.createBook);
router.put('/:id', verifyToken, ctrl.updateBook);
router.patch('/:id', verifyToken, ctrl.updateStatus);
router.delete('/:id', verifyToken, requireRole('admin'), ctrl.deleteBook);

module.exports = router;
