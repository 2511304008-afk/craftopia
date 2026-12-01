const mongoose = require('mongoose');

const workshopRegistrationSchema = new mongoose.Schema(
  {
    registrationCode: { type: String, required: true, unique: true },
    workshopId: { type: mongoose.Schema.Types.ObjectId, ref: 'Workshop', required: true },
    workshopTitle: { type: String, required: true },
    price: { type: Number, required: true },
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    ownerKey: { type: String, default: '' },
    status: { type: String, enum: ['Reserved', 'Cancelled'], default: 'Reserved' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('WorkshopRegistration', workshopRegistrationSchema);
