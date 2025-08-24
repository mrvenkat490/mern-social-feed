# MERN Social Feed

A full-stack social feed application built with the MERN stack (MongoDB, Express, React, Node.js) featuring authentication with JWT cookies.

---

## Features

- User registration & login with HTTP-only cookies
- Protected routes (profile page)
- Persistent sessions
- Logout functionality
- Responsive React frontend

---

## Screenshots

**Login Page**  
![Login Page](./screenshots/login.png)

**Profile Page**  
![Profile Page](./screenshots/profile.png)

---

## Tech Stack

- **MongoDB** - NoSQL database
- **Express** - Node.js web framework
- **React** - Frontend library
- **Node.js** - Backend runtime
- **Axios** - HTTP requests
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **cookie-parser** - Handle HTTP-only cookies
- **cors** - Enable CORS for frontend-backend communication

---

## Setup Instructions

1. Clone the repository:

```bash
git clone https://github.com/mrvenkat490/mern-social-feed.git
cd mern-social-feed
Install backend dependencies:

bash
Copy
Edit
cd server
npm install
Install frontend dependencies:

bash
Copy
Edit
cd ../client
npm install
Create a .env file in server folder:

env
Copy
Edit
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
Start the backend server:

bash
Copy
Edit
cd server
npm run dev
Start the frontend:

bash
Copy
Edit
cd client
npm run dev
Open http://localhost:5173 in your browser.