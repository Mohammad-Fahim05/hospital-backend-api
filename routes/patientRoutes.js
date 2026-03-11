const express = require("express");
const router = express.Router();

const {
  registerPatient,
  getAllPatients,
  getPatientById,
  updatePatient,
  deletePatient,
  searchPatients,
} = require("../controllers/patientController");

// Search route MUST be declared before /:id routes
// to prevent Express from treating "search" as an ID
router.get("/search", searchPatients);

router.route("/")
  .get(getAllPatients)
  .post(registerPatient);

router.route("/:id")
  .get(getPatientById)
  .put(updatePatient)
  .delete(deletePatient);

module.exports = router;
