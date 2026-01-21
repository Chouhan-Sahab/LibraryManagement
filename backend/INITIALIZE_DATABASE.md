# 🗄️ Database Initialization Guide

## Method 1: Using Node.js Script (Recommended)

### Prerequisites
- Node.js installed
- MySQL server running
- Credentials in `backend/.env`

### Run Initialization:
```bash
cd backend
npm install          # First time only
npm run init-db      # Initialize database and tables
```

## Method 2: Using MySQL Command Line

### Connect to MySQL:
```bash
mysql -u root -p
# Enter password: Chouhan@2006
```

### Run SQL Commands:

```sql
-- Create database
CREATE DATABASE IF NOT EXISTS library_management;
USE library_management;

-- Create books table
CREATE TABLE IF NOT EXISTS books (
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create borrowers table
CREATE TABLE IF NOT EXISTS borrowers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE,
    phone VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create borrowing_history table
CREATE TABLE IF NOT EXISTS borrowing_history (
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert sample data
INSERT INTO books (title, author, isbn, category, status, published_year) VALUES
('The Great Gatsby', 'F. Scott Fitzgerald', '978-0-7432-7356-5', 'Fiction', 'available', 1925),
('To Kill a Mockingbird', 'Harper Lee', '978-0-06-112008-4', 'Fiction', 'borrowed', 1960),
('1984', 'George Orwell', '978-0-452-28423-4', 'Dystopian Fiction', 'available', 1949),
('Pride and Prejudice', 'Jane Austen', '978-0-14-143951-8', 'Romance', 'available', 1813),
('The Catcher in the Rye', 'J.D. Salinger', '978-0-316-76948-0', 'Fiction', 'borrowed', 1951),
('The Lord of the Rings', 'J.R.R. Tolkien', '978-0-544-00016-1', 'Fantasy', 'available', 1954),
('Harry Potter and the Sorcerer''s Stone', 'J.K. Rowling', '978-0-7475-3269-6', 'Fantasy', 'available', 1997),
('The Hobbit', 'J.R.R. Tolkien', '978-0-544-00015-4', 'Fantasy', 'borrowed', 1937);
```

## Method 3: Using MySQL Workbench or phpMyAdmin

1. Open MySQL Workbench or phpMyAdmin
2. Create new database: `library_management`
3. Run the SQL commands from `backend/sql/schema.sql`
4. Run the SQL commands from `backend/sql/sampleData.sql`

## Verification

After initialization, verify tables exist:

```sql
USE library_management;
SHOW TABLES;
SELECT COUNT(*) FROM books;
```

You should see:
- books (8+ rows)
- borrowers (0 rows - for future use)
- borrowing_history (0 rows - for future use)

---

**After database is initialized, restart the backend server!**



