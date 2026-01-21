const { getDB } = require('../config/database');

const getAllBooks = async (status = null, search = null) => {
  try {
    const db = getDB();
    let query = 'SELECT * FROM books WHERE 1=1';
    const params = [];

    if (status && status !== 'all') {
      query += ' AND status = ?';
      params.push(status);
    }

    if (search) {
      query += ' AND (title LIKE ? OR author LIKE ? OR isbn LIKE ?)';
      const searchPattern = `%${search}%`;
      params.push(searchPattern, searchPattern, searchPattern);
    }

    query += ' ORDER BY id DESC';

    const [rows] = await db.execute(query, params);
    return rows;
  } catch (error) {
    console.error('Error in getAllBooks:', error);
    // Return empty array if table doesn't exist yet
    if (error.code === 'ER_NO_SUCH_TABLE') {
      return [];
    }
    throw error;
  }
};

const getBookById = async (id) => {
  try {
    const db = getDB();
    const [rows] = await db.execute('SELECT * FROM books WHERE id = ?', [id]);
    return rows[0] || null;
  } catch (error) {
    console.error('Error in getBookById:', error);
    if (error.code === 'ER_NO_SUCH_TABLE') {
      return null;
    }
    throw error;
  }
};

const searchBooks = async (query) => {
  const db = getDB();
  const searchPattern = `%${query}%`;
  const [rows] = await db.execute(
    'SELECT * FROM books WHERE title LIKE ? OR author LIKE ? OR isbn LIKE ? ORDER BY id DESC',
    [searchPattern, searchPattern, searchPattern]
  );
  return rows;
};

const createBook = async (bookData) => {
  try {
    const db = getDB();
    const {
      title,
      author,
      isbn,
      category,
      status = 'available',
      publishedYear = null,
      published_year = null
    } = bookData;

    // Handle both publishedYear and published_year (from frontend and database)
    const publishedYearValue = publishedYear || published_year;

    // Clean and trim string values
    const cleanTitle = title ? title.trim() : '';
    const cleanAuthor = author ? author.trim() : '';
    const cleanIsbn = isbn ? isbn.trim() : '';
    const cleanCategory = category ? category.trim() : '';
    const cleanStatus = (status && ['available', 'borrowed'].includes(status)) ? status : 'available';

    const [result] = await db.execute(
      'INSERT INTO books (title, author, isbn, category, status, published_year) VALUES (?, ?, ?, ?, ?, ?)',
      [cleanTitle, cleanAuthor, cleanIsbn, cleanCategory, cleanStatus, publishedYearValue || null]
    );

    const newBook = await getBookById(result.insertId);
    return newBook;
  } catch (error) {
    console.error('Error in createBook service:', error);
    throw error;
  }
};

const updateBook = async (id, bookData) => {
  const db = getDB();
  const {
    title,
    author,
    isbn,
    category,
    status,
    publishedYear
  } = bookData;

  // Check if book exists
  const existingBook = await getBookById(id);
  if (!existingBook) {
    return null;
  }

  await db.execute(
    'UPDATE books SET title = ?, author = ?, isbn = ?, category = ?, status = ?, published_year = ? WHERE id = ?',
    [title, author, isbn, category, status || existingBook.status, publishedYear, id]
  );

  return await getBookById(id);
};

const deleteBook = async (id) => {
  const db = getDB();
  
  // Check if book exists
  const existingBook = await getBookById(id);
  if (!existingBook) {
    return null;
  }

  await db.execute('DELETE FROM books WHERE id = ?', [id]);
  return true;
};

const toggleStatus = async (id) => {
  const db = getDB();
  
  const book = await getBookById(id);
  if (!book) {
    return null;
  }

  const newStatus = book.status === 'available' ? 'borrowed' : 'available';
  await db.execute('UPDATE books SET status = ? WHERE id = ?', [newStatus, id]);

  return await getBookById(id);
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

