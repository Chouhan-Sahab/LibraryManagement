# 🚀 Complete Project Setup & Database Initialization

## ⚠️ Current Issue: Database Tables Not Found

You're seeing: **"Database table not found. Please run: npm run init-db"**

## ✅ Solution: Initialize Database

### Option 1: Using MySQL Command Line (FASTEST - No Node.js needed)

1. **Open MySQL Command Line** or **MySQL Workbench**

2. **Connect to MySQL:**
   ```
   Username: root
   Password: Chouhan@2006
   Host: 127.0.0.1
   Port: 3306
   ```

3. **Run the SQL Script:**
   
   Open `backend/sql/initialize.sql` file and copy all SQL commands, then run in MySQL.
   
   **OR run these commands:**
   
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

4. **Verify:**
   ```sql
   USE library_management;
   SHOW TABLES;
   SELECT COUNT(*) FROM books;
   ```
   
   You should see:
   - 3 tables (books, borrowers, borrowing_history)
   - 8 books in the database

### Option 2: Using MySQL Workbench or phpMyAdmin

1. Open MySQL Workbench
2. Connect to your MySQL server (127.0.0.1:3306, root, Chouhan@2006)
3. Open `backend/sql/initialize.sql` file
4. Run all SQL commands
5. Verify tables are created

### Option 3: Using Node.js Script (If Node.js is installed)

```bash
cd backend
npm install
npm run init-db
```

---

## 🚀 After Database is Initialized

### Start Backend Server:

**If Node.js is installed:**
```bash
cd backend
npm install          # First time only
npm start            # Start backend server
```

**You should see:**
```
🚀 Server is running on http://localhost:5000
✅ Database connection successful
```

### Start Frontend Server:

**If Node.js is installed:**
```bash
cd frontend
npm install          # First time only
npm start            # Start frontend server
```

**Browser will open:** http://localhost:3000

---

## ✅ Verification Checklist

- [ ] MySQL server is running
- [ ] Database `library_management` is created
- [ ] `books` table exists with sample data
- [ ] `borrowers` table exists
- [ ] `borrowing_history` table exists
- [ ] Backend server running (port 5000)
- [ ] Frontend server running (port 3000)
- [ ] No error messages in browser

---

## 🎯 Quick MySQL Commands

```sql
-- Check database exists
SHOW DATABASES LIKE 'library_management';

-- Check tables
USE library_management;
SHOW TABLES;

-- Check books
SELECT * FROM books;

-- Count books
SELECT COUNT(*) FROM books;
```

---

## 📝 Files Created

1. **`backend/sql/initialize.sql`** - Complete SQL script for database initialization
2. **`backend/INITIALIZE_DATABASE.md`** - Detailed initialization guide
3. **`RUN_COMPLETE_PROJECT.bat`** - Automated setup script

---

**After running the SQL script, restart your backend server and the error should be gone!**



