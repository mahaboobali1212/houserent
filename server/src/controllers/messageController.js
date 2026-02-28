const Message = require('../models/Message');

const fetchMessages = async (req, res, next) => {
  try {
    const { withUserId, propertyId } = req.query;
    const filter = { $or: [{ from: req.user.id }, { to: req.user.id }] };
    if (withUserId) filter.$or = [{ from: req.user.id, to: withUserId }, { from: withUserId, to: req.user.id }];
    if (propertyId) filter.property = propertyId;
    const messages = await Message.find(filter).sort({ createdAt: 1 });
    res.json(messages);
  } catch (err) {
    next(err);
  }
};

module.exports = { fetchMessages };
