# Troubleshooting Guide

## Common Issues and Solutions

### 1. "Failed to load books" Error

**Problem**: Frontend shows error message about backend not running.

**Solutions**:
- ✅ Check if backend server is running on port 5000
- ✅ Verify database is initialized: `npm run init-db`
- ✅ Check database connection in `backend/.env`
- ✅ Test backend health: `curl http://localhost:5000/api/health`

### 2. Database Connection Failed

**Problem**: Backend can't connect to MySQL.

**Solutions**:
- ✅ Verify MySQL server is running
- ✅ Check credentials in `backend/.env`:
  ```
  DB_HOST=127.0.0.1
  DB_PORT=3306
  DB_USER=root
  DB_PASSWORD=Chouhan@2006
  DB_NAME=library_management
  ```
- ✅ Run database initialization: `npm run init-db`
- ✅ Test MySQL connection manually:
  ```bash
  mysql -u root -p -h 127.0.0.1 -P 3306
  ```

### 3. Database Does Not Exist

**Problem**: Error message about database not existing.

**Solution**:
```bash
cd backend
npm run init-db
```

This will:
- Create the `library_management` database
- Create all necessary tables
- Insert sample data

### 4. Table Does Not Exist

**Problem**: Error about books table not existing.

**Solution**:
```bash
cd backend
npm run init-db
```

This will create all tables including the `books` table.

### 5. Port Already in Use

**Problem**: Error about port 5000 being in use.

**Solutions**:
- Stop the process using port 5000
- Or change PORT in `backend/.env`:
  ```
  PORT=5001
  ```
- Update frontend `.env` to match new port:
  ```
  REACT_APP_API_URL=http://localhost:5001/api
  ```

### 6. CORS Errors

**Problem**: Browser console shows CORS errors.

**Solutions**:
- ✅ Ensure `FRONTEND_URL` in `backend/.env` matches frontend URL
- ✅ Default is `http://localhost:3000`
- ✅ Restart backend after changing `.env`

### 7. Cannot Find Module

**Problem**: Error about missing node_modules.

**Solution**:
```bash
cd backend
npm install
```

### 8. Empty Book List

**Problem**: Frontend shows "No books found" even after setup.

**Solutions**:
- ✅ Check if database has books: `npm run init-db` inserts sample data
- ✅ Verify backend is running and connected to database
- ✅ Check browser console for errors
- ✅ Test API directly: `curl http://localhost:5000/api/books`

## Quick Fix Checklist

1. ✅ Backend running? Check `http://localhost:5000/api/health`
2. ✅ Database initialized? Run `npm run init-db` in backend folder
3. ✅ Database connected? Check backend console for connection message
4. ✅ Frontend running? Check `http://localhost:3000`
5. ✅ CORS configured? Check `backend/.env` for `FRONTEND_URL`

## Test Commands

```bash
# Test backend health
curl http://localhost:5000/api/health

# Test books API
curl http://localhost:5000/api/books

# Test MySQL connection
mysql -u root -p -h 127.0.0.1 -P 3306
```

## Still Having Issues?

1. Check backend console for error messages
2. Check browser console (F12) for frontend errors
3. Verify all environment variables are set correctly
4. Ensure MySQL server is running
5. Try restarting both frontend and backend servers






