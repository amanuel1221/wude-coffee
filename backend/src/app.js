const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const app = express();
const authRoutes = require("./routes/authRoutes");
const menuRoutes=require("./routes/menuRoutes");
const messageRoutes = require("./routes/messageRoutes");
const analyticsRoutes =require("./routes/analyticsRoutes");
const reviewRoutes=require("./routes/reviewRoutes");
app.use(
  cors({
    origin: [
      process.env.CLIENT_URL,
      "https://wude-coffee.vercel.app",
      "https://wudecoffee.com",
      "https://www.wudecoffee.com",
    ],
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
app.use("/api/reviews",reviewRoutes);

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Wude Coffee API is running ☕",
  });
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

app.use((err, req, res, next) => {
  console.error(err.stack);

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Internal server error",
  });
});


module.exports = app;