const mongoose = require('mongoose');

const tutorialStepSchema = new mongoose.Schema(
  {
    stepNumber: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
  },
  { _id: false }
);

const tutorialSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true, trim: true },
    previewTitle: { type: String, required: true },
    level: { type: String, enum: ['beginner', 'intermediate', 'advanced'], required: true },
    duration: { type: String, required: true },
    materialsCount: { type: Number, required: true },
    introduction: { type: String, required: true },
    shortSummary: { type: String, required: true },
    image: { type: String, required: true },
    imageAlt: { type: String, default: '' },
    videoPreviewImage: { type: String, required: true },
    videoDuration: { type: String, default: '12:40' },
    finalProjectImage: { type: String, required: true },
    requiredMaterials: [{ type: String }],
    steps: [tutorialStepSchema],
    featuredOnHome: { type: Boolean, default: false },
    isDefaultPreview: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Tutorial', tutorialSchema);
