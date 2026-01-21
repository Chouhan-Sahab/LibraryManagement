# 🚀 Quick Start Guide

## ⚠️ Prerequisites Required First!

Before running this project, you need:

1. **Node.js** (v14 or higher)
   - Download: https://nodejs.org/ (Get LTS version)
   - Install and **restart your terminal** after installation

2. **MySQL Server**
   - Download: https://dev.mysql.com/downloads/mysql/
   - Or use XAMPP: https://www.apachefriends.org/

## ✅ Verify Installation

After installing Node.js, verify:
```bash
node --version
npm --version
```

You should see version numbers.

## 🎯 Once Node.js is Installed

### Quick Setup (Windows):
```bash
setup.bat
```

### Quick Setup (Linux/Mac):
```bash
chmod +x setup.sh
./setup.sh
```

### Manual Setup:

#### 1️⃣ Database Setup (One Time Only)
```bash
cd backend
npm install
npm run init-db
```

#### 2️⃣ Start Backend (Terminal 1)
```bash
cd backend
npm start
```

Wait for: `🚀 Server is running on http://localhost:5000`

#### 3️⃣ Start Frontend (Terminal 2 - New Terminal Window)
```bash
cd frontend
npm install      # First time only
npm start
```

Wait for: Browser opens at `http://localhost:3000`

## ✅ Success!

If everything is set up correctly:
- ✅ Backend running on port 5000
- ✅ Frontend running on port 3000
- ✅ Database connected
- ✅ Browser showing the application

## 🔧 If You See Errors

1. **"node is not recognized"**
   → Install Node.js from https://nodejs.org/

2. **"Database connection failed"**
   → Check MySQL is running
   → Run `npm run init-db` in backend folder

3. **"Port already in use"**
   → Stop other applications using ports 3000 or 5000
   → Or change ports in .env files

## 📞 Need Help?

- Check `INSTALLATION_INSTRUCTIONS.md` for detailed setup
- Check `backend/TROUBLESHOOTING.md` for common issues
- Check `backend/START_HERE.md` for backend-specific help

---

**After installing Node.js, come back here and run the setup steps above!**
