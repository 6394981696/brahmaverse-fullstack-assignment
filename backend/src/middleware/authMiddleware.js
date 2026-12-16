const jwt = require('jsonwebtoken');
const Counselor = require('../models/Counselor');

const protect = async (req, res, next) => {
  try {
    let token;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer ')
    ) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized. Token missing.',
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const counselor = await Counselor.findById(decoded.id);

    if (!counselor) {
      return res.status(401).json({
        success: false,
        message: 'Counselor not found.',
      });
    }

    req.user = counselor;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired token.',
    });
  }
};

module.exports = { protect };