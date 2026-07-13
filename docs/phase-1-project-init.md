# Phase 1: Project Initialization & Backend Setup

> **IMPORTANT**: Execute every step in order. Copy file contents EXACTLY. Run commands EXACTLY as shown.
> All paths are relative to `/Users/shivamkumar/Desktop/new`.

---

## Step 1.1: Initialize Git Repository

**Action**: Run command
```bash
cd /Users/shivamkumar/Desktop/new && git init
```

---

## Step 1.2: Create .gitignore

**Action**: Create file at `/Users/shivamkumar/Desktop/new/.gitignore`

```
# Dependencies
node_modules/

# Environment
.env

# Build output
dist/
.angular/

# IDE
.idea/
.vscode/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db

# Logs
*.log
npm-debug.log*
```

---

## Step 1.3: Create Backend Folder Structure

**Action**: Run command
```bash
cd /Users/shivamkumar/Desktop/new && mkdir -p backend/src/config backend/src/models backend/src/middleware backend/src/controllers backend/src/routes
```

---

## Step 1.4: Create backend/package.json

**Action**: Create file at `/Users/shivamkumar/Desktop/new/backend/package.json`

```json
{
  "name": "taskflow-backend",
  "version": "1.0.0",
  "description": "TaskFlow API - Node.js + Express + MongoDB",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "node --watch server.js"
  },
  "keywords": ["taskflow", "express", "mongodb", "api"],
  "author": "",
  "license": "ISC"
}
```

---

## Step 1.5: Install Backend Dependencies

**Action**: Run command
```bash
cd /Users/shivamkumar/Desktop/new/backend && npm install express cors dotenv mongoose jsonwebtoken bcryptjs mongodb-memory-server
```

> **Expected output**: Packages installed successfully. Ignore any `npm warn` about engines — they are harmless warnings.
> **If this command fails**: Check internet connection and retry. Do NOT proceed until packages are installed.

---

## Step 1.6: Create backend/.env

**Action**: Create file at `/Users/shivamkumar/Desktop/new/backend/.env`

```
PORT=5000
JWT_SECRET=taskflow_jwt_secret_key_2024_xK9mP2vL
MONGODB_URI=
```

> **Note**: `MONGODB_URI` is intentionally left empty. When empty, the app uses `mongodb-memory-server` (in-memory database, zero setup). To use MongoDB Atlas instead, paste a connection string here.

---

## Step 1.7: Create backend/src/config/db.js

**Action**: Create file at `/Users/shivamkumar/Desktop/new/backend/src/config/db.js`

```javascript
const mongoose = require('mongoose');

let mongoServer;

const connectDB = async () => {
  try {
    let uri = process.env.MONGODB_URI;

    if (!uri || uri.trim() === '') {
      const { MongoMemoryServer } = require('mongodb-memory-server');
      mongoServer = await MongoMemoryServer.create();
      uri = mongoServer.getUri();
      console.log('Using in-memory MongoDB for development');
    }

    await mongoose.connect(uri);
    console.log(`MongoDB connected: ${mongoose.connection.host}`);
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
```

---

## Step 1.8: Create backend/server.js

**Action**: Create file at `/Users/shivamkumar/Desktop/new/backend/server.js`

```javascript
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./src/config/db');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: 'http://localhost:4200',
  credentials: true
}));
app.use(express.json());

// Health check route
app.get('/', (req, res) => {
  res.json({ message: 'TaskFlow API is running', status: 'ok' });
});

// Routes — will be added in Phase 2
// app.use('/api/auth', require('./src/routes/authRoutes'));
// app.use('/api/tasks', require('./src/routes/taskRoutes'));

// Start server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}).catch((error) => {
  console.error('Failed to start server:', error.message);
  process.exit(1);
});
```

---

## Step 1.9: Verify Phase 1

**Action**: Run command
```bash
cd /Users/shivamkumar/Desktop/new/backend && timeout 10 node server.js || true
```

> **Expected output** (2 lines):
> ```
> Using in-memory MongoDB for development
> MongoDB connected: 127.0.0.1
> Server running on port 5000
> ```
> The `timeout 10` will stop the server after 10 seconds. If you see the 3 lines above, Phase 1 is SUCCESSFUL.
> If you see errors, fix them before proceeding.

---

## Step 1.10: Git Commit

**Action**: Run command
```bash
cd /Users/shivamkumar/Desktop/new && git add -A && git commit -m "feat: initialize project with Express server and MongoDB connection"
```

---

## Phase 1 Complete ✅

**Files created:**
- `.gitignore`
- `backend/package.json`
- `backend/package-lock.json` (auto-generated)
- `backend/node_modules/` (auto-generated)
- `backend/.env`
- `backend/server.js`
- `backend/src/config/db.js`

**Next**: Proceed to Phase 2 (`docs/phase-2-backend-api.md`)
