const mongoose = require('mongoose');

const PropertySchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true, index: true },
    description: { type: String },
    location: { type: String, required: true, index: true },
    price: { type: Number, required: true, index: true },
    bedrooms: { type: Number, default: 1, index: true },
    propertyType: { type: String, enum: ['apartment', 'house', 'studio', 'other'], default: 'apartment' },
    amenities: [{ type: String }],
    images: [{ type: String }],
    isDeleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

PropertySchema.index({ location: 'text', title: 'text', description: 'text' });

module.exports = mongoose.model('Property', PropertySchema);
