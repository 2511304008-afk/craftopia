const mongoose = require('mongoose');

const workshopSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true, trim: true },
    format: { type: String, enum: ['online', 'offline'], required: true },
    locationBadge: { type: String, required: true },
    locationDetail: { type: String, required: true },
    dateLabel: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    seatsTotal: { type: Number, required: true, min: 1 },
    seatsLeft: { type: Number, required: true, min: 0 },
    perks: { type: String, required: true },
    description: { type: String, required: true },
    instructor: { type: String, default: 'Craftopia Resident Artist' },
    image: { type: String, required: true },
    imageAlt: { type: String, default: '' },
    featuredOnHome: { type: Boolean, default: false },
    showOnWorkshopsPage: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Workshop', workshopSchema);
