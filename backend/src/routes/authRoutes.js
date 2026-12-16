const express = require('express');
const {
  registerCounselor,
  loginCounselor,
} = require('../controllers/authController');

const router = express.Router();

router.post('/register', registerCounselor);
router.post('/login', loginCounselor);

module.exports = router;