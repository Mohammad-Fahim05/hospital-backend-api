// Load environment variables first
require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");
const patientRoutes = require("./routes/patientRoutes");
const { errorHandler, notFound } = require("./middleware/errorMiddleware");

// Connect to MongoDB
connectDB();

const app = express();

// ─── Core Middleware ───────────────────────────────────────────────
app.use(express.json());             // Parse incoming JSON request bodies
app.use(express.urlencoded({ extended: false })); // Parse URL-encoded bodies

// ─── Routes ───────────────────────────────────────────────────────
app.get("/", (req, res) => {
  res.json({
    message: "🏥 Hospital Patient Management System API is running",
    version: "1.0.0",
    endpoints: {
      registerPatient:  "POST   /patients",
      getAllPatients:   "GET    /patients",
      getPatientById:   "GET    /patients/:id",
      updatePatient:    "PUT    /patients/:id",
      deletePatient:    "DELETE /patients/:id",
      searchPatients:   "GET    /patients/search?name=xyz  OR  ?disease=xyz",
    },
  });
});

app.use("/patients", patientRoutes);

// ─── Error Middleware (must be last) ──────────────────────────────
app.use(notFound);
app.use(errorHandler);

// ─── Start Server ─────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📡 Environment: ${process.env.NODE_ENV || "development"}`);
});
