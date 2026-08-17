# Starlight Notes — Full-Stack React & Node Note Taking Application

A modern, aesthetic full-stack note-taking application built with **React**, **Vite**, **Express**, **MongoDB**, **Tailwind CSS**, and **Framer Motion**.

---

## 🌟 Key Features

- 🔐 **Session Authentication**: Secure user registration and login using `express-session`, `connect-mongo`, and `bcrypt` password hashing.
- 📌 **Pinned Notes**: Keep important notes pinned to the top of your workspace.
- 🏷️ **Tag Organization & Filtering**: Add tags to notes and filter dynamically with tag chip buttons.
- 🔍 **Real-Time Search**: Search through note titles and contents instantly.
- 📎 **File Attachment Support**: Attach images or document files (PDF, TXT, DOCX) to notes using `multer`.
- 👁️ **Full Note View & Edit Drawer**: View note details, edit inline with pre-filled inputs, or delete with confirmation modals.
- 🌙 **Dark & Light Mode**: Seamless theme switching with custom glassmorphism styling.
- ✨ **Smooth Animations**: Interactive UI powered by Framer Motion & Lucide icons.

---

## 📁 Project Structure

```
note-taking-app/
├── server/                 # Node.js + Express Backend
│   ├── config/             # Database connection setup
│   ├── controllers/        # Auth & Note controller logic
│   ├── middleware/         # Auth requireAuth & Multer upload middleware
│   ├── models/             # Mongoose User & Note schemas
│   ├── routes/             # API routes (/api/auth & /api/notes)
│   ├── uploads/            # Uploaded file attachments storage
│   ├── .env                # Server environment variables
│   ├── package.json
│   └── server.js           # Main Express server entrypoint
│
└── client/                 # React + Vite Frontend
    ├── src/
    │   ├── components/     # Navbar, SearchBar, NoteCard, NoteModal, etc.
    │   ├── context/        # AuthContext & Theme state provider
    │   ├── pages/          # Login, Signup, & Dashboard screens
    │   ├── services/       # API fetch service with credentials support
    │   ├── App.jsx         # React Router & protected route routing
    │   └── main.jsx        # App entry point
    ├── index.html
    ├── tailwind.config.js
    ├── vite.config.js
    └── package.json
```

---

## 🚀 How to Run Locally

### 1. Backend Setup (`/server`)
```bash
cd server
npm install
npm run dev
```
*Make sure MongoDB is running locally on `mongodb://127.0.0.1:27017/note_taking_app` or update `MONGO_URI` in `server/.env`.*

### 2. Frontend Setup (`/client`)
```bash
cd client
npm install
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🛠️ VS Code Deployment Guide
Refer to [walkthrough.md](file:///C:/Users/N%20I%20T%20R%20O/.gemini/antigravity/brain/e0ab2f23-408f-4680-a90f-cf5c6ae8f40c/walkthrough.md) for step-by-step instructions on deploying MongoDB Atlas, Render/Railway, and Vercel/Netlify using VS Code extensions and Git CLI.
