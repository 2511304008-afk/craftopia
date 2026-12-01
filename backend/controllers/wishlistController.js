const Wishlist = require('../models/Wishlist');
const Product = require('../models/Product');
const CraftKit = require('../models/CraftKit');
const Tutorial = require('../models/Tutorial');
const { getOwnerContext } = require('../middleware/auth');

async function resolveWishlistItem(itemType, itemId) {
  if (itemType === 'kit') {
    const kit =
      (itemId.match(/^[0-9a-fA-F]{24}$/) ? await CraftKit.findById(itemId).lean() : null) ||
      (await CraftKit.findOne({ slug: itemId }).lean());
    if (!kit) return null;
    return {
      itemType: 'kit',
      itemId: kit._id.toString(),
      slug: kit.slug,
      title: kit.name,
      price: kit.price,
      image: kit.image,
      badge: kit.subtitle,
    };
  }

  if (itemType === 'tutorial') {
    const tutorial =
      (itemId.match(/^[0-9a-fA-F]{24}$/) ? await Tutorial.findById(itemId).lean() : null) ||
      (await Tutorial.findOne({ slug: itemId }).lean());
    if (!tutorial) return null;
    return {
      itemType: 'tutorial',
      itemId: tutorial._id.toString(),
      slug: tutorial.slug,
      title: tutorial.title,
      price: 0,
      image: tutorial.image,
      badge: `${tutorial.level} • ${tutorial.duration}`,
    };
  }

  const product =
    (itemId.match(/^[0-9a-fA-F]{24}$/) ? await Product.findById(itemId).lean() : null) ||
    (await Product.findOne({ slug: itemId }).lean());
  if (!product) return null;
  return {
    itemType: 'product',
    itemId: product._id.toString(),
    slug: product.slug,
    title: product.name,
    price: product.price,
    image: product.image,
    badge: product.category,
  };
}

async function getWishlist(req, res, next) {
  try {
    const { ownerKey } = getOwnerContext(req);
    const doc = await Wishlist.findOne({ ownerKey }).lean();
    return res.json({ items: doc ? doc.items : [] });
  } catch (err) {
    return next(err);
  }
}

async function toggleWishlist(req, res, next) {
  try {
    const { itemType = 'product', itemId } = req.body;
    if (!itemId) {
      return res.status(400).json({ message: 'itemId is required.' });
    }

    const resolved = await resolveWishlistItem(itemType, String(itemId));
    if (!resolved) {
      return res.status(404).json({ message: 'Item not found.' });
    }

    const { ownerKey, userId } = getOwnerContext(req);
    let wishlist = await Wishlist.findOne({ ownerKey });
    let added = true;

    if (!wishlist) {
      wishlist = await Wishlist.create({
        ownerKey,
        userId,
        items: [resolved],
      });
    } else {
      const idx = wishlist.items.findIndex(
        (i) => i.itemType === resolved.itemType && i.itemId === resolved.itemId
      );
      if (idx !== -1) {
        wishlist.items.splice(idx, 1);
        added = false;
      } else {
        wishlist.items.push(resolved);
      }
      await wishlist.save();
    }

    return res.json({ added, items: wishlist.items });
  } catch (err) {
    return next(err);
  }
}

module.exports = { getWishlist, toggleWishlist };
