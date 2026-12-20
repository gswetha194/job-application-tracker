
const express = require("express");
const router = express.Router();

const {
  createApplication,
  getApplications,
  getStats,
  getApplication,
  updateApplication,
  deleteApplication
} = require("../controllers/applicationController");

// Create an application
router.post("/", createApplication);

// Get application statistics
// Keep this BEFORE /:id
router.get("/stats", getStats);

// Get all applications
router.get("/", getApplications);

// Get one application
router.get("/:id", getApplication);

// Update an application
router.put("/:id", updateApplication);

// Delete an application
router.delete("/:id", deleteApplication);

module.exports = router;
