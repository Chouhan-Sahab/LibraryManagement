import React from 'react';
import './BookList.css';

const BookList = ({ books, onEdit, onDelete, onToggleStatus }) => {
  if (books.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📖</div>
        <h2>No books found</h2>
        <p>Try adjusting your search or filter criteria</p>
      </div>
    );
  }

  return (
    <div className="book-list">
      <h2 className="book-list-title">Books ({books.length})</h2>
      <div className="books-grid">
        {books.map((book) => (
          <div key={book.id} className="book-card">
            <div className="book-header">
              <h3 className="book-title">{book.title}</h3>
              <span className={`status-badge ${book.status}`}>
                {book.status === 'available' ? '✓ Available' : '✗ Borrowed'}
              </span>
            </div>
            
            <div className="book-details">
              <div className="book-detail-item">
                <span className="detail-label">Author:</span>
                <span className="detail-value">{book.author}</span>
              </div>
              
              <div className="book-detail-item">
                <span className="detail-label">ISBN:</span>
                <span className="detail-value">{book.isbn}</span>
              </div>
              
              <div className="book-detail-item">
                <span className="detail-label">Category:</span>
                <span className="detail-value">{book.category}</span>
              </div>
              
              {(book.publishedYear || book.published_year) && (
                <div className="book-detail-item">
                  <span className="detail-label">Year:</span>
                  <span className="detail-value">{book.publishedYear || book.published_year}</span>
                </div>
              )}
            </div>
            
            <div className="book-actions">
              <button
                className="btn btn-warning"
                onClick={() => onEdit(book)}
              >
                Edit
              </button>
              <button
                className={`btn ${book.status === 'available' ? 'btn-secondary' : 'btn-success'}`}
                onClick={() => onToggleStatus(book.id)}
              >
                {book.status === 'available' ? 'Mark Borrowed' : 'Mark Available'}
              </button>
              <button
                className="btn btn-danger"
                onClick={() => onDelete(book.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookList;

