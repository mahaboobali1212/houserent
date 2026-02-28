const Booking = require('../models/Booking');
const Property = require('../models/Property');

const createBooking = async (req, res, next) => {
  try {
    const { propertyId, startDate, endDate, message } = req.body;
    const property = await Property.findById(propertyId);
    if (!property) return res.status(404).json({ message: 'Property not found' });

    const booking = await Booking.create({
      property: property._id,
      renter: req.user.id,
      owner: property.owner,
      startDate,
      endDate,
      message,
    });
    res.status(201).json(booking);
  } catch (err) {
    next(err);
  }
};

const updateBookingStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // approved/rejected
    const booking = await Booking.findById(id).populate('property');
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    if (req.user.role === 'owner' && booking.owner.toString() !== req.user.id) return res.status(403).json({ message: 'Not authorized' });
    if (req.user.role === 'renter') return res.status(403).json({ message: 'Not authorized' });

    booking.status = status;
    await booking.save();
    res.json(booking);
  } catch (err) {
    next(err);
  }
};

const getUserBookings = async (req, res, next) => {
  try {
    const filter = {};
    if (req.user.role === 'renter') filter.renter = req.user.id;
    else if (req.user.role === 'owner') filter.owner = req.user.id;
    const bookings = await Booking.find(filter).populate('property renter owner');
    res.json(bookings);
  } catch (err) {
    next(err);
  }
};

module.exports = { createBooking, updateBookingStatus, getUserBookings };
