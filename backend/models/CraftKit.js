const mongoose = require('mongoose');

const kitStepSchema = new mongoose.Schema(
  {
    stepNumber: { type: Number, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
  },
  { _id: false }
);

const craftKitSchema = new mongoose.Schema(
  {
    kitCode: { type: Number, required: true, unique: true },
    slug: { type: String, required: true, unique: true },
    name: { type: String, required: true, trim: true },
    subtitle: { type: String, required: true },
    category: { type: String, enum: ['beginner', 'kids'], required: true },
    badge: { type: String, default: 'Everything You Need in One Box!' },
    ageLabel: { type: String, required: true },
    yieldLabel: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    shortDescription: { type: String, required: true },
    image: { type: String, required: true },
    imageAlt: { type: String, default: '' },
    materials: [{ type: String }],
    steps: [kitStepSchema],
    stock: { type: Number, default: 20, min: 0 },
    featuredOnHome: { type: Boolean, default: false },
    showOnKitsPage: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('CraftKit', craftKitSchema);
