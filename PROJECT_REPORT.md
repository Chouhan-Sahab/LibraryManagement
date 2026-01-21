# Library Management System - DBMS Project Report

## 📋 Project Overview

**Project Name**: Library Management System  
**Type**: Full-Stack Web Application with Database Management  
**Technologies**: React.js (Frontend), Node.js/Express (Backend), MySQL (Database)  
**Date**: 2024

---

## 🎯 Project Objectives

1. **Database Management**: Efficient storage and retrieval of library book data
2. **CRUD Operations**: Complete Create, Read, Update, Delete functionality
3. **Search & Filter**: Advanced search capabilities by title, author, ISBN
4. **Status Management**: Track book availability (Available/Borrowed)
5. **Modern UI**: User-friendly, responsive web interface

---

## 🏗️ System Architecture

### Three-Tier Architecture

```
┌─────────────────────────────────────┐
│   PRESENTATION LAYER                 │
│   React.js Frontend                  │
│   Port: 3000                         │
│   - User Interface                   │
│   - Client-side Logic               │
│   - API Communication                │
└──────────────┬──────────────────────┘
               │ HTTP REST API
               │ (JSON)
               ▼
┌─────────────────────────────────────┐
│   APPLICATION LAYER                 │
│   Node.js/Express Backend            │
│   Port: 5000                         │
│   - Business Logic                   │
│   - API Endpoints                    │
│   - Request Processing               │
└──────────────┬──────────────────────┘
               │ SQL Queries
               │ (MySQL Protocol)
               ▼
┌─────────────────────────────────────┐
│   DATA LAYER                        │
│   MySQL Database                     │
│   Port: 3306                         │
│   - Data Storage                     │
│   - Data Integrity                   │
│   - Transaction Management           │
└─────────────────────────────────────┘
```

---

## 🗄️ Database Design

### Entity Relationship Diagram

```
┌──────────────┐
│   Books      │
├──────────────┤
│ id (PK)      │
│ title        │
│ author       │
│ isbn (UNIQUE)│
│ category     │
│ status       │
│ published_year│
│ created_at   │
│ updated_at   │
└──────────────┘

┌──────────────┐
│  Borrowers   │
├──────────────┤
│ id (PK)      │
│ name         │
│ email        │
│ phone        │
│ created_at   │
└──────────────┘

┌──────────────────────┐
│ Borrowing History    │
├──────────────────────┤
│ id (PK)              │
│ book_id (FK)         │
│ borrower_id (FK)     │
│ borrowed_date        │
│ due_date             │
│ returned_date        │
│ status               │
└──────────────────────┘
```

### Database Schema

#### Books Table
```sql
CREATE TABLE books (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255) NOT NULL,
    isbn VARCHAR(50) NOT NULL UNIQUE,
    category VARCHAR(100) NOT NULL,
    status ENUM('available', 'borrowed') DEFAULT 'available',
    published_year INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_title (title),
    INDEX idx_author (author),
    INDEX idx_isbn (isbn),
    INDEX idx_status (status),
    INDEX idx_category (category)
);
```

**Attributes**:
- `id`: Primary key, auto-increment
- `title`: Book title (Required, VARCHAR(255))
- `author`: Author name (Required, VARCHAR(255))
- `isbn`: International Standard Book Number (Unique, VARCHAR(50))
- `category`: Book category (Required, VARCHAR(100))
- `status`: Availability status (ENUM: 'available', 'borrowed')
- `published_year`: Year of publication (Optional, INT)
- `created_at`: Record creation timestamp
- `updated_at`: Last update timestamp

**Indexes**: Created on frequently queried columns for performance optimization.

#### Borrowers Table (For Future Enhancement)
```sql
CREATE TABLE borrowers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE,
    phone VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_email (email)
);
```

#### Borrowing History Table (For Future Enhancement)
```sql
CREATE TABLE borrowing_history (
    id INT AUTO_INCREMENT PRIMARY KEY,
    book_id INT NOT NULL,
    borrower_id INT,
    borrowed_date DATE NOT NULL,
    due_date DATE,
    returned_date DATE,
    status ENUM('borrowed', 'returned', 'overdue') DEFAULT 'borrowed',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (book_id) REFERENCES books(id) ON DELETE CASCADE,
    FOREIGN KEY (borrower_id) REFERENCES borrowers(id) ON DELETE SET NULL,
    INDEX idx_book_id (book_id),
    INDEX idx_borrower_id (borrower_id),
    INDEX idx_status (status)
);
```

---

## 💻 Technology Stack

### Frontend
- **React.js 18.2.0**: JavaScript library for building user interfaces
- **React Router DOM 6.20.0**: Client-side routing
- **CSS3**: Modern styling with gradients and animations
- **Fetch API**: HTTP requests to backend

### Backend
- **Node.js**: JavaScript runtime environment
- **Express.js 4.18.2**: Web application framework
- **MySQL2 3.6.5**: MySQL database driver
- **CORS 2.8.5**: Cross-Origin Resource Sharing
- **dotenv 16.3.1**: Environment variable management
- **body-parser 1.20.2**: Request body parsing

### Database
- **MySQL**: Relational database management system
- **InnoDB Engine**: Transactional storage engine
- **UTF-8 Encoding**: Support for international characters

---

## 🔌 API Endpoints

### Book Management

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| GET | `/api/books` | Get all books | Query params: `?status=available&search=keyword` |
| GET | `/api/books/:id` | Get book by ID | - |
| GET | `/api/books/search/:query` | Search books | - |
| POST | `/api/books` | Create new book | `{title, author, isbn, category, status?, publishedYear?}` |
| PUT | `/api/books/:id` | Update book | `{title, author, isbn, category, status?, publishedYear?}` |
| DELETE | `/api/books/:id` | Delete book | - |
| PATCH | `/api/books/:id/status` | Toggle status | - |

### System

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |

### Example API Request/Response

**Create Book**:
```http
POST /api/books
Content-Type: application/json

{
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "isbn": "978-0-7432-7356-5",
  "category": "Fiction",
  "status": "available",
  "publishedYear": 1925
}
```

**Response**:
```json
{
  "success": true,
  "message": "Book created successfully",
  "data": {
    "id": 1,
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "isbn": "978-0-7432-7356-5",
    "category": "Fiction",
    "status": "available",
    "published_year": 1925,
    "created_at": "2024-01-01T00:00:00.000Z",
    "updated_at": "2024-01-01T00:00:00.000Z"
  }
}
```

---

## 📊 Features Implemented

### ✅ Core Features

1. **Book Management**
   - Add new books with validation
   - View all books in grid layout
   - Edit book details
   - Delete books with confirmation
   - Search books by title, author, or ISBN
   - Filter books by status (All/Available/Borrowed)

2. **Status Management**
   - Toggle book availability status
   - Visual indicators for book status
   - Real-time status updates

3. **User Interface**
   - Modern, responsive design
   - Gradient theme with animations
   - Loading states and error handling
   - Form validation with error messages
   - Empty state handling

4. **Database Features**
   - ACID compliance (via InnoDB)
   - Data integrity constraints
   - Automatic timestamps
   - Indexed queries for performance
   - Foreign key relationships (for future expansion)

### 🔮 Future Enhancements

- User authentication and authorization
- Borrower management
- Borrowing history tracking
- Due date management
- Email notifications
- Book reservations
- Advanced reporting and analytics
- Book cover image uploads
- Multi-library support

---

## 🔒 Database Constraints & Integrity

### Primary Keys
- `books.id`: Unique identifier for each book
- `borrowers.id`: Unique identifier for each borrower

### Foreign Keys
- `borrowing_history.book_id` → `books.id` (CASCADE DELETE)
- `borrowing_history.borrower_id` → `borrowers.id` (SET NULL on delete)

### Unique Constraints
- `books.isbn`: Ensures no duplicate ISBNs
- `borrowers.email`: Ensures unique email addresses

### Check Constraints
- `books.status`: Only allows 'available' or 'borrowed'
- `borrowing_history.status`: Only allows 'borrowed', 'returned', or 'overdue'

### Default Values
- `books.status`: Defaults to 'available'
- `books.created_at`: Auto-set on insert
- `books.updated_at`: Auto-update on modification

---

## 📈 Database Performance Optimization

### Indexes Created

1. **idx_title**: Index on `books.title` - Faster book title searches
2. **idx_author**: Index on `books.author` - Faster author-based queries
3. **idx_isbn**: Index on `books.isbn` - Fast ISBN lookups
4. **idx_status**: Index on `books.status` - Efficient status filtering
5. **idx_category**: Index on `books.category` - Quick category filtering

### Query Optimization

- Prepared statements prevent SQL injection
- Connection pooling for efficient resource usage
- Indexed columns for faster SELECT operations
- Efficient WHERE clause filtering

---

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MySQL Server (v5.7 or higher)
- npm or yarn

### Step-by-Step Setup

#### 1. Clone/Download Project
```bash
# Project structure already set up
```

#### 2. Database Setup
```bash
cd backend
npm install
npm run init-db    # Creates database, tables, and sample data
```

#### 3. Backend Setup
```bash
cd backend
npm install
# Update .env with your MySQL credentials
npm start          # Starts on http://localhost:5000
```

#### 4. Frontend Setup
```bash
cd frontend
npm install
npm start          # Starts on http://localhost:3000
```

#### 5. Access Application
Open browser: `http://localhost:3000`

---

## 🧪 Testing

### Manual Testing Checklist

- ✅ Add new book
- ✅ Edit book details
- ✅ Delete book
- ✅ Search books
- ✅ Filter by status
- ✅ Toggle book status
- ✅ Form validation
- ✅ Error handling
- ✅ Database connection
- ✅ API endpoints

### Test Cases

1. **Book Creation**
   - Valid data → Success
   - Missing required fields → Error
   - Duplicate ISBN → Error

2. **Book Retrieval**
   - Get all books → Success
   - Filter by status → Success
   - Search by keyword → Success

3. **Book Update**
   - Valid update → Success
   - Invalid book ID → Error

4. **Book Deletion**
   - Valid deletion → Success
   - Invalid book ID → Error

5. **Status Toggle**
   - Available → Borrowed
   - Borrowed → Available

---

## 📝 Database Queries Used

### SELECT Queries
```sql
-- Get all books
SELECT * FROM books ORDER BY id DESC;

-- Get books by status
SELECT * FROM books WHERE status = 'available';

-- Search books
SELECT * FROM books 
WHERE title LIKE '%keyword%' 
   OR author LIKE '%keyword%' 
   OR isbn LIKE '%keyword%';

-- Get book by ID
SELECT * FROM books WHERE id = ?;
```

### INSERT Query
```sql
INSERT INTO books (title, author, isbn, category, status, published_year) 
VALUES (?, ?, ?, ?, ?, ?);
```

### UPDATE Query
```sql
UPDATE books 
SET title = ?, author = ?, isbn = ?, category = ?, status = ?, published_year = ? 
WHERE id = ?;

-- Toggle status
UPDATE books 
SET status = CASE WHEN status = 'available' THEN 'borrowed' ELSE 'available' END 
WHERE id = ?;
```

### DELETE Query
```sql
DELETE FROM books WHERE id = ?;
```

---

## 🎨 User Interface Design

### Design Principles
- **Responsive**: Works on desktop, tablet, and mobile
- **Modern**: Gradient themes and smooth animations
- **Intuitive**: Clear navigation and user feedback
- **Accessible**: Proper error messages and loading states

### Components
1. **Header**: Application title and branding
2. **SearchBar**: Search and filter functionality
3. **BookList**: Grid display of books
4. **BookForm**: Add/Edit book modal
5. **BookCard**: Individual book display with actions

---

## 🔐 Security Features

1. **SQL Injection Prevention**: Prepared statements with parameterized queries
2. **Input Validation**: Server-side and client-side validation
3. **CORS Configuration**: Controlled cross-origin requests
4. **Error Handling**: Sanitized error messages (no sensitive data exposed)
5. **Environment Variables**: Sensitive data in .env files

---

## 📊 Project Statistics

- **Total Files**: 30+
- **Lines of Code**: ~2000+
- **Database Tables**: 3 (books, borrowers, borrowing_history)
- **API Endpoints**: 8
- **React Components**: 5
- **Features**: 15+

---

## 🎓 Learning Outcomes

1. **Database Design**: ER modeling, normalization, indexing
2. **SQL Queries**: CRUD operations, joins, constraints
3. **RESTful API**: Design and implementation
4. **Full-Stack Development**: Integration of frontend, backend, and database
5. **Project Management**: Code organization and documentation

---

## 📚 References

- MySQL Documentation: https://dev.mysql.com/doc/
- React Documentation: https://react.dev/
- Express.js Documentation: https://expressjs.com/
- Node.js Documentation: https://nodejs.org/docs/

---

## 👥 Project Information

**Developer**: Library Management System Team  
**Project Type**: DBMS Project  
**Completion Status**: ✅ Complete  
**Version**: 1.0.0

---

## 📄 Conclusion

This Library Management System demonstrates a complete full-stack application with proper database design, efficient queries, modern user interface, and robust API implementation. The system is production-ready and can be extended with additional features as needed.

**Project Status**: ✅ **COMPLETE AND FUNCTIONAL**

---

*End of Project Report*






