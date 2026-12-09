
const Admin = require('../app/models/Admin');
const Flight = require('../app/models/Flight');
const Destination = require('../app/models/Destination');
const Offer = require('../app/models/Offer');

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Register Admin
const registerAdmin = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: 'Please provide name, email and password.'
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: 'Password must contain at least 8 characters.'
      });
    }

    const existingAdmin = await Admin.findOne({
      email: email.toLowerCase()
    });

    if (existingAdmin) {
      return res.status(409).json({
        message: 'An admin with this email already exists.'
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const admin = await Admin.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword
    });

    res.status(201).json({
      message: 'Admin registered successfully.',
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email
      }
    });
  } catch (error) {
    console.error('Admin registration error:', error);

    res.status(500).json({
      message: 'Admin registration failed.'
    });
  }
};

// Admin Login
const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: 'Please provide email and password.'
      });
    }

    const admin = await Admin.findOne({
      email: email.toLowerCase()
    });

    if (!admin) {
      return res.status(401).json({
        message: 'Invalid email or password.'
      });
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      admin.password
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        message: 'Invalid email or password.'
      });
    }

    const token = jwt.sign(
      {
        id: admin._id,
        role: admin.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: '1d'
      }
    );

    res.status(200).json({
      message: 'Login successful.',
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role
      }
    });
  } catch (error) {
    console.error('Admin login error:', error);

    res.status(500).json({
      message: 'Admin login failed.'
    });
  }
};

// Dashboard Statistics
const getDashboardStats = async (req, res) => {
  try {
    const totalFlights = await Flight.countDocuments();

    const totalDestinations = await Destination.countDocuments();

    const activeOffers = await Offer.countDocuments({
      status: 'Active'
    });

    res.status(200).json({
      totalFlights,
      totalDestinations,
      activeOffers
    });

  } catch (error) {
    console.error('Dashboard statistics error:', error);

    res.status(500).json({
      message: 'Failed to load dashboard statistics.'
    });
  }
};

module.exports = {
  registerAdmin,
  loginAdmin,
  getDashboardStats
};
