const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    productCode: { type: Number, required: true, unique: true },
    slug: { type: String, required: true, unique: true },
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: [
        'Handmade Jewellery',
        'Handmade Gifts',
        'Home Decoration',
        'Paintings',
        'Handmade Candles',
        'Customized Products',
      ],
    },
    price: { type: Number, required: true, min: 0 },
    rating: { type: Number, default: 4.8, min: 0, max: 5 },
    reviewsCount: { type: Number, default: 24 },
    description: { type: String, required: true },
    image: { type: String, required: true },
    imageAlt: { type: String, default: '' },
    artisanName: { type: String, default: 'Craftopia Sunlit Studio' },
    materials: [{ type: String }],
    dimensions: { type: String, default: '' },
    stock: { type: Number, default: 15, min: 0 },
    featuredOnHome: { type: Boolean, default: false },
    showInShop: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);
