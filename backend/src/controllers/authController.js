const jwt = require('jsonwebtoken');
const Counselor = require('../models/Counselor');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

// POST /api/auth/register
const registerCounselor = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, email, and password.',
      });
    }

    const exists = await Counselor.findOne({ email: email.toLowerCase() });
    if (exists) {
      return res.status(409).json({
        success: false,
        message: 'Email already registered.',
      });
    }

    const counselor = await Counselor.create({ name, email, password });

    res.status(201).json({
      success: true,
      token: generateToken(counselor._id),
      data: {
        id: counselor._id,
        name: counselor.name,
        email: counselor.email,
      },
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/auth/login
const loginCounselor = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password.',
      });
    }

    const counselor = await Counselor.findOne({
      email: email.toLowerCase(),
    }).select('+password');

    if (!counselor || !(await counselor.comparePassword(password))) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    res.status(200).json({
      success: true,
      token: generateToken(counselor._id),
      data: {
        id: counselor._id,
        name: counselor.name,
        email: counselor.email,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { registerCounselor, loginCounselor };