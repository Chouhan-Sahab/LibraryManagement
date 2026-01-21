# Library Management System - Setup Guide

## ✅ Connection Details Configured

Your MySQL connection details have been set up:

- **Host**: 127.0.0.1
- **Port**: 3306
- **User**: root
- **Database**: library_management

## 🔧 Final Setup Steps

### Step 1: Add Your MySQL Password

1. Open `backend/.env` file
2. Add your MySQL root password:
   ```
   DB_PASSWORD=your_mysql_password_here
   ```

### Step 2: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 3: Initialize the Database

This will create the database, tables, and insert sample data:

```bash
npm run init-db
```

You should see:
- ✅ Connected to MySQL server
- ✅ Database 'library_management' created or already exists
- ✅ Database schema created successfully
- ✅ Sample data inserted

### Step 4: Start the Backend Server

```bash
npm start
```

Or for development (with auto-reload):
```bash
npm run dev
```

You should see:
- 🚀 Server is running on http://localhost:5000
- ✅ Connected to MySQL database

### Step 5: Install Frontend Dependencies

Open a new terminal and go to the project root:

```bash
npm install
```

### Step 6: Start the Frontend

```bash
npm start
```

The React app will open at `http://localhost:3000`

## 🌐 How Everything Connects

```
┌─────────────────┐
│   React App     │  http://localhost:3000
│   (Frontend)    │
└────────┬────────┘
         │ HTTP Requests
         │ (REST API)
         ▼
┌─────────────────┐
│  Express Server │  http://localhost:5000
│   (Backend)     │
└────────┬────────┘
         │ MySQL Queries
         │
         ▼
┌─────────────────┐
│  MySQL Database │  127.0.0.1:3306
│ library_management│
└─────────────────┘
```

### Connection Flow:

1. **Frontend → Backend**: 
   - React app makes API calls to `http://localhost:5000/api`
   - CORS is enabled to allow requests from frontend

2. **Backend → Database**:
   - Express server connects to MySQL using credentials from `.env`
   - Connection pool manages database connections efficiently

3. **API Endpoints**:
   - `GET /api/books` - Fetch all books
   - `POST /api/books` - Create new book
   - `PUT /api/books/:id` - Update book
   - `DELETE /api/books/:id` - Delete book
   - `PATCH /api/books/:id/status` - Toggle status

## 🧪 Testing the Connection

### Test Backend API:
```bash
# Check if server is running
curl http://localhost:5000/api/health

# Get all books
curl http://localhost:5000/api/books
```

### Test Database Connection:
```bash
cd backend
npm run init-db
```

If you see errors:
- Check MySQL server is running
- Verify password in `backend/.env` is correct
- Ensure MySQL is accessible at 127.0.0.1:3306

## 📝 Troubleshooting

### Backend won't connect to database:
- ✅ Check MySQL server is running
- ✅ Verify password in `backend/.env`
- ✅ Test connection: `mysql -u root -p -h 127.0.0.1 -P 3306`

### Frontend can't reach backend:
- ✅ Ensure backend is running on port 5000
- ✅ Check browser console for CORS errors
- ✅ Verify `FRONTEND_URL` in `backend/.env`

### Database initialization fails:
- ✅ Make sure MySQL server is running
- ✅ Check user permissions (root should have all privileges)
- ✅ Verify port 3306 is correct

## 🎉 You're Ready!

Once all steps are completed:
1. Backend running on port 5000 ✅
2. Frontend running on port 3000 ✅
3. Database connected ✅
4. Open http://localhost:3000 in your browser!

The system is now fully connected and ready to use!






