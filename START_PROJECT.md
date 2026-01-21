# 🚀 How to Start the Project

## Quick Start Guide

### Step 1: Start Backend Server

Open **Terminal 1** and run:
```bash
cd backend
npm install          # First time only
npm run init-db      # First time only - creates database
npm start            # Starts backend on port 5000
```

**You should see:**
```
🚀 Server is running on http://localhost:5000
✅ Database connection successful
```

### Step 2: Start Frontend Server

Open **Terminal 2** (new terminal window) and run:
```bash
cd frontend
npm install          # First time only
npm start            # Starts frontend on port 3000
```

**Browser will automatically open at:** http://localhost:3000

### Step 3: Test Adding a Book

1. Click **"+ Add New Book"** button
2. Fill in the form:
   - Title: "The Goal: A Process of Ongoing Improvement"
   - Author: "Eliyahu M. Goldratt & Jeff Cox"
   - ISBN: "978-0-88427-0614"
   - Category: "Manufacturing / Systems Engineering"
   - Status: "Available"
   - Published Year: "1984"
3. Click **"Add Book"**

**✅ Success!** The book should be added and appear in the list.

---

## 🔧 Troubleshooting

### Error: "Cannot connect to backend server"

**Solution:**
1. Make sure backend is running (check Terminal 1)
2. Verify backend is on port 5000
3. Check `http://localhost:5000/api/health` in browser

### Error: "Database connection failed"

**Solution:**
1. Make sure MySQL is running
2. Run `npm run init-db` in backend folder
3. Check credentials in `backend/.env`

### Error: "Database table not found"

**Solution:**
```bash
cd backend
npm run init-db
```

### Error when adding book

**Common causes:**
1. Backend not running → Start backend first
2. Database not initialized → Run `npm run init-db`
3. MySQL not running → Start MySQL server
4. Port conflict → Check ports 3000 and 5000

---

## ✅ Verification Checklist

Before adding a book, make sure:

- [ ] MySQL server is running
- [ ] Backend server is running (port 5000)
- [ ] Frontend server is running (port 3000)
- [ ] Database is initialized (`npm run init-db` done)
- [ ] Backend shows "✅ Database connection successful"

---

## 📝 Notes

- **Backend must be running** before frontend can work
- **Database must be initialized** before adding books
- Both servers run independently in separate terminals
- Keep both terminals open while using the application

---

**Ready to use!** If you see any errors, check the troubleshooting section above.



