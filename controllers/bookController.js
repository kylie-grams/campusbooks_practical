const Book = require('../models/Book');
const { send } = require('../utils/response');

// Turn Mongoose validation / cast errors into 400, pass anything else to the error handler
function handleError(err, res, next) {
  if (err.name === 'ValidationError') {
    const msg = Object.values(err.errors).map((e) => e.message).join(', ');
    return send(res, 400, msg);
  }
  if (err.name === 'CastError') {
    return send(res, 400, 'Invalid id or value');
  }
  return next(err);
}

// Challenge extension: only the seller (or an admin) may edit a book
const canModify = (user, book) => user.role === 'admin' || String(book.seller) === user.id;

// POST /api/books
exports.createBook = async (req, res, next) => {
  try {
    const { title, author, price, status } = req.body; // whitelist fields
    const book = await Book.create({ title, author, price, status, seller: req.user.id });
    return send(res, 201, 'Book created', book);
  } catch (err) {
    return handleError(err, res, next);
  }
};

// GET /api/books?status=available&minPrice=100&maxPrice=5000&page=1&limit=10
exports.getBooks = async (req, res, next) => {
  try {
    const { status, minPrice, maxPrice } = req.query;
    const page = parseInt(req.query.page ?? '1', 10);
    const limit = parseInt(req.query.limit ?? '20', 10);

    if (!(page >= 1) || !(limit >= 1 && limit <= 100)) {
      return send(res, 400, 'page must be >= 1 and limit must be between 1 and 100');
    }

    const filter = {};
    if (status) filter.status = status;
    if (minPrice !== undefined || maxPrice !== undefined) {
      filter.price = {};
      if (minPrice !== undefined) filter.price.$gte = Number(minPrice);
      if (maxPrice !== undefined) filter.price.$lte = Number(maxPrice);
      if (Object.values(filter.price).some(Number.isNaN)) {
        return send(res, 400, 'minPrice and maxPrice must be numbers');
      }
    }

    const [books, total] = await Promise.all([
      Book.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
      Book.countDocuments(filter),
    ]);

    return send(res, 200, 'Books retrieved', books, {
      meta: { page, limit, total, totalPages: Math.ceil(total / limit) },
    });
  } catch (err) {
    return handleError(err, res, next);
  }
};

// GET /api/books/search?title=calculus
exports.searchBooks = async (req, res, next) => {
  try {
    const { title } = req.query;
    if (typeof title !== 'string' || !title.trim()) {
      return send(res, 400, 'Query parameter "title" is required');
    }

    const escaped = title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); // safe regex
    const books = await Book.find({ title: new RegExp(escaped, 'i') });
    return send(res, 200, 'Search results', books);
  } catch (err) {
    return handleError(err, res, next);
  }
};

// GET /api/books/:id
exports.getBookById = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return send(res, 404, 'Book not found');
    return send(res, 200, 'Book retrieved', book);
  } catch (err) {
    return handleError(err, res, next);
  }
};

// PUT /api/books/:id  (replace the whole book)
exports.updateBook = async (req, res, next) => {
  try {
    const { title, author, price, status = 'available' } = req.body;
    if (title === undefined || author === undefined || price === undefined) {
      return send(res, 400, 'PUT replaces the whole book: title, author and price are required');
    }

    const existing = await Book.findById(req.params.id);
    if (!existing) return send(res, 404, 'Book not found');
    if (!canModify(req.user, existing)) return send(res, 403, 'You can only edit your own books');

    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { title, author, price, status },
      { new: true, runValidators: true }
    );
    return send(res, 200, 'Book updated', book);
  } catch (err) {
    return handleError(err, res, next);
  }
};

// PATCH /api/books/:id  (status only, e.g. mark as sold)
exports.updateStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (status === undefined) return send(res, 400, 'Body must contain "status"');

    const existing = await Book.findById(req.params.id);
    if (!existing) return send(res, 404, 'Book not found');
    if (!canModify(req.user, existing)) return send(res, 403, 'You can only edit your own books');

    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { status }, // nothing else can be changed through PATCH
      { new: true, runValidators: true }
    );
    return send(res, 200, 'Book status updated', book);
  } catch (err) {
    return handleError(err, res, next);
  }
};

// DELETE /api/books/:id  (admin only, see routes)
exports.deleteBook = async (req, res, next) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return send(res, 404, 'Book not found');
    return send(res, 200, 'Book deleted', book);
  } catch (err) {
    return handleError(err, res, next);
  }
};
