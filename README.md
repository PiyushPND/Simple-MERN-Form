# Simple MERN Form

A beginner-friendly full-stack form application built with the **MERN stack**. Users can enter their name, age, and password through a React interface. The Express backend processes submissions, hashes passwords with bcrypt, and saves records to MongoDB.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | React, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Password hashing | bcrypt |
| Cross-origin requests | CORS |

## Features

- Controlled React form for name, age, and password
- Client-side required fields and minimum age input constraint
- Form submission to an Express API using `fetch`
- Password hashing on the server before database storage
- MongoDB persistence through Mongoose
- Success and error feedback after submission

> **Learning project:** This is a form submission example, not a complete authentication system. It does not implement login, sessions, or authorization. For production use, add comprehensive server-side validation, rate limiting, and other security controls.

## Project Structure

```text
Simple-MERN-Form/
├── backend/
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   └── App.css
│   ├── package.json
│   └── vite.config.js
└── .gitignore
```

## Prerequisites

- Node.js and npm
- MongoDB running locally (or a configured MongoDB connection)

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/PiyushPND/Simple-MERN-Form.git
cd Simple-MERN-Form
```

### 2. Start the backend

Open a terminal:

```bash
cd backend
npm install
node server.js
```

The backend is configured to listen on **http://localhost:5000**. The example local MongoDB connection is **mongodb://localhost:27017/userdatabase**. Ensure MongoDB is running before submitting the form.

### 3. Start the frontend

Open a second terminal from the repository root:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL shown by Vite in your terminal (commonly **http://localhost:5173**).

## How It Works

1. A user enters a name, age, and password in the React form.
2. React sends a JSON `POST` request to the Express backend.
3. The backend hashes the submitted password using bcrypt.
4. Mongoose saves the record to MongoDB.
5. The frontend displays a submission result.

### API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/` | Submit a new user record |

Example request body:

```json
{
  "name": "Example User",
  "age": 21,
  "password": "example-password"
}
```

The password should be stored as a **bcrypt hash**, not as plaintext. Never return password hashes in API responses.

### Database

- **Database:** `userdatabase`
- **Collection:** `Users`
- **Fields:** `name`, `age`, `password` (hashed)

These names reflect the local backend configuration used for this project. Update them if your own configuration differs.

## Security Notes

- Do not commit `.env` files, secrets, or `node_modules` to Git.
- Hash passwords on the backend, never in place of backend validation.
- Do not return stored password hashes to the browser.
- Use appropriate input validation, HTTPS, and request rate limiting before deploying publicly.

## Author

**Piyush**  
GitHub: [@PiyushPND](https://github.com/PiyushPND)

## Project Status

Educational MERN stack project focused on form handling, API requests, database persistence, and password hashing.
