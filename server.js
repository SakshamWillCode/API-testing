require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const taskRoutes = require("./src/routes/taskRoutes");
const errorHandler = require("./src/middleware/errorHandler");

const app = express();

// Parse incoming JSON request bodies.
app.use(express.json());

// Simple welcome route.
app.get("/", (req, res) => {
  res.status(200).json({ message: "Task Management API is running." });
});

// Task API routes.
app.use("/api/tasks", taskRoutes);

// Handle unknown routes.
app.use((req, res) => {
  res.status(404).json({ message: "Route not found." });
});

// Global error handler must be registered after routes.
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;

async function startServer() {
  try {
    if (!MONGODB_URI) {
      throw new Error("MONGODB_URI is missing. Add it to your .env file.");
    }

    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB.");

    app.listen(PORT, () => {
      console.log(`Server is running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Could not start the server:", error.message);
    process.exit(1);
  }
}

startServer();