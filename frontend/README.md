# Library Management System - Frontend

A modern, responsive React.js frontend for the Library Management System.

## Features

- ✅ **Book Management**: Add, edit, and delete books
- ✅ **Search & Filter**: Search books by title, author, or ISBN
- ✅ **Status Management**: Track book availability (Available/Borrowed)
- ✅ **Modern UI**: Beautiful, responsive design with gradient themes
- ✅ **Real-time Updates**: Connected to backend API
- ✅ **Error Handling**: User-friendly error messages and loading states

## Tech Stack

- React 18.2.0
- React Router DOM 6.30.1
- CSS3 (Modern styling with gradients and animations)

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Backend server running (see backend README)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Configure API endpoint (optional):
Create a `.env` file in the frontend folder:
```env
REACT_APP_API_URL=http://localhost:5000/api
```
Default is `http://localhost:5000/api`

## Running the Frontend

### Development Mode:
```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

### Production Build:
```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Project Structure

```
frontend/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── components/         # React components
│   │   ├── Header.js/css   # App header
│   │   ├── BookList.js/css # Book listing
│   │   ├── BookForm.js/css # Add/Edit form
│   │   └── SearchBar.js/css # Search and filter
│   ├── services/
│   │   └── api.js          # API service layer
│   ├── App.js              # Main app component
│   ├── App.css             # Main styles
│   ├── index.js            # Entry point
│   └── index.css           # Global styles
├── package.json
└── README.md
```

## Usage

### Adding a Book
1. Click the "+ Add New Book" button
2. Fill in the required fields (Title, Author, ISBN, Category)
3. Optionally add published year and set status
4. Click "Add Book"

### Editing a Book
1. Click the "Edit" button on any book card
2. Modify the book information
3. Click "Update Book"

### Searching Books
Use the search bar to find books by:
- Book title
- Author name
- ISBN number

### Filtering Books
Use the status filter dropdown to show:
- All books
- Available books only
- Borrowed books only

### Managing Book Status
Click "Mark Borrowed" or "Mark Available" to toggle a book's status directly from the book card.

## Connection to Backend

The frontend connects to the backend API running on `http://localhost:5000` by default.

**Important**: Make sure the backend server is running before starting the frontend!

To check if backend is running:
```bash
curl http://localhost:5000/api/health
```

## API Endpoints Used

- `GET /api/books` - Fetch all books
- `GET /api/books?status=available&search=keyword` - Filter and search
- `POST /api/books` - Create new book
- `PUT /api/books/:id` - Update book
- `DELETE /api/books/:id` - Delete book
- `PATCH /api/books/:id/status` - Toggle status

## Troubleshooting

### Frontend can't connect to backend:
- ✅ Ensure backend is running on port 5000
- ✅ Check browser console for CORS errors
- ✅ Verify `REACT_APP_API_URL` in `.env` file (if using custom URL)
- ✅ Check that `FRONTEND_URL` in backend `.env` matches frontend URL

### Port 3000 already in use:
- Change the port by creating `.env` file:
```env
PORT=3001
```

### Build errors:
- Clear node_modules and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

## Development

The app uses React hot-reload, so changes will automatically refresh in the browser.

## License

This project is part of a library management system development.






