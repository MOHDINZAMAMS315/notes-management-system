# Notes Management System

A backend-only Notes Management System built using **Node.js, Express.js, and MongoDB**. This project provides RESTful APIs for managing personal notes securely.

## Features

- User Registration
- User Login
- Password Hashing using bcryptjs
- JWT-based Authentication
- Create Notes
- Get All Notes
- Get a Single Note
- Update Notes
- Delete Notes
- Search Notes
- Filter Notes by Category
- User-specific Note Management

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Postman

## Project Structure

```text
notes-management-system/
└── backend/
    ├── config/
    │   └── config.js
    ├── controllers/
    │   ├── authController.js
    │   └── notesController.js
    ├── middleware/
    │   └── authMiddleware.js
    ├── models/
    │   ├── model.js
    │   └── user.js
    ├── routes/
    │   ├── authRoutes.js
    │   └── notesRoutes.js
    ├── .env
    ├── .gitignore
    ├── package.json
    ├── package-lock.json
    └── server.js
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/MOHDINZAMAMS315/notes-management-system.git
```

### 2. Open the backend folder

```bash
cd notes-management-system/backend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 5. Start the server

```bash
npm run dev
```

The server will run at:

```text
http://localhost:5000
```

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register a user |
| POST | /api/auth/login | Login a user |

### Notes

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/notes | Create a note |
| GET | /api/notes | Get all notes |
| GET | /api/notes/:id | Get a single note |
| PUT | /api/notes/:id | Update a note |
| DELETE | /api/notes/:id | Delete a note |

### Search and Category Filter

```text
GET /api/notes?search=DBMS
GET /api/notes?category=Study
```

All note endpoints require a valid JWT Bearer token.

## Note Categories

- Personal
- Study
- Work
- Other

## Author

**Shubham Kumar**

GitHub: [MOHDINZAMAMS315](https://github.com/MOHDINZAMAMS315)
