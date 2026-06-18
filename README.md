# 📝 Notes App

A full-stack Notes Application built with the MERN stack that allows users to securely create, manage, and organize their personal notes.

## 🚀 Live Demo

Frontend: https://notes-mern-app-frontend.onrender.com/

---

## ✨ Features

### 🔐 Authentication
- User Registration
- User Login
- JWT-based Authentication
- Password Hashing using bcryptjs
- Protected Routes

### 📝 Notes Management
- Create Notes
- View All Personal Notes
- Edit Existing Notes
- Delete Notes
- Search Notes by title or description

### 👤 User-Specific Data
- Each user can only access their own notes
- Notes are linked to authenticated users
- Secure API endpoints with middleware authentication

### 🎨 Frontend
- Responsive UI built with React
- Clean and modern design using Tailwind CSS
- React Router navigation
- Modal-based note creation/editing
- Real-time search filtering

### ⚡ Backend
- RESTful API using Express.js
- MongoDB database with Mongoose
- JWT Authentication Middleware
- Secure password storage
- CRUD operations for notes

---

## 🛠️ Tech Stack

### Frontend
- React
- Vite
- Tailwind CSS
- Axios
- React Router

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- dotenv

---

## 📂 Project Structure

```
Notes/
├── Backend/
│   ├── Controller/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── index.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.jsx
│   └── vite.config.js
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone <your-repo-url>
cd Notes
```

### Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start backend server:

```bash
node index.js
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## 🔑 API Endpoints

### Authentication

| Method | Endpoint | Description |
|----------|----------|----------|
| POST | `/api/user` | Register User |
| POST | `/api/user/login` | Login User |

### Notes

| Method | Endpoint | Description |
|----------|----------|----------|
| GET | `/api/notes` | Get All Notes |
| POST | `/api/notes` | Create Note |
| PUT | `/api/notes/:id` | Update Note |
| DELETE | `/api/notes/:id` | Delete Note |
| GET | `/api/notes/:id` | Get Single Note |

> All Notes routes require JWT Authentication.

---

## 🔒 Security

- Passwords are hashed using bcryptjs.
- JWT tokens are used for authentication.
- Protected routes prevent unauthorized access.
- Users can only modify their own notes.

---

## 📸 Screenshots

### Home Page
![Home Page](./Images/Landing_Page.png)

### Sign Up Page
![Sign Up Page](./Images/Signup.png)

### Dashboard
![Dashboard](./Images/Dashboard.png)

### Create Note
![Create Note](./Images/Add_Note.png)

---

## 🌱 Future Improvements

- Dark Mode
- Note Categories/Tags
- Rich Text Editor
- Note Pinning
- Pagination
- Refresh Tokens
- Profile Management

---
## Deplyment
- Deployed on Render.com

## 👨‍💻 Author

Vivek Jaiswal

Built as a MERN Stack project to practice full-stack development, authentication, and CRUD operations.
