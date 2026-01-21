# ✅ Complete Setup Instructions - Fix Database Tables Error

## 🎯 Goal: Initialize Database Tables

The error **"Database table not found. Please run: npm run init-db"** means the database tables haven't been created yet.

## 🚀 Solution: 3 Easy Steps

### Step 1: Open MySQL

**Option A: MySQL Command Line**
```bash
mysql -u root -p
# Enter password: Chouhan@2006
```

**Option B: MySQL Workbench**
- Open MySQL Workbench
- Connect to: 127.0.0.1:3306, user: root, password: Chouhan@2006

### Step 2: Run SQL Script

**Copy and paste this entire SQL script:**

```sql
CREATE DATABASE IF NOT EXISTS library_management;
USE library_management;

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

CREATE TABLE IF NOT EXISTS borrowers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE,
    phone VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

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

**OR** open the file `QUICK_DATABASE_SETUP.sql` and copy all contents.

### Step 3: Verify

Run these commands in MySQL:
```sql
USE library_management;
SHOW TABLES;
SELECT COUNT(*) FROM books;
```

**You should see:**
- 3 tables: books, borrowers, borrowing_history
- 8 books inserted

---

## 🎉 After Database is Created

### If You Have Node.js Installed:

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

**Open Browser:** http://localhost:3000

### If You Don't Have Node.js:

You need to install Node.js first:
1. Download from: https://nodejs.org/
2. Install the LTS version
3. Restart your computer
4. Then run the commands above

---

## ✅ Success Indicators

After setup, you should see:
- ✅ No error messages in browser
- ✅ Books list showing 8 sample books
- ✅ Can add new books
- ✅ Can edit/delete books
- ✅ Search and filter working

---

## 📁 Files to Help You

1. **`QUICK_DATABASE_SETUP.sql`** - Complete SQL script (copy and paste)
2. **`backend/sql/initialize.sql`** - Same script, formatted
3. **`SETUP_COMPLETE.md`** - Detailed guide
4. **`COMPLETE_SETUP_INSTRUCTIONS.md`** - This file

---

**After running the SQL script, refresh your browser and the error should be gone!**



