# 🚀 Quick Start - Backend Setup

## Step 1: Install Dependencies
```bash
cd backend
npm install
```

## Step 2: Initialize Database
```bash
npm run init-db
```

This will:
- ✅ Create the `library_management` database
- ✅ Create all tables (books, borrowers, etc.)
- ✅ Insert sample data

## Step 3: Start Backend Server
```bash
npm start
```

You should see:
- 🚀 Server is running on http://localhost:5000
- ✅ Database connection successful

## ✅ Verify It's Working

### Test Backend Health:
Open in browser or use curl:
```
http://localhost:5000/api/health
```

### Test Books API:
```
http://localhost:5000/api/books
```

## 🔧 If You See Errors:

### Database Connection Failed?
- ✅ Check MySQL is running
- ✅ Verify credentials in `backend/.env`
- ✅ Run `npm run init-db` again

### Port Already in Use?
- ✅ Change PORT in `backend/.env`
- ✅ Or stop the process using port 5000

### Still Having Issues?
See `TROUBLESHOOTING.md` for detailed help.






