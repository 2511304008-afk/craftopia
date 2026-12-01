const mongoose = require('mongoose');

const wishlistItemSchema = new mongoose.Schema(
  {
    itemType: { type: String, enum: ['product', 'kit', 'tutorial'], required: true },
    itemId: { type: String, required: true },
    slug: { type: String, required: true },
    title: { type: String, required: true },
    price: { type: Number, default: 0 },
    image: { type: String, required: true },
    badge: { type: String, default: '' },
  },
  { _id: false }
);

const wishlistSchema = new mongoose.Schema(
  {
    ownerKey: { type: String, required: true, unique: true, index: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    items: [wishlistItemSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Wishlist', wishlistSchema);
