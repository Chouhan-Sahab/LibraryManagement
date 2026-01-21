# Library Management System - Backend API

A RESTful API backend for the Library Management System built with Node.js, Express, and MySQL.

## Features

- ✅ RESTful API endpoints for book management
- ✅ MySQL database integration
- ✅ Search and filter functionality
- ✅ CRUD operations for books
- ✅ Status management (Available/Borrowed)
- ✅ Error handling and validation
- ✅ CORS enabled for frontend integration

## Tech Stack

- Node.js
- Express.js
- MySQL2 (MySQL driver)
- CORS
- dotenv (Environment variables)

## Prerequisites

- Node.js (v14 or higher)
- MySQL Server running
- Frontend server (see frontend README)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Configure your database:
   - Open `.env` file
   - Update the database credentials:
     ```
     DB_HOST=127.0.0.1
     DB_PORT=3306
     DB_USER=root
     DB_PASSWORD=Chouhan@2006
     DB_NAME=library_management
     ```

3. Initialize the database:
```bash
npm run init-db
```

This will:
- Create the database if it doesn't exist
- Create all necessary tables
- Insert sample data

## Running the Backend

### Development Mode (with auto-reload):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

The server will run on `http://localhost:5000` by default.

## Project Structure

```
backend/
├── config/
│   └── database.js          # Database connection configuration
├── controllers/
│   └── bookController.js    # Book request handlers
├── routes/
│   └── bookRoutes.js        # Book API routes
├── services/
│   └── bookService.js       # Business logic layer
├── scripts/
│   └── initDatabase.js      # Database initialization script
├── sql/
│   ├── schema.sql           # Database schema
│   └── sampleData.sql       # Sample data
├── server.js                # Main server file
├── package.json
├── .env                     # Environment variables
└── README.md
```

## API Endpoints

### Books

- `GET /api/books` - Get all books
  - Query params: `?status=available|borrowed&search=keyword`
  
- `GET /api/books/:id` - Get book by ID

- `GET /api/books/search/:query` - Search books

- `POST /api/books` - Create a new book
  - Body: `{ title, author, isbn, category, status?, publishedYear? }`

- `PUT /api/books/:id` - Update a book
  - Body: `{ title, author, isbn, category, status?, publishedYear? }`

- `DELETE /api/books/:id` - Delete a book

- `PATCH /api/books/:id/status` - Toggle book status

### Health Check

- `GET /api/health` - Check API status

## Request/Response Examples

### Create Book
```json
POST /api/books
{
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "isbn": "978-0-7432-7356-5",
  "category": "Fiction",
  "status": "available",
  "publishedYear": 1925
}
```

### Response
```json
{
  "success": true,
  "message": "Book created successfully",
  "data": {
    "id": 1,
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "isbn": "978-0-7432-7356-5",
    "category": "Fiction",
    "status": "available",
    "published_year": 1925,
    "created_at": "2024-01-01T00:00:00.000Z",
    "updated_at": "2024-01-01T00:00:00.000Z"
  }
}
```

## Database Schema

### Books Table
- `id` (INT, Primary Key, Auto Increment)
- `title` (VARCHAR(255), Not Null)
- `author` (VARCHAR(255), Not Null)
- `isbn` (VARCHAR(50), Unique)
- `category` (VARCHAR(100), Not Null)
- `status` (ENUM: 'available', 'borrowed')
- `published_year` (INT, Nullable)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

## Environment Variables

The `.env` file contains:
```env
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=Chouhan@2006
DB_NAME=library_management

PORT=5000
NODE_ENV=development

FRONTEND_URL=http://localhost:3000
```

## Error Handling

The API returns appropriate HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors)
- `404` - Not Found
- `500` - Internal Server Error

Error response format:
```json
{
  "success": false,
  "message": "Error message"
}
```

## Connection to Frontend

The backend is configured to accept requests from the frontend running on `http://localhost:3000` via CORS.

**Important**: Make sure the frontend is running on the correct port, or update `FRONTEND_URL` in `.env` file!

## Troubleshooting

### Database Connection Issues
- Verify MySQL server is running
- Check database credentials in `.env`
- Ensure the database exists or run `npm run init-db`

### Port Already in Use
- Change the `PORT` in `.env` file
- Or stop the process using port 5000

### CORS Issues
- Ensure `FRONTEND_URL` in `.env` matches your React app URL
- Default is `http://localhost:3000`

### Database Initialization Fails
- Make sure MySQL server is running
- Check user permissions (root should have all privileges)
- Verify port 3306 is correct
- Check password in `.env` file

## Testing

### Test Backend API:
```bash
# Health check
curl http://localhost:5000/api/health

# Get all books
curl http://localhost:5000/api/books
```

## Next Steps

- Add authentication and authorization
- Implement borrowing history
- Add pagination for book listings
- Add advanced search filters
- Implement file uploads for book covers

## License

This project is part of a library management system development.
