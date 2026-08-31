const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const app = express();
const authRoutes = require("./routes/authRoutes");
const menuRoutes=require("./routes/menuRoutes");
const messageRoutes = require("./routes/messageRoutes");
const analyticsRoutes =require("./routes/analyticsRoutes");

// ========================================
// MIDDLEWARE
// ========================================

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);

app.use(express.json());

app.use(
  express.urlencoded({
    extended: true,
  })
);

app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/menu", menuRoutes);
app.use("/api/messages", messageRoutes);
app.use(
  "/api/analytics",
  analyticsRoutes
);

// ========================================
// HEALTH CHECK
// ========================================

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Wude Coffee API is running ☕",
  });
});


// ========================================
// API ROUTES
// ========================================

// We'll add these as we build the backend.
//
// app.use("/api/auth", require("./routes/authRoutes"));
// app.use("/api/menu", require("./routes/menuRoutes"));
// app.use("/api/messages", require("./routes/messageRoutes"));
// app.use("/api/analytics", require("./routes/analyticsRoutes"));


// ========================================
// 404 HANDLER
// ========================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});


// ========================================
// ERROR HANDLER
// ========================================

app.use((err, req, res, next) => {
  console.error(err.stack);

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Internal server error",
  });
});


module.exports = app;