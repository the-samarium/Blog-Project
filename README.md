# BlogApp2 - Full Stack Blog Platform

A modern blog application built with React, Node.js, Express, and MongoDB.

## Features

- User Authentication (Login/Signup)
- Create and Publish Blog Posts
- Responsive Design
- Dynamic Home Page with Real-time Blog Display
- User Profiles and Author Attribution
- Blog Categories (Technology, Lifestyle, Travel, Food, Other)
- Draft and Publish Options

## Tech Stack

**Frontend:**
- React 18
- React Router
- Tailwind CSS
- Vite

**Backend:**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt for password hashing

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB
- Git

### Installation

1. Clone the repository
```bash
git clone https://github.com/the-samarium/Blog-Project.git
cd BlogApp2
```

2. Install Backend Dependencies
```bash
cd API
npm install
```

3. Install Frontend Dependencies
```bash
cd Blog
npm install
```

4. Start MongoDB (make sure MongoDB is running on your system)

5. Start the Backend Server
```bash
cd API
npm start
# Server runs on http://localhost:5000
```

6. Start the Frontend
```bash
cd Blog
npm run dev
# Frontend runs on http://localhost:5173
```

## Usage

1. **Register/Login** - Create an account or login with existing credentials
2. **Create Posts** - Click "Post" in the navbar when logged in
3. **View Blogs** - All published blogs appear on the home page
4. **Logout** - Click "Logout" to end your session

