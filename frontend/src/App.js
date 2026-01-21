import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import BookList from './components/BookList';
import BookForm from './components/BookForm';
import SearchBar from './components/SearchBar';
import api from './services/api';

function App() {
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load books from API on component mount
  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.getAllBooks(filterStatus !== 'all' ? filterStatus : null, searchTerm || null);
      
      // Transform data to match frontend format
      const transformedBooks = data.map(book => ({
        ...book,
        publishedYear: book.published_year || book.publishedYear
      }));
      
      setBooks(transformedBooks);
      setFilteredBooks(transformedBooks);
    } catch (err) {
      setError('Failed to load books. Make sure the backend server is running.');
      console.error('Error loading books:', err);
    } finally {
      setLoading(false);
    }
  };

  // Load books when search or filter changes
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      loadBooks();
    }, 300); // Debounce search

    return () => clearTimeout(timeoutId);
  }, [searchTerm, filterStatus]);

  const handleAddBook = async (bookData) => {
    try {
      setError(null);
      // Transform publishedYear to published_year if needed
      const transformedData = {
        ...bookData,
        publishedYear: bookData.publishedYear || bookData.published_year || null
      };
      
      await api.createBook(transformedData);
      await loadBooks();
      setShowForm(false);
    } catch (err) {
      console.error('Error adding book:', err);
      const errorMessage = err.message || 'Failed to add book. Please check that the backend server is running.';
      setError(errorMessage);
      // Don't throw to prevent uncaught error - let user see the error message
    }
  };

  const handleEditBook = async (bookData) => {
    try {
      setError(null);
      await api.updateBook(editingBook.id, bookData);
      await loadBooks();
      setEditingBook(null);
      setShowForm(false);
    } catch (err) {
      setError(err.message || 'Failed to update book');
      throw err;
    }
  };

  const handleDeleteBook = async (id) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        setError(null);
        await api.deleteBook(id);
        await loadBooks();
      } catch (err) {
        setError(err.message || 'Failed to delete book');
      }
    }
  };

  const handleToggleStatus = async (id) => {
    try {
      setError(null);
      await api.toggleBookStatus(id);
      await loadBooks();
    } catch (err) {
      setError(err.message || 'Failed to update book status');
    }
  };

  const handleEditClick = (book) => {
    setEditingBook(book);
    setShowForm(true);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingBook(null);
  };

  return (
    <div className="App">
      <Header />
      <div className="container">
        <div className="main-content">
          {error && (
            <div className="error-banner">
              <span className="error-icon">⚠️</span>
              {error}
              <button className="error-close" onClick={() => setError(null)}>×</button>
            </div>
          )}

          <div className="controls-section">
            <SearchBar
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              filterStatus={filterStatus}
              onFilterChange={setFilterStatus}
            />
            <button
              className="btn btn-primary add-book-btn"
              onClick={() => setShowForm(true)}
            >
              + Add New Book
            </button>
          </div>

          {showForm && (
            <BookForm
              book={editingBook}
              onSubmit={editingBook ? handleEditBook : handleAddBook}
              onCancel={handleCancelForm}
            />
          )}

          {loading ? (
            <div className="loading-state">
              <div className="spinner"></div>
              <p>Loading books...</p>
            </div>
          ) : (
            <BookList
              books={filteredBooks}
              onEdit={handleEditClick}
              onDelete={handleDeleteBook}
              onToggleStatus={handleToggleStatus}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;

