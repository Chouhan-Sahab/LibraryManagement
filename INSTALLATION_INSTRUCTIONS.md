# 🚀 Installation Instructions

## Prerequisites: Install Node.js First!

You need to install **Node.js** before running this project.

## 📥 Install Node.js

### Option 1: Official Website (Recommended)
1. Go to: https://nodejs.org/
2. Download the **LTS (Long Term Support)** version
3. Run the installer
4. Follow the installation wizard
5. **Restart your terminal/PowerShell** after installation

### Option 2: Using Chocolatey (Windows)
```powershell
choco install nodejs-lts
```

### Option 3: Using winget (Windows 10/11)
```powershell
winget install OpenJS.NodeJS.LTS
```

## ✅ Verify Installation

After installing, verify it worked:
```bash
node --version
npm --version
```

You should see version numbers (e.g., v18.17.0, 9.6.7)

## 🔧 After Installing Node.js

### 1. Install MySQL (if not already installed)
- Download from: https://dev.mysql.com/downloads/mysql/
- Or use XAMPP which includes MySQL: https://www.apachefriends.org/

### 2. Run the Project Setup

**Windows:**
```bash
setup.bat
```

**Linux/Mac:**
```bash
chmod +x setup.sh
./setup.sh
```

**Or Manual Setup:**

#### Step 1: Initialize Database
```bash
cd backend
npm install
npm run init-db
```

#### Step 2: Start Backend (Terminal 1)
```bash
cd backend
npm start
```

#### Step 3: Start Frontend (Terminal 2 - New Terminal)
```bash
cd frontend
npm install
npm start
```

#### Step 4: Open Browser
Go to: **http://localhost:3000**

## 📋 Complete Checklist

- [ ] Node.js installed
- [ ] MySQL installed and running
- [ ] Backend dependencies installed (`npm install` in backend folder)
- [ ] Database initialized (`npm run init-db` in backend folder)
- [ ] Frontend dependencies installed (`npm install` in frontend folder)
- [ ] Backend server running (port 5000)
- [ ] Frontend server running (port 3000)
- [ ] Browser opened at http://localhost:3000

## ❓ Troubleshooting

### "node is not recognized"
- **Solution**: Node.js is not installed or not in PATH
- Install Node.js from https://nodejs.org/
- Restart terminal after installation

### "npm is not recognized"
- **Solution**: npm comes with Node.js, reinstall Node.js

### Port already in use
- **Backend (5000)**: Change PORT in `backend/.env`
- **Frontend (3000)**: Create `frontend/.env` with `PORT=3001`

### MySQL connection failed
- Check MySQL is running
- Verify credentials in `backend/.env`
- Test connection: `mysql -u root -p`

## 🎉 Once Everything is Installed

After installing Node.js and MySQL:
1. Run `setup.bat` (Windows) or `./setup.sh` (Linux/Mac)
2. Or follow the manual setup steps above
3. Open http://localhost:3000

---

**Note**: The project requires Node.js v14 or higher. Make sure to download the LTS version from the official website.



