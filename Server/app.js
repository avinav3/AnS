// app.js
require("./db"); // MongoDB connection

const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");

const app = express();

// Routers
const listingsRouter = require("./api/listings");
const bidRoutes = require("./api/bidRoutes"); // Adjust path if needed
const bookingRoutes = require("./api/bookings");
const paymentRoutes = require("./api/payments");
const adminLoginRoutes = require("./api/adminLogin");
const deleteUserRoute = require("./api/deleteUser");
const photoUploadRoutes = require("./api/listings");
const reviewRoutes = require("./api/reviews"); // Import the review routes
const reportGenerate = require("./api/report-generate"); // Import the report generation file

// Middleware
app.use(cors());
app.use(express.json()); // To parse JSON request bodies
app.use(express.urlencoded({ extended: true }));

// Mount report generation functionality
app.use("/api/reports", reportGenerate);

// Serve static files from uploads directory
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Mount review routes under `/api`
app.use("/api", reviewRoutes);

// Auth / user-related routes
app.use(require("./api/password-reset"));
// app.use(require('./api/login'));
app.use(require("./api/register"));
app.use(require("./api/change-password"));
app.use(require("./api/update-profile"));

// Listings, bids, bookings, payments, admin, etc.
app.use("/api/listings", listingsRouter);
app.use("/api", bidRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/payments", paymentRoutes);
app.use("/api", deleteUserRoute);
app.use("/api/admin", adminLoginRoutes); // Admin login
app.use("/api/upload", photoUploadRoutes);

// ✅ Simple root route just to verify server is running
app.get("/", (req, res) => {
  res.send("CarRental API is running...");
});

// ✅ Simple test users route so http://localhost:3001/api/users works
app.get("/api/users", (req, res) => {
  res.json([
    { id: 1, name: "Demo User 1", email: "demo1@example.com" },
    { id: 2, name: "Demo User 2", email: "demo2@example.com" },
  ]);
});

// Start server
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
