# Library Management System - Complete DBMS Project

A complete full-stack library management system with **separate frontend and backend** folders that can be run independently.

## ⚠️ IMPORTANT: Install Prerequisites First!

**Before running this project, you need:**
1. **Node.js** - Download from https://nodejs.org/ (LTS version)
2. **MySQL Server** - Download from https://dev.mysql.com/downloads/mysql/

See `INSTALLATION_INSTRUCTIONS.md` for detailed setup guide.

## 📁 Project Structure

```
Library_menegments_system/
├── frontend/               # React Frontend (Runs separately)
│   ├── src/               # React source code
│   ├── public/            # Public assets
│   ├── package.json       # Frontend dependencies
│   └── README.md          # Frontend documentation
│
├── backend/              # Node.js Backend (Runs separately)
│   ├── config/           # Configuration files
│   ├── controllers/      # Request handlers
│   ├── routes/           # API routes
│   ├── services/         # Business logic
│   ├── sql/              # SQL scripts
│   ├── package.json      # Backend dependencies
│   ├── .env              # Database configuration
│   └── README.md         # Backend documentation
│
└── README.md             # This file
```

## 🚀 Quick Start Guide

### Prerequisites
- Node.js (v14 or higher)
- MySQL Server
- npm or yarn

---

## 🎨 Frontend Setup

The frontend is a **separate React application** in the `frontend/` folder.

### 1. Navigate to Frontend Folder
```bash
cd frontend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Frontend Server
```bash
npm start
```

The frontend will run on **http://localhost:3000**

📖 **Detailed Frontend Docs**: See `frontend/README.md`

---

## 🔧 Backend Setup

The backend is a **separate Node.js/Express server** in the `backend/` folder.

### 1. Navigate to Backend Folder
```bash
cd backend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Database
The `.env` file is already configured with:
- Host: `127.0.0.1`
- Port: `3306`
- User: `root`
- Password: `Chouhan@2006`
- Database: `library_management`

### 4. Initialize Database
```bash
npm run init-db
```

This creates the database, tables, and sample data.

### 5. Start Backend Server
```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

The backend will run on **http://localhost:5000**

📖 **Detailed Backend Docs**: See `backend/README.md`

---

## 🔌 How They Connect

Even though they're in **separate folders** and **run separately**, they connect via HTTP:

```
┌─────────────────────────┐
│   Frontend              │
│   (Port 3000)           │
│   frontend/ folder      │
└───────────┬─────────────┘
            │ HTTP REST API
            │ http://localhost:5000/api
            ▼
┌─────────────────────────┐
│   Backend               │
│   (Port 5000)           │
│   backend/ folder       │
└───────────┬─────────────┘
            │ MySQL Queries
            │ 127.0.0.1:3306
            ▼
┌─────────────────────────┐
│   MySQL Database        │
│   library_management    │
└─────────────────────────┘
```

### Connection Details:
- **Frontend** → **Backend**: HTTP requests to `http://localhost:5000/api`
- **Backend** → **Database**: MySQL connection to `127.0.0.1:3306`

---

## 🏃 Running the Complete System

### Terminal 1 - Backend:
```bash
cd backend
npm install          # First time only
npm run init-db      # First time only
npm start            # Or: npm run dev
```

### Terminal 2 - Frontend:
```bash
cd frontend
npm install          # First time only
npm start
```

### Browser:
Open **http://localhost:3000**

---

## ✅ Features

### Frontend
- ✅ Modern, responsive UI
- ✅ Book listing with search and filter
- ✅ Add, edit, delete books
- ✅ Toggle book status
- ✅ Real-time API integration

### Backend
- ✅ RESTful API endpoints
- ✅ MySQL database integration
- ✅ CRUD operations
- ✅ Search and filter
- ✅ Error handling

### Database
- ✅ Books table with full schema
- ✅ Indexes for performance
- ✅ Sample data included

---

## 📋 API Endpoints

- `GET /api/books` - List all books
- `POST /api/books` - Create new book
- `PUT /api/books/:id` - Update book
- `DELETE /api/books/:id` - Delete book
- `PATCH /api/books/:id/status` - Toggle status

---

## 🔧 Configuration

### Frontend Configuration
Optional: Create `frontend/.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
PORT=3000
```

### Backend Configuration
Edit `backend/.env`:
```env
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=Chouhan@2006
DB_NAME=library_management
PORT=5000
FRONTEND_URL=http://localhost:3000
```

---

## 🐛 Troubleshooting

### Frontend can't connect to backend:
1. ✅ Ensure backend is running on port 5000
2. ✅ Check browser console for errors
3. ✅ Verify backend health: `curl http://localhost:5000/api/health`

### Backend can't connect to database:
1. ✅ Verify MySQL server is running
2. ✅ Check credentials in `backend/.env`
3. ✅ Run `npm run init-db` to create database

### Port conflicts:
- Frontend: Change `PORT` in `frontend/.env`
- Backend: Change `PORT` in `backend/.env`

---

## 📚 Documentation

- **Frontend**: See `frontend/README.md` for detailed frontend documentation
- **Backend**: See `backend/README.md` for detailed backend documentation

---

## 🎉 You're All Set!

Both frontend and backend are now **completely separate** but **fully connected**. You can:

- ✅ Run them independently
- ✅ Develop them separately
- ✅ Deploy them separately
- ✅ They still communicate seamlessly!

Happy coding! 🚀
