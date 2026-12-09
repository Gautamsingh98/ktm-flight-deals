
const express = require('express');
const router = express.Router();

const {
    loginAdmin,
    getDashboardStats
} = require('../controllers/adminController');

const protectAdmin = require('../middleware/authMiddleware');

// Admin login
router.post('/login', loginAdmin);

// Dashboard statistics - Admin only
router.get('/stats', protectAdmin, getDashboardStats);

module.exports = router;
