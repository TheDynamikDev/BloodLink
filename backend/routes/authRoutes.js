const express = require('express');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const Donor = require('../models/Donor');
const auth = require('../middleware/auth');

const router = express.Router();

// Generate JWT token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d'
  });
};

// @route   POST /api/auth/register
// @desc    Register a new donor
// @access  Public
router.post('/register', [
  // Validation
  body('fullName').trim().isLength({ min: 2, max: 50 }).withMessage('Name must be between 2 and 50 characters'),
  body('email').isEmail().withMessage('Please provide a valid email').normalizeEmail(),
  body('phoneNumber').matches(/^[6-9]\d{9}$/).withMessage('Phone number must be exactly 10 digits starting with 6, 7, 8, or 9'),
  body('age').isInt({ min: 18, max: 65 }).withMessage('Age must be between 18 and 65'),
  body('gender').isIn(['Male', 'Female', 'Other']).withMessage('Please select a valid gender'),
  body('city').trim().notEmpty().withMessage('City is required'),
  body('state').trim().notEmpty().withMessage('State is required'),
  body('pinCode').matches(/^\d{6}$/).withMessage('Pin code must be exactly 6 digits'),
  body('bloodGroup').isIn(['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']).withMessage('Please select a valid blood group'),
  body('lastDonationDate').isISO8601().withMessage('Please provide a valid date'),
  body('emergencyContactPerson').trim().notEmpty().withMessage('Emergency contact person is required'),
  body('emergencyContactNumber').matches(/^[6-9]\d{9}$/).withMessage('Emergency contact number must be exactly 10 digits starting with 6, 7, 8, or 9'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
], async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const {
      fullName,
      email,
      phoneNumber,
      age,
      gender,
      city,
      state,
      pinCode,
      bloodGroup,
      lastDonationDate,
      emergencyContactPerson,
      emergencyContactNumber,
      password
    } = req.body;

    // Check if donor already exists
    const existingDonor = await Donor.findOne({
      $or: [{ email }, { phoneNumber }]
    });

    if (existingDonor) {
      if (existingDonor.email === email) {
        return res.status(400).json({
          success: false,
          message: 'Email already registered'
        });
      }
      if (existingDonor.phoneNumber === phoneNumber) {
        return res.status(400).json({
          success: false,
          message: 'Phone number already registered'
        });
      }
    }

    // Create new donor
    const donor = await Donor.create({
      fullName,
      email,
      phoneNumber,
      age,
      gender,
      city,
      state,
      pinCode,
      bloodGroup,
      lastDonationDate: new Date(lastDonationDate),
      emergencyContactPerson,
      emergencyContactNumber,
      password
    });

    // Generate token
    const token = generateToken(donor._id);

    res.status(201).json({
      success: true,
      message: 'Donor registered successfully',
      data: {
        donor: donor.getProfile(),
        token
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    console.error('Error details:', error.message);
    console.error('Error stack:', error.stack);
    res.status(500).json({
      success: false,
      message: 'Server error during registration',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// @route   POST /api/auth/login
// @desc    Login donor
// @access  Public
router.post('/login', [
  body('email').isEmail().withMessage('Please provide a valid email').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required')
], async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { email, password } = req.body;

    // Find donor by email and include password
    const donor = await Donor.findOne({ email }).select('+password');

    if (!donor) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Check if password matches
    const isMatch = await donor.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Update last login
    await donor.updateLastLogin();

    // Generate token
    const token = generateToken(donor._id);

    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        donor: donor.getProfile(),
        token
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during login'
    });
  }
});

// @route   GET /api/auth/me
// @desc    Get current donor profile
// @access  Private
router.get('/me', auth, async (req, res) => {
  try {
    const donor = await Donor.findById(req.donor.id);

    if (!donor) {
      return res.status(404).json({
        success: false,
        message: 'Donor not found'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        donor: donor.getProfile()
      }
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

module.exports = router;
