# TaskFlow API Reference

Base URL: `http://localhost:5000`

---

## Authentication

All protected endpoints require a `Bearer` token in the `Authorization` header:
```
Authorization: Bearer <jwt_token>
```

---

## Auth Endpoints

### POST /api/auth/register

Register a new user account.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Success Response (201):**
```json
{
  "message": "Registration successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "6789abc...",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Error Responses:**
- `400` — Missing fields or user already exists
- `500` — Server error

---

### POST /api/auth/login

Login with existing credentials.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Success Response (200):**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "6789abc...",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Error Responses:**
- `400` — Invalid credentials or missing fields
- `500` — Server error

---

### GET /api/auth/profile 🔒

Get the current authenticated user's profile.

**Success Response (200):**
```json
{
  "user": {
    "id": "6789abc...",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

---

## Task Endpoints (All require authentication 🔒)

### GET /api/tasks

Get all tasks for the authenticated user, sorted by creation date (newest first).

**Success Response (200):**
```json
[
  {
    "_id": "6789def...",
    "title": "Complete project",
    "description": "Finish the MEAN stack assignment",
    "status": "in-progress",
    "priority": "high",
    "dueDate": "2024-12-31T00:00:00.000Z",
    "userId": "6789abc...",
    "createdAt": "2024-12-15T10:30:00.000Z",
    "updatedAt": "2024-12-15T10:30:00.000Z"
  }
]
```

---

### GET /api/tasks/:id

Get a single task by its ID.

**Success Response (200):** Single task object (same schema as above)

**Error Responses:**
- `404` — Task not found
- `400` — Invalid task ID format

---

### POST /api/tasks

Create a new task.

**Request Body:**
```json
{
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "status": "todo",
  "priority": "medium",
  "dueDate": "2024-12-20"
}
```

| Field | Type | Required | Default | Allowed Values |
|-------|------|----------|---------|----------------|
| title | string | Yes | — | Max 100 chars |
| description | string | No | "" | Max 500 chars |
| status | string | No | "todo" | "todo", "in-progress", "done" |
| priority | string | No | "medium" | "low", "medium", "high" |
| dueDate | string/null | No | null | ISO date string |

**Success Response (201):** Created task object

---

### PUT /api/tasks/:id

Update an existing task. Only include fields you want to change.

**Request Body** (partial update supported):
```json
{
  "status": "done",
  "priority": "low"
}
```

**Success Response (200):** Updated task object

**Error Responses:**
- `404` — Task not found
- `400` — Invalid task ID format

---

### DELETE /api/tasks/:id

Delete a task.

**Success Response (200):**
```json
{
  "message": "Task deleted successfully"
}
```

**Error Responses:**
- `404` — Task not found
- `400` — Invalid task ID format

---

## Data Models

### User
```
{
  name:      String (required, min 2 chars)
  email:     String (required, unique, lowercase)
  password:  String (required, min 6 chars, stored as bcrypt hash)
  createdAt: Date (auto)
  updatedAt: Date (auto)
}
```

### Task
```
{
  title:       String (required, max 100 chars)
  description: String (default "", max 500 chars)
  status:      Enum ["todo", "in-progress", "done"] (default "todo")
  priority:    Enum ["low", "medium", "high"] (default "medium")
  dueDate:     Date (default null)
  userId:      ObjectId (ref: User, required)
  createdAt:   Date (auto)
  updatedAt:   Date (auto)
}
```

---

## Error Response Format

All error responses follow this format:
```json
{
  "message": "Human-readable error description"
}
```

## Authentication Errors
- `401` — No token provided, token expired, or token invalid
