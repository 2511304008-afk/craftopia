const Cart = require('../models/Cart');
const Order = require('../models/Order');
const { getOwnerContext } = require('../middleware/auth');

async function createOrder(req, res, next) {
  try {
    const { fullName, email, phone, addressLine, city, state, pincode, paymentMethod } = req.body;

    if (!fullName || !email || !phone || !addressLine || !city || !state || !pincode) {
      return res.status(400).json({ message: 'All shipping details are required.' });
    }

    const { ownerKey, userId } = getOwnerContext(req);
    const cart = await Cart.findOne({ ownerKey });

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Your craft bag is empty.' });
    }

    const subtotal = cart.items.reduce((sum, i) => sum + i.price * i.qty, 0);
    const shipping = subtotal >= 999 ? 0 : 99;
    const total = subtotal + shipping;
    const orderNumber = `CRP-${Date.now().toString(36).toUpperCase()}`;

    const order = await Order.create({
      orderNumber,
      ownerKey,
      userId,
      customer: {
        fullName: String(fullName).trim(),
        email: String(email).trim().toLowerCase(),
        phone: String(phone).trim(),
        addressLine: String(addressLine).trim(),
        city: String(city).trim(),
        state: String(state).trim(),
        pincode: String(pincode).trim(),
      },
      paymentMethod: paymentMethod || 'UPI',
      items: cart.items.map((item) => ({
        itemType: item.itemType,
        itemId: item.itemId,
        name: item.name,
        price: item.price,
        image: item.image,
        qty: item.qty,
      })),
      subtotal,
      shipping,
      total,
      status: 'Confirmed',
    });

    cart.items = [];
    await cart.save();

    return res.status(201).json({ order });
  } catch (err) {
    return next(err);
  }
}

async function getOrders(req, res, next) {
  try {
    const { ownerKey, userId } = getOwnerContext(req);
    const filter = userId
      ? { $or: [{ userId }, { ownerKey }] }
      : { ownerKey };
    const orders = await Order.find(filter).sort({ createdAt: -1 }).lean();
    return res.json({ orders });
  } catch (err) {
    return next(err);
  }
}

module.exports = { createOrder, getOrders };
