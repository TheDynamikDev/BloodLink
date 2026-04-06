const express = require('express');
const Donor = require('../models/Donor');
const auth = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/donors
// @desc    Get all donors (with optional filters)
// @access  Public (for finding donors)
router.get('/', async (req, res) => {
  try {
    const { bloodGroup, city, state } = req.query;
    
    // Build filter object
    let filter = { isAvailable: true };
    
    if (bloodGroup) filter.bloodGroup = bloodGroup;
    if (city) filter.city = new RegExp(city, 'i'); // Case-insensitive search
    if (state) filter.state = new RegExp(state, 'i'); // Case-insensitive search

    const donors = await Donor.find(filter)
      .select('-password') // Exclude password
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: donors.length,
      data: {
        donors
      }
    });
  } catch (error) {
    console.error('Get donors error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/donors/blood-groups
// @desc    Get available blood groups
// @access  Public
router.get('/blood-groups', async (req, res) => {
  try {
    const bloodGroups = await Donor.distinct('bloodGroup', { isAvailable: true });
    
    res.status(200).json({
      success: true,
      data: {
        bloodGroups: bloodGroups.sort()
      }
    });
  } catch (error) {
    console.error('Get blood groups error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/donors/cities
// @desc    Get available cities
// @access  Public
router.get('/cities', async (req, res) => {
  try {
    const cities = await Donor.distinct('city', { isAvailable: true });
    
    res.status(200).json({
      success: true,
      data: {
        cities: cities.sort()
      }
    });
  } catch (error) {
    console.error('Get cities error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/donors/search
// @desc    Search donors by blood group and location
// @access  Public
router.get('/search', async (req, res) => {
  try {
    const { bloodGroup, city, state } = req.query;
    
    if (!bloodGroup && !city && !state) {
      return res.status(400).json({
        success: false,
        message: 'Please provide at least one search parameter'
      });
    }

    let filter = { isAvailable: true };
    
    if (bloodGroup) filter.bloodGroup = bloodGroup;
    if (city) filter.city = new RegExp(city, 'i');
    if (state) filter.state = new RegExp(state, 'i');

    const donors = await Donor.find(filter)
      .select('-password')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: donors.length,
      data: {
        donors
      }
    });
  } catch (error) {
    console.error('Search donors error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/donors/:id
// @desc    Get donor by ID (public profile)
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const donor = await Donor.findById(req.params.id).select('-password');

    if (!donor) {
      return res.status(404).json({
        success: false,
        message: 'Donor not found'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        donor
      }
    });
  } catch (error) {
    console.error('Get donor error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   PUT /api/donors/profile
// @desc    Update donor profile
// @access  Private
router.put('/profile', auth, async (req, res) => {
  try {
    const allowedFields = [
      'city',
      'state',
      'pinCode',
      'emergencyContactPerson',
      'emergencyContactNumber',
      'isAvailable'
    ];

    const updateData = {};
    
    // Only allow updating specific fields
    allowedFields.forEach(field => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    const donor = await Donor.findByIdAndUpdate(
      req.donor.id,
      updateData,
      { new: true, runValidators: true }
    ).select('-password');

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: {
        donor
      }
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   DELETE /api/donors/account
// @desc    Delete donor account
// @access  Private
router.delete('/account', auth, async (req, res) => {
  try {
    await Donor.findByIdAndDelete(req.donor.id);

    res.status(200).json({
      success: true,
      message: 'Account deleted successfully'
    });
  } catch (error) {
    console.error('Delete account error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

module.exports = router;
