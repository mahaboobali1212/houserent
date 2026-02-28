const User = require('../models/User');
const Property = require('../models/Property');
const Booking = require('../models/Booking');

const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) {
    next(err);
  }
};

const approveOwner = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    user.isApproved = true;
    await user.save();
    res.json({ message: 'Owner approved' });
  } catch (err) {
    next(err);
  }
};

const blockUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    user.isBlocked = true;
    await user.save();
    res.json({ message: 'User blocked' });
  } catch (err) {
    next(err);
  }
};

const deleteProperty = async (req, res, next) => {
  try {
    const prop = await Property.findById(req.params.id);
    if (!prop) return res.status(404).json({ message: 'Property not found' });
    prop.isDeleted = true;
    await prop.save();
    res.json({ message: 'Property removed' });
  } catch (err) {
    next(err);
  }
};

const analytics = async (req, res, next) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalProperties = await Property.countDocuments({ isDeleted: false });
    const totalBookings = await Booking.countDocuments();
    res.json({ totalUsers, totalProperties, totalBookings });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllUsers, approveOwner, blockUser, deleteProperty, analytics };
