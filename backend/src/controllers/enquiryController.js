const mongoose = require('mongoose');
const Enquiry = require('../models/Enquiry');

// POST /api/enquiries (Public - No Auth)
const createPublicEnquiry = async (req, res, next) => {
  try {
    const { name, email, phone, courseInterest, notes } = req.body;

    if (!name || !email || !courseInterest) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and courseInterest are required.',
      });
    }

    const enquiry = await Enquiry.create({
      name,
      email,
      phone,
      courseInterest,
      notes,
    });

    res.status(201).json({
      success: true,
      message: 'Enquiry submitted successfully.',
      data: enquiry,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/enquiries/public (Protected - Fetch Unclaimed Leads)
const getUnclaimedEnquiries = async (req, res, next) => {
  try {
    const enquiries = await Enquiry.find({ isClaimed: false }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: enquiries.length,
      data: enquiries,
    });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/enquiries/:id/claim (Protected - Claim Lead)
const claimEnquiry = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid enquiry ID.',
      });
    }

    const claimedEnquiry = await Enquiry.findOneAndUpdate(
      { _id: id, isClaimed: false },
      {
        $set: {
          isClaimed: true,
          claimedBy: req.user._id,
          claimedAt: new Date(),
        },
      },
      { new: true }
    );

    if (!claimedEnquiry) {
      const existing = await Enquiry.findById(id);
      if (!existing) {
        return res.status(404).json({
          success: false,
          message: 'Enquiry not found.',
        });
      }
      return res.status(409).json({
        success: false,
        message: 'Enquiry already claimed by another counselor.',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Enquiry claimed successfully.',
      data: claimedEnquiry,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/enquiries/my-leads (Protected - Fetch Logged-in User's Claimed Leads)
const getMyClaimedEnquiries = async (req, res, next) => {
  try {
    const myEnquiries = await Enquiry.find({
      isClaimed: true,
      claimedBy: req.user._id,
    }).sort({ claimedAt: -1 });

    res.status(200).json({
      success: true,
      count: myEnquiries.length,
      data: myEnquiries,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createPublicEnquiry,
  getUnclaimedEnquiries,
  claimEnquiry,
  getMyClaimedEnquiries,
};