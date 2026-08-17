c# Note Taking Web Application — Project Report

---

## Table of Contents

- [1. Introduction](#1-introduction)
  - [1.1 Background](#11-background)
  - [1.2 Problem Statement](#12-problem-statement)
  - [1.3 Objectives](#13-objectives)
  - [1.4 Scope and Limitations](#14-scope-and-limitations)
- [2. Tech Stack](#2-tech-stack)
- [3. Core Modules](#3-core-modules)
  - [3.1 Main UI Modules](#31-main-ui-modules)
    - [3.1.1 Authentication Module (Login & Register Pages)](#311-authentication-module-login--register-pages)
    - [3.1.2 Dashboard & Notes Management Module](#312-dashboard--notes-management-module)
    - [3.1.3 Search & Filter Module](#313-search--filter-module)
  - [3.2 Main API Endpoints](#32-main-api-endpoints)
- [4. Conclusion](#4-conclusion)
- [5. References](#5-references)

---

## 1. Introduction

### 1.1 Background
In today's fast-paced digital world, individuals constantly handle large amounts of information, ranging from daily task lists and study summaries to meeting notes and personal reminders. Traditional paper-based note-taking is prone to physical loss, damage, and inefficiency when searching for specific items. While modern digital devices offer default text applications, users frequently require a centralized, accessible, and secure platform to record, manage, and retrieve their thoughts seamlessly from any web browser without device constraints.

### 1.2 Problem Statement
Users face difficulties organizing and retrieving personal notes efficiently across multiple sessions and devices. Existing simplified desktop text editors lack user authentication and cloud synchronization, leaving data vulnerable to local system crashes or unauthorized access on shared computers. There is a need for a secure, responsive, full-stack web application that provides user authentication and real-time database persistence for personal notes.

### 1.3 Objectives
- To design and implement a full-stack web application for personal note management.
- To establish secure user authentication with password hashing using `bcrypt` and session persistence via MongoDB (`connect-mongo`).
- To enable complete CRUD (Create, Read, Update, Delete) functionality for notes linked strictly to individual user accounts.
- To provide a modern, responsive user interface built with React, Vite, and Tailwind CSS.
- To deploy and maintain a cloud database infrastructure using MongoDB Atlas.

### 1.4 Scope and Limitations
* **Scope**:
  - Secure user registration, authentication, and session-based login/logout.
  - Creating new notes with titles, content, categories, and timestamps.
  - Editing, updating, and deleting existing notes in real-time.
  - Instant text-based search and filtering across saved notes.
  - Fully responsive glassmorphism UI styled for desktop and mobile devices.

* **Limitations**:
  - Requires an active internet connection to synchronize with MongoDB Atlas.
  - Does not support real-time collaborative multi-user simultaneous editing on a single note.
  - Limited to text notes and simple file upload capabilities.

---

## 2. Tech Stack

| Layer | Technology Used | Reason for Choosing |
| :--- | :--- | :--- |
| **Frontend** | React.js (Vite) | Component-based architecture, fast state updates, and instant HMR development build times. |
| **Styling** | Tailwind CSS | Utility-first CSS framework enabling modern, responsive glassmorphism UI design. |
| **Backend** | Node.js + Express.js | High-performance asynchronous non-blocking I/O event-driven server runtime for REST APIs. |
| **Database** | MongoDB Atlas (Mongoose) | Flexible, scalable cloud JSON document database with intuitive schema modeling via Mongoose. |
| **Authentication** | `express-session` + `bcrypt` | Secure salted password hashing and server-side session store backed by MongoDB (`connect-mongo`). |
| **Version Control** | Git & GitHub | Distributed version control for source code tracking and collaboration. |
| **Development Tools** | VS Code & Nodemon | Modern code editor and live development server auto-reloading tool. |

---

## 3. Core Modules

### 3.1 Main UI Modules

#### 3.1.1 Authentication Module (Login & Register Pages)
- **Description**: Provides a user interface for new user registration and existing user login. Built with input validation, visual error alerts for invalid credentials, and session state management.
- **Key Features**: Email address formatting, password masked inputs, interactive toggle to switch between registration and login modes.

#### 3.1.2 Dashboard & Notes Management Module
- **Description**: The primary workspace after user login. Displays all notes owned by the logged-in user in a responsive grid layout.
- **Key Features**: 
  - **Create Note**: Modal form to enter title, content, and category tags.
  - **Edit Note**: Inline editing or modal update for existing note details.
  - **Delete Note**: One-click deletion with instantaneous database sync and UI updates.

#### 3.1.3 Search & Filter Module
- **Description**: Real-time filtering header enabling users to instantly query saved notes by keyword matching across titles and note body text.

---

### 3.2 Main API Endpoints

| Method | Endpoint | Description | Example Use |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/auth/register` | Registers a new user account with hashed password | Form submission on Sign Up page |
| **POST** | `/api/auth/login` | Authenticates user credentials and starts session | Form submission on Sign In page |
| **POST** | `/api/auth/logout` | Destroys active user session and clears cookies | Clicking 'Sign Out' button |
| **GET** | `/api/auth/me` | Fetches current logged-in user profile & auth status | App startup session verification |
| **GET** | `/api/notes` | Retrieves all notes belonging to authenticated user | Loading main notes grid view |
| **POST** | `/api/notes` | Creates a new note record in MongoDB | Submitting new note form |
| **PUT** | `/api/notes/:id` | Updates specific note fields by note ID | Submitting edit note form |
| **DELETE** | `/api/notes/:id` | Deletes specific note record from database | Clicking delete icon on a note |
| **GET** | `/api/health` | Server health check endpoint | System diagnostics |

---

## 4. Conclusion

The Note Taking Web Application was successfully designed, developed, and deployed locally with a cloud database infrastructure. By combining React.js and Vite on the frontend with Node.js, Express, and MongoDB Atlas on the backend, the system delivers a fast, responsive, and secure note-taking workspace. User passwords are safely encrypted using `bcrypt`, and user sessions are reliably stored in MongoDB Atlas via `connect-mongo`. 

Through this project, key concepts in full-stack web development were mastered, including REST API design, state management in React, CORS policy handling, Vite proxy configurations, and MongoDB cloud security configuration. Future enhancements may include rich-text markdown formatting, tag-based color coding, and offline local caching support.

---

## 5. References

1. **React Documentation**: [https://react.dev](https://react.dev)
2. **Vite Guide**: [https://vitejs.dev](https://vitejs.dev)
3. **Express.js API Reference**: [https://expressjs.com](https://expressjs.com)
4. **Mongoose Docs**: [https://mongoosejs.com](https://mongoosejs.com)
5. **MongoDB Atlas Documentation**: [https://www.mongodb.com/docs/atlas/](https://www.mongodb.com/docs/atlas/)
6. **Tailwind CSS Documentation**: [https://tailwindcss.com](https://tailwindcss.com)
