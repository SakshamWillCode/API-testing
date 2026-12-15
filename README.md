# Task Management REST API

A beginner-friendly REST API built with Node.js, Express, MongoDB, and Mongoose. It supports creating, reading, updating, deleting, and filtering tasks.

## Requirements

- Node.js and npm
- MongoDB Community Server running locally, or a MongoDB Atlas database
- VS Code (recommended)
- REST Client extension in VS Code (optional, for `api.http`)

## 1. Install the project

Open this folder in VS Code. In the terminal, run:

```bash
npm install
```

## 2. Configure the database

Create a copy of `.env.example` and rename the copy to `.env`.

For a local MongoDB installation, use:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/task_manager
NODE_ENV=development
```

For MongoDB Atlas, replace the URI with your own connection string from the Atlas dashboard. Do not share your real connection string or upload `.env` to GitHub.

## 3. Start the server

Development mode (automatically restarts after code changes):

```bash
npm run dev
```

Normal mode:

```bash
npm start
```

When the database connects successfully, the terminal displays a MongoDB connection message and the local server address: `http://localhost:3000`.

Open `http://localhost:3000` to check that the API is running.

## 4. Test the endpoints

Open `api.http` in VS Code. Install the REST Client extension if needed, then click **Send Request** above each request. For Postman, create requests using the same method, URL, and JSON bodies shown in `api.http`.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Read all tasks |
| GET | `/api/tasks?completed=true` | Filter completed tasks |
| GET | `/api/tasks/:id` | Read one task |
| PUT or PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

After creating a task, copy its `_id` from the response and replace `REPLACE_WITH_TASK_ID` in `api.http` (or the `@taskId` value).

## 5. Expected responses

- `201 Created`: task created successfully.
- `200 OK`: read or update completed successfully.
- `204 No Content`: task deleted successfully. The response body is empty.
- `400 Bad Request`: invalid JSON, invalid ID, missing title, or invalid field values.
- `404 Not Found`: task does not exist.
- `500 Internal Server Error`: unexpected server/database error.

## Project structure

```text
task-management-api/
├── src/
│   ├── middleware/
│   │   └── errorHandler.js
│   ├── models/
│   │   └── Task.js
│   └── routes/
│       └── taskRoutes.js
├── .env.example
├── .gitignore
├── api.http
├── package.json
├── README.md
└── server.js
```

## Notes

- Mongoose creates a unique MongoDB `_id` automatically. This is the task resource identifier.
- The schema enables automatic `createdAt` and `updatedAt` timestamps.
- The API uses JSON responses and does not include a frontend interface.
- This project is for educational use. Add authentication and authorization before using it for real users.
