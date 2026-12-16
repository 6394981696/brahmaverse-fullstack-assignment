const express = require('express');
const {
  createPublicEnquiry,
  getUnclaimedEnquiries,
  claimEnquiry,
  getMyClaimedEnquiries,
} = require('../controllers/enquiryController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', createPublicEnquiry);
router.get('/public', protect, getUnclaimedEnquiries);
router.get('/my-leads', protect, getMyClaimedEnquiries);
router.patch('/:id/claim', protect, claimEnquiry);

module.exports = router;