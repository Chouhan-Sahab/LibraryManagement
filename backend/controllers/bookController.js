const bookService = require('../services/bookService');

const getAllBooks = async (req, res, next) => {
  try {
    const { status, search } = req.query;
    const books = await bookService.getAllBooks(status, search);
    res.status(200).json({
      success: true,
      count: books.length,
      data: books
    });
  } catch (error) {
    console.error('Error in getAllBooks controller:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch books. Please ensure the database is initialized. Run: npm run init-db',
      error: error.message
    });
  }
};

const getBookById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const book = await bookService.getBookById(id);
    
    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: book
    });
  } catch (error) {
    next(error);
  }
};

const searchBooks = async (req, res, next) => {
  try {
    const { query } = req.params;
    const books = await bookService.searchBooks(query);
    res.status(200).json({
      success: true,
      count: books.length,
      data: books
    });
  } catch (error) {
    next(error);
  }
};

const createBook = async (req, res, next) => {
  try {
    const bookData = req.body;
    
    // Validation
    if (!bookData.title || !bookData.title.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Title is required'
      });
    }
    
    if (!bookData.author || !bookData.author.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Author is required'
      });
    }
    
    if (!bookData.isbn || !bookData.isbn.trim()) {
      return res.status(400).json({
        success: false,
        message: 'ISBN is required'
      });
    }
    
    if (!bookData.category || !bookData.category.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Category is required'
      });
    }
    
    const newBook = await bookService.createBook(bookData);
    res.status(201).json({
      success: true,
      message: 'Book created successfully',
      data: newBook
    });
  } catch (error) {
    console.error('Error in createBook controller:', error);
    
    if (error.code === 'ER_DUP_ENTRY' || error.code === 1062) {
      return res.status(400).json({
        success: false,
        message: 'Book with this ISBN already exists'
      });
    }
    
    if (error.code === 'ER_NO_SUCH_TABLE') {
      return res.status(500).json({
        success: false,
        message: 'Database table not found. Please run: npm run init-db'
      });
    }
    
    if (error.message && error.message.includes('not initialized')) {
      return res.status(500).json({
        success: false,
        message: 'Database connection error. Please check your database configuration.'
      });
    }
    
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to create book. Please try again.'
    });
  }
};

const updateBook = async (req, res, next) => {
  try {
    const { id } = req.params;
    const bookData = req.body;
    
    const updatedBook = await bookService.updateBook(id, bookData);
    
    if (!updatedBook) {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Book updated successfully',
      data: updatedBook
    });
  } catch (error) {
    next(error);
  }
};

const deleteBook = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deleted = await bookService.deleteBook(id);
    
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Book deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

const toggleStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updatedBook = await bookService.toggleStatus(id);
    
    if (!updatedBook) {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Book status updated successfully',
      data: updatedBook
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllBooks,
  getBookById,
  searchBooks,
  createBook,
  updateBook,
  deleteBook,
  toggleStatus
};

