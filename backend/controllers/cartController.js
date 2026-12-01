const Cart = require('../models/Cart');
const Product = require('../models/Product');
const CraftKit = require('../models/CraftKit');
const { getOwnerContext } = require('../middleware/auth');

function formatCartResponse(cart) {
  const items = cart ? cart.items : [];
  const itemCount = items.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shipping = subtotal === 0 ? 0 : subtotal >= 999 ? 0 : 99;
  const total = subtotal + shipping;
  return { items, itemCount, subtotal, shipping, total };
}

async function resolveCatalogItem(itemType, itemId) {
  if (itemType === 'kit') {
    const kit =
      (itemId.match(/^[0-9a-fA-F]{24}$/) ? await CraftKit.findById(itemId).lean() : null) ||
      (await CraftKit.findOne({ slug: itemId }).lean());
    if (!kit) return null;
    return {
      itemType: 'kit',
      itemId: kit._id.toString(),
      slug: kit.slug,
      name: kit.name,
      price: kit.price,
      image: kit.image,
      category: kit.subtitle,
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
    name: product.name,
    price: product.price,
    image: product.image,
    category: product.category,
  };
}

async function getCart(req, res, next) {
  try {
    const { ownerKey } = getOwnerContext(req);
    const cart = await Cart.findOne({ ownerKey }).lean();
    return res.json(formatCartResponse(cart));
  } catch (err) {
    return next(err);
  }
}

async function addToCart(req, res, next) {
  try {
    const { itemType = 'product', itemId, qty = 1 } = req.body;
    if (!itemId) {
      return res.status(400).json({ message: 'itemId is required.' });
    }

    const catalogItem = await resolveCatalogItem(itemType, String(itemId));
    if (!catalogItem) {
      return res.status(404).json({ message: 'Item not found in catalog.' });
    }

    const quantity = Math.max(1, Number(qty) || 1);
    const { ownerKey, userId } = getOwnerContext(req);

    let cart = await Cart.findOne({ ownerKey });
    if (!cart) {
      cart = await Cart.create({
        ownerKey,
        userId,
        items: [{ ...catalogItem, qty: quantity }],
      });
    } else {
      const existing = cart.items.find(
        (i) => i.itemType === catalogItem.itemType && i.itemId === catalogItem.itemId
      );
      if (existing) {
        existing.qty += quantity;
      } else {
        cart.items.push({ ...catalogItem, qty: quantity });
      }
      await cart.save();
    }

    return res.status(200).json(formatCartResponse(cart.toObject()));
  } catch (err) {
    return next(err);
  }
}

async function updateCartItemQty(req, res, next) {
  try {
    const { itemId } = req.params;
    const { qty } = req.body;
    const nextQty = Number(qty);

    const { ownerKey } = getOwnerContext(req);
    const cart = await Cart.findOne({ ownerKey });
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found.' });
    }

    const itemIndex = cart.items.findIndex(
      (i) => i._id.toString() === itemId || i.itemId === itemId || i.slug === itemId
    );
    if (itemIndex === -1) {
      return res.status(404).json({ message: 'Item not found in cart.' });
    }

    if (Number.isNaN(nextQty) || nextQty <= 0) {
      cart.items.splice(itemIndex, 1);
    } else {
      cart.items[itemIndex].qty = nextQty;
    }

    await cart.save();
    return res.json(formatCartResponse(cart.toObject()));
  } catch (err) {
    return next(err);
  }
}

async function removeCartItem(req, res, next) {
  try {
    const { itemId } = req.params;
    const { ownerKey } = getOwnerContext(req);
    const cart = await Cart.findOne({ ownerKey });
    if (!cart) {
      return res.json(formatCartResponse(null));
    }

    cart.items = cart.items.filter(
      (i) => i._id.toString() !== itemId && i.itemId !== itemId && i.slug !== itemId
    );
    await cart.save();
    return res.json(formatCartResponse(cart.toObject()));
  } catch (err) {
    return next(err);
  }
}

async function clearCart(req, res, next) {
  try {
    const { ownerKey } = getOwnerContext(req);
    await Cart.findOneAndUpdate({ ownerKey }, { $set: { items: [] } });
    return res.json(formatCartResponse(null));
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getCart,
  addToCart,
  updateCartItemQty,
  removeCartItem,
  clearCart,
};
