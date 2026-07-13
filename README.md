# TaskFlow — MEAN Stack Task Manager

A full-stack task management application built with **Angular**, **Node.js**, **Express**, and **MongoDB**.

![Tech Stack](https://img.shields.io/badge/Angular-21-red?style=flat-square&logo=angular)
![Tech Stack](https://img.shields.io/badge/Node.js-24-green?style=flat-square&logo=node.js)
![Tech Stack](https://img.shields.io/badge/MongoDB-InMemory-green?style=flat-square&logo=mongodb)
![Tech Stack](https://img.shields.io/badge/Express-4.x-blue?style=flat-square&logo=express)

---

## Features

- **Authentication**: JWT-based user registration and login
- **Full CRUD**: Create, Read, Update, Delete tasks
- **Task Management**: Organize tasks by status (To Do, In Progress, Done) and priority (Low, Medium, High)
- **Search & Filter**: Real-time search and filter tasks by status/priority
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Dark Theme**: Premium dark UI with glassmorphism effects and smooth animations
- **Due Date Tracking**: Set due dates and see overdue task highlights

---

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Frontend | Angular 21 | SPA with standalone components, signals, new control flow |
| Backend | Node.js + Express | REST API server |
| Database | MongoDB (Mongoose) | Data persistence via mongodb-memory-server (in-memory) |
| Auth | JWT + bcryptjs | Stateless authentication with password hashing |
| Styling | Custom CSS | Dark theme with CSS variables, animations, responsive grid |

---

## Setup Instructions

### Prerequisites

- **Node.js** v20 or higher
- **npm** v9 or higher
- **Git**

### 1. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file (or use the existing one):
```
PORT=5050
JWT_SECRET=taskflow_jwt_secret_key_2024_xK9mP2vL
MONGODB_URI=
```

> **Note**: Leave `MONGODB_URI` empty to use the built-in in-memory MongoDB (no external database needed). To use MongoDB Atlas, paste your connection string here.

Start the backend:
```bash
npm run dev
```

The API will be running at `http://localhost:5050`.

### 2. Setup Frontend

Open a **new terminal**:
```bash
cd frontend
npm install
npx ng serve
```

The app will be running at `http://localhost:4200`.

### 3. Use the App

1. Open `http://localhost:4200` in your browser
2. Click "Create one here" to register a new account
3. Fill in your name, email, and password
4. Start creating and managing tasks!

---

## API Endpoints

| Method | Endpoint | Auth Required | Description |
|--------|----------|:---:|-------------|
| POST | `/api/auth/register` | ❌ | Register a new user |
| POST | `/api/auth/login` | ❌ | Login and get JWT token |
| GET | `/api/auth/profile` | ✅ | Get current user profile |
| GET | `/api/tasks` | ✅ | Get all tasks for current user |
| GET | `/api/tasks/:id` | ✅ | Get a specific task |
| POST | `/api/tasks` | ✅ | Create a new task |
| PUT | `/api/tasks/:id` | ✅ | Update a task |
| DELETE | `/api/tasks/:id` | ✅ | Delete a task |

---

## Project Structure

```
├── backend/
│   ├── server.js              # Express entry point
│   ├── src/
│   │   ├── config/db.js       # MongoDB connection
│   │   ├── models/            # Mongoose schemas (User, Task)
│   │   ├── middleware/auth.js  # JWT verification
│   │   ├── controllers/       # Route handlers
│   │   └── routes/            # Express routers
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── core/          # Services, guards, interceptors
│   │   │   ├── features/      # Auth & task components
│   │   │   └── shared/        # Reusable components (navbar)
│   │   └── styles.css         # Global dark theme styles
│   └── package.json
│
└── README.md
```

---

## AI Tools Used

| Tool | How It Was Used |
|------|----------------|
| **Antigravity (Gemini-powered IDE agent)** | Project scaffolding, code generation, implementation planning |

### Where AI Helped

- **Project Architecture**: AI helped design the folder structure, tech stack decisions, and overall architecture
- **Boilerplate Code**: Generated Express server setup, Mongoose schemas, Angular services, and interceptors
- **CSS Styling**: Created the complete dark theme CSS with variables, animations, and responsive design
- **Component Templates**: Generated Angular component templates with proper data binding and event handling
- **Implementation Planning**: Created a phased execution plan with step-by-step instructions

### What I Implemented Myself

- **Business Logic Decisions**: Chose the Task Manager domain, defined the data models and their relationships
- **Design Decisions**: Chose color palette, UI layout, and interaction patterns
- **Testing & Debugging**: Manually tested all CRUD operations, authentication flow, and responsive behavior
- **Code Review**: Reviewed all AI-generated code for correctness and made adjustments where needed
- **Git Workflow**: Managed commits and repository setup

---

## Challenges Faced

1. **Node.js Version Compatibility**: Angular CLI latest version required a newer Node.js than what was installed. Resolved by pinning to Angular CLI v21 which is compatible.
2. **MongoDB Setup**: No local MongoDB installation available. Solved by using `mongodb-memory-server` for zero-config in-memory database.
3. **Angular File Naming**: Angular 21 changed default file naming conventions. Used `--file-name-style-guide=2016` flag for traditional naming.
4. **CORS Configuration**: Had to configure CORS on the backend to allow the Angular dev server (port 4200) to communicate with the Express API (port 5050).

---

## If I Had More Time

- **Real Database**: Connect to MongoDB Atlas for persistent storage across server restarts
- **User Profile Page**: Allow users to update their name, email, and password
- **Task Categories/Tags**: Add tagging system for better task organization
- **Drag & Drop**: Implement Kanban board with drag-and-drop between status columns
- **Email Notifications**: Send email reminders for upcoming due dates
- **Unit & E2E Tests**: Add comprehensive test coverage with Vitest and Cypress
- **Deployment**: Deploy to Vercel (frontend) and Railway/Render (backend)
- **Dark/Light Theme Toggle**: Add theme switching capability
- **Task Comments**: Allow adding comments/notes to tasks
- **Export**: Export tasks to CSV/PDF

---

## License

This project was built as an assignment submission.
