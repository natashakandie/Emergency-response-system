# Emergency Response & Incident Management System (ERIMS)

This repository contains the ERIMS project built with Node.js, Express, EJS, MySQL, Socket.IO, and Leaflet.

## Project Structure

- `app.js` - Main Express server and Socket.IO setup
- `package.json` - Project dependencies and scripts
- `config/db.js` - MySQL connection pool
- `controllers/` - Controller logic for authentication, incidents, users, and notifications
- `models/` - Database query models
- `routes/` - Express route definitions
- `middleware/` - JWT authentication and role authorization
- `services/` - Notification and AI helper services
- `public/` - Static assets (CSS, JS, images)
- `views/` - EJS templates for layouts and user pages
- `sockets/` - Socket.IO event handling
- `database/erims.sql` - MySQL schema and sample data
- `documentation/` - Project documentation files

## Setup Instructions

1. Open this folder in VS Code.
2. Copy `.env.example` to `.env` and update your database credentials:
   ```bash
   copy .env.example .env
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create the MySQL database and tables:
   - Run the SQL script in `database/erims.sql` using your MySQL client.
5. Start the server:
   ```bash
   npm start
   ```
6. Open the app in your browser:
   ```
   http://localhost:3000
   ```

## Notes

- The server listens on `localhost:3000` by default.
- Use `npm run dev` if you want hot reload via `nodemon`.
- The project includes CSRF protection, JWT auth, and route-based access control.

## Default Users

The SQL seed includes sample users for Administrator, Dispatcher, Responder, and Citizen.

---

If you want, I can also add a full `documentation/README.md` with API and deployment details.
