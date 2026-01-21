# DBMS PROJECT: Library Management System

## 📌 Project Information

**Course**: Database Management System (DBMS)  
**Project Type**: Full-Stack Web Application  
**Technologies**: React.js, Node.js, Express.js, MySQL  
**Status**: ✅ Complete

---

## 🎯 Problem Statement

Design and implement a Library Management System to efficiently manage book inventory, track book availability, and provide search capabilities for a library. The system should allow librarians to add, update, delete, and search books while maintaining data integrity and performance.

---

## 🎯 Objectives

1. Design a normalized database schema for library management
2. Implement CRUD operations with proper data validation
3. Create a user-friendly web interface
4. Ensure data integrity with constraints and relationships
5. Optimize database performance with indexes
6. Implement search and filter functionality

---

## 📊 Database Design

### ER Diagram Concept

```
Books (1) ────< (N) Borrowing_History >─── (N) Borrowers
```

### Tables Description

#### 1. Books Table
**Purpose**: Store book information

| Column | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT | Unique book identifier |
| title | VARCHAR(255) | NOT NULL | Book title |
| author | VARCHAR(255) | NOT NULL | Author name |
| isbn | VARCHAR(50) | NOT NULL, UNIQUE | International Standard Book Number |
| category | VARCHAR(100) | NOT NULL | Book category/genre |
| status | ENUM | DEFAULT 'available' | Book availability status |
| published_year | INT | NULL | Year of publication |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Record creation time |
| updated_at | TIMESTAMP | ON UPDATE CURRENT_TIMESTAMP | Last update time |

**Indexes**:
- PRIMARY KEY (id)
- UNIQUE (isbn)
- INDEX (title, author, category, status)

#### 2. Borrowers Table
**Purpose**: Store borrower information (for future use)

| Column | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT | Unique borrower ID |
| name | VARCHAR(255) | NOT NULL | Borrower name |
| email | VARCHAR(255) | UNIQUE | Email address |
| phone | VARCHAR(50) | NULL | Phone number |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Registration date |

#### 3. Borrowing History Table
**Purpose**: Track book borrowing transactions (for future use)

| Column | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT | Transaction ID |
| book_id | INT | FOREIGN KEY, NOT NULL | Reference to books table |
| borrower_id | INT | FOREIGN KEY, NULL | Reference to borrowers table |
| borrowed_date | DATE | NOT NULL | Date book was borrowed |
| due_date | DATE | NULL | Expected return date |
| returned_date | DATE | NULL | Actual return date |
| status | ENUM | DEFAULT 'borrowed' | Transaction status |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Transaction time |

---

## 🔍 SQL Operations Implemented

### DDL (Data Definition Language)

```sql
-- Create Database
CREATE DATABASE library_management;

-- Create Tables
CREATE TABLE books (...);
CREATE TABLE borrowers (...);
CREATE TABLE borrowing_history (...);

-- Create Indexes
CREATE INDEX idx_title ON books(title);
CREATE INDEX idx_author ON books(author);
CREATE INDEX idx_status ON books(status);
```

### DML (Data Manipulation Language)

```sql
-- INSERT: Add new book
INSERT INTO books (title, author, isbn, category, status, published_year)
VALUES ('The Great Gatsby', 'F. Scott Fitzgerald', '978-0-7432-7356-5', 'Fiction', 'available', 1925);

-- SELECT: Retrieve books
SELECT * FROM books WHERE status = 'available';
SELECT * FROM books WHERE title LIKE '%Gatsby%';

-- UPDATE: Modify book details
UPDATE books 
SET status = 'borrowed' 
WHERE id = 1;

-- DELETE: Remove book
DELETE FROM books WHERE id = 1;
```

### DQL (Data Query Language)

```sql
-- Complex Queries
SELECT title, author, status 
FROM books 
WHERE category = 'Fiction' AND status = 'available'
ORDER BY title ASC;

SELECT COUNT(*) as total_books, status 
FROM books 
GROUP BY status;

SELECT b.title, bh.borrowed_date, bh.due_date
FROM books b
LEFT JOIN borrowing_history bh ON b.id = bh.book_id
WHERE b.status = 'borrowed';
```

---

## 🗄️ Database Normalization

### First Normal Form (1NF)
✅ All attributes contain atomic values
✅ No repeating groups
✅ Each row is unique

### Second Normal Form (2NF)
✅ All non-key attributes fully dependent on primary key
✅ No partial dependencies

### Third Normal Form (3NF)
✅ No transitive dependencies
✅ All attributes dependent only on primary key

---

## 🔒 Data Integrity

### Primary Key Constraints
- `books.id`: Ensures unique book identification
- `borrowers.id`: Ensures unique borrower identification

### Foreign Key Constraints
- `borrowing_history.book_id` → `books.id` (CASCADE DELETE)
- `borrowing_history.borrower_id` → `borrowers.id` (SET NULL on delete)

### Unique Constraints
- `books.isbn`: Prevents duplicate ISBN entries
- `borrowers.email`: Ensures unique email addresses

### Check Constraints
- `books.status`: Only 'available' or 'borrowed'
- `borrowing_history.status`: Only 'borrowed', 'returned', or 'overdue'

### Not Null Constraints
- Required fields: title, author, isbn, category

---

## 🚀 Implementation Details

### Frontend (React.js)
- **Components**: Header, BookList, BookForm, SearchBar
- **State Management**: React Hooks (useState, useEffect)
- **API Communication**: Fetch API for REST calls
- **Styling**: CSS3 with modern gradients

### Backend (Node.js/Express)
- **Framework**: Express.js
- **Database Driver**: MySQL2 with connection pooling
- **Middleware**: CORS, body-parser
- **Error Handling**: Centralized error handling

### Database (MySQL)
- **Engine**: InnoDB (transactional)
- **Character Set**: utf8mb4
- **Collation**: utf8mb4_unicode_ci
- **Connection Pooling**: 10 connections

---

## 📈 Performance Optimization

### Indexes
- Indexes on frequently queried columns (title, author, status, category)
- Unique index on ISBN for fast lookups
- Composite indexes for complex queries

### Query Optimization
- Prepared statements for parameterized queries
- Efficient WHERE clause filtering
- LIMIT for pagination (future enhancement)
- Connection pooling for resource management

---

## 🧪 Testing Results

### Functional Testing
✅ All CRUD operations working correctly
✅ Search functionality returns accurate results
✅ Filter by status working properly
✅ Form validation preventing invalid data
✅ Error handling displaying user-friendly messages

### Database Testing
✅ Primary key constraints working
✅ Foreign key relationships maintained
✅ Unique constraints preventing duplicates
✅ Data integrity maintained on updates/deletes

---

## 📸 Screenshots/Features

### Main Features:
1. **Add Book**: Form with validation
2. **View Books**: Grid layout with cards
3. **Search**: Real-time search by title/author/ISBN
4. **Filter**: Filter by availability status
5. **Edit Book**: Update book details
6. **Delete Book**: Remove with confirmation
7. **Toggle Status**: Quick status change

---

## 🎓 DBMS Concepts Demonstrated

1. ✅ **Database Design**: ER modeling, normalization
2. ✅ **SQL Queries**: SELECT, INSERT, UPDATE, DELETE
3. ✅ **Constraints**: Primary key, foreign key, unique, check
4. ✅ **Indexes**: Performance optimization
5. ✅ **Transactions**: ACID properties (via InnoDB)
6. ✅ **Data Integrity**: Referential integrity, constraints
7. ✅ **Query Optimization**: Indexed columns, efficient queries
8. ✅ **Database Security**: Parameterized queries (SQL injection prevention)

---

## 📚 Sample Data

The system includes sample data with 8 books:
- The Great Gatsby
- To Kill a Mockingbird
- 1984
- Pride and Prejudice
- The Catcher in the Rye
- The Lord of the Rings
- Harry Potter and the Sorcerer's Stone
- The Hobbit

---

## 🔧 Installation Guide

### Requirements
- Node.js v14+
- MySQL Server v5.7+
- npm or yarn

### Setup Steps

1. **Database Setup**:
   ```bash
   cd backend
   npm install
   npm run init-db
   ```

2. **Backend Setup**:
   ```bash
   cd backend
   npm start
   ```

3. **Frontend Setup**:
   ```bash
   cd frontend
   npm install
   npm start
   ```

4. **Access**: Open http://localhost:3000

---

## 📝 Conclusion

This Library Management System successfully demonstrates:
- Complete database design and implementation
- Full CRUD operations with data validation
- Modern web application architecture
- Database optimization techniques
- Best practices in database management

**Project Status**: ✅ **COMPLETE AND FUNCTIONAL**

---

**Developed as part of DBMS Course Project**  
**All features implemented and tested**  
**Ready for demonstration and submission**






