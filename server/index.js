import express from "express";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend is running...");
});

// Example API Route
app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello from Express API!" });
});

// Server
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
