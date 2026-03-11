const Patient = require("../models/Patient");

// @desc    Register a new patient
// @route   POST /patients
// @access  Public
const registerPatient = async (req, res, next) => {
  try {
    const patient = await Patient.create(req.body);
    res.status(201).json({
      success: true,
      message: "Patient registered successfully",
      data: patient,
    });
  } catch (error) {
    // Handle duplicate email (MongoDB unique constraint)
    if (error.code === 11000) {
      const field = Object.keys(error.keyValue)[0];
      return res.status(400).json({
        success: false,
        message: `A patient with this ${field} already exists`,
      });
    }
    // Handle Mongoose validation errors
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: messages,
      });
    }
    next(error);
  }
};

// @desc    Get all patients
// @route   GET /patients
// @access  Public
const getAllPatients = async (req, res, next) => {
  try {
    const patients = await Patient.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: patients.length,
      data: patients,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single patient by ID
// @route   GET /patients/:id
// @access  Public
const getPatientById = async (req, res, next) => {
  try {
    const patient = await Patient.findById(req.params.id);

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: `Patient not found with ID: ${req.params.id}`,
      });
    }

    res.status(200).json({
      success: true,
      data: patient,
    });
  } catch (error) {
    // Handle invalid ObjectId format
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid patient ID format",
      });
    }
    next(error);
  }
};

// @desc    Update patient details
// @route   PUT /patients/:id
// @access  Public
const updatePatient = async (req, res, next) => {
  try {
    const patient = await Patient.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,           // Return updated document
        runValidators: true, // Re-run schema validators on update
      }
    );

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: `Patient not found with ID: ${req.params.id}`,
      });
    }

    res.status(200).json({
      success: true,
      message: "Patient updated successfully",
      data: patient,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid patient ID format",
      });
    }
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: messages,
      });
    }
    if (error.code === 11000) {
      const field = Object.keys(error.keyValue)[0];
      return res.status(400).json({
        success: false,
        message: `A patient with this ${field} already exists`,
      });
    }
    next(error);
  }
};

// @desc    Delete patient record
// @route   DELETE /patients/:id
// @access  Public
const deletePatient = async (req, res, next) => {
  try {
    const patient = await Patient.findByIdAndDelete(req.params.id);

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: `Patient not found with ID: ${req.params.id}`,
      });
    }

    res.status(200).json({
      success: true,
      message: "Patient record deleted successfully",
      data: {},
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid patient ID format",
      });
    }
    next(error);
  }
};

// @desc    Search patients by name or disease
// @route   GET /patients/search?name=xyz  OR  /patients/search?disease=xyz
// @access  Public
const searchPatients = async (req, res, next) => {
  try {
    const { name, disease } = req.query;

    if (!name && !disease) {
      return res.status(400).json({
        success: false,
        message: "Please provide a 'name' or 'disease' query parameter",
      });
    }

    // Build a dynamic query with case-insensitive partial matching
    const query = {};
    if (name) {
      query.fullName = { $regex: name, $options: "i" };
    }
    if (disease) {
      query.disease = { $regex: disease, $options: "i" };
    }

    const patients = await Patient.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: patients.length,
      data: patients,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  registerPatient,
  getAllPatients,
  getPatientById,
  updatePatient,
  deletePatient,
  searchPatients,
};
