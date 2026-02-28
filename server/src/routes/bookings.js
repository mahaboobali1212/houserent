const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { createBooking, updateBookingStatus, getUserBookings } = require('../controllers/bookingController');

router.post('/', auth, createBooking);
router.put('/:id/status', auth, updateBookingStatus);
router.get('/', auth, getUserBookings);

module.exports = router;
