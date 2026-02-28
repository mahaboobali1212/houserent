const Property = require('../models/Property');
const { validationResult } = require('express-validator');
const cloudinary = require('../utils/cloudinary');

// Create property (owner only)
const createProperty = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { title, description, location, price, bedrooms, propertyType, amenities } = req.body;
    const images = [];
    if (req.body.images && Array.isArray(req.body.images)) {
      for (const img of req.body.images) {
        const uploaded = await cloudinary.uploadMock(img);
        images.push(uploaded.url);
      }
    }

    const property = await Property.create({
      owner: req.user.id,
      title,
      description,
      location,
      price,
      bedrooms,
      propertyType,
      amenities: amenities || [],
      images,
    });

    res.status(201).json(property);
  } catch (err) {
    next(err);
  }
};

const updateProperty = async (req, res, next) => {
  try {
    const prop = await Property.findById(req.params.id);
    if (!prop) return res.status(404).json({ message: 'Property not found' });
    if (prop.owner.toString() !== req.user.id && req.user.role !== 'admin') return res.status(403).json({ message: 'Not authorized' });

    Object.assign(prop, req.body);
    await prop.save();
    res.json(prop);
  } catch (err) {
    next(err);
  }
};

const deleteProperty = async (req, res, next) => {
  try {
    const prop = await Property.findById(req.params.id);
    if (!prop) return res.status(404).json({ message: 'Property not found' });
    if (prop.owner.toString() !== req.user.id && req.user.role !== 'admin') return res.status(403).json({ message: 'Not authorized' });
    prop.isDeleted = true;
    await prop.save();
    res.json({ message: 'Property deleted' });
  } catch (err) {
    next(err);
  }
};

// Get properties with filters, pagination, sorting
const getProperties = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, location, minPrice, maxPrice, bedrooms, propertyType, sort } = req.query;
    const query = { isDeleted: false };
    if (location) query.location = { $regex: location, $options: 'i' };
    if (minPrice || maxPrice) query.price = {};
    if (minPrice) query.price.$gte = Number(minPrice);
    if (maxPrice) query.price.$lte = Number(maxPrice);
    if (bedrooms) query.bedrooms = Number(bedrooms);
    if (propertyType) query.propertyType = propertyType;

    let cursor = Property.find(query).populate('owner', 'name email');

    if (sort === 'price_asc') cursor = cursor.sort({ price: 1 });
    else if (sort === 'price_desc') cursor = cursor.sort({ price: -1 });
    else cursor = cursor.sort({ createdAt: -1 });

    const total = await Property.countDocuments(query);
    const properties = await cursor.skip((page - 1) * limit).limit(Number(limit));

    res.json({ total, page: Number(page), limit: Number(limit), properties });
  } catch (err) {
    next(err);
  }
};

const getPropertyById = async (req, res, next) => {
  try {
    const prop = await Property.findById(req.params.id).populate('owner', 'name email');
    if (!prop || prop.isDeleted) return res.status(404).json({ message: 'Property not found' });
    res.json(prop);
  } catch (err) {
    next(err);
  }
};

const getOwnerProperties = async (req, res, next) => {
  try {
    const properties = await Property.find({ owner: req.user.id, isDeleted: false });
    res.json(properties);
  } catch (err) {
    next(err);
  }
};

module.exports = { createProperty, updateProperty, deleteProperty, getProperties, getPropertyById, getOwnerProperties };
