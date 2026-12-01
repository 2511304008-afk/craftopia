const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Cart = require('../models/Cart');
const Wishlist = require('../models/Wishlist');
const { getJwtSecret } = require('../middleware/auth');

function signToken(userId) {
  return jwt.sign({ userId }, getJwtSecret(), { expiresIn: '7d' });
}

async function mergeGuestDataToUser(sessionId, userId) {
  if (!sessionId) return;
  const sessionKey = `session:${sessionId}`;
  const userKey = `user:${userId.toString()}`;

  const [guestCart, userCart] = await Promise.all([
    Cart.findOne({ ownerKey: sessionKey }),
    Cart.findOne({ ownerKey: userKey }),
  ]);

  if (guestCart && guestCart.items.length > 0) {
    if (!userCart) {
      await Cart.create({ ownerKey: userKey, userId, items: guestCart.items });
    } else {
      for (const gItem of guestCart.items) {
        const existing = userCart.items.find(
          (i) => i.itemType === gItem.itemType && i.itemId === gItem.itemId
        );
        if (existing) {
          existing.qty += gItem.qty;
        } else {
          userCart.items.push(gItem);
        }
      }
      await userCart.save();
    }
    await Cart.deleteOne({ ownerKey: sessionKey });
  }

  const [guestWish, userWish] = await Promise.all([
    Wishlist.findOne({ ownerKey: sessionKey }),
    Wishlist.findOne({ ownerKey: userKey }),
  ]);

  if (guestWish && guestWish.items.length > 0) {
    if (!userWish) {
      await Wishlist.create({ ownerKey: userKey, userId, items: guestWish.items });
    } else {
      for (const gItem of guestWish.items) {
        const exists = userWish.items.some(
          (i) => i.itemType === gItem.itemType && i.itemId === gItem.itemId
        );
        if (!exists) {
          userWish.items.push(gItem);
        }
      }
      await userWish.save();
    }
    await Wishlist.deleteOne({ ownerKey: sessionKey });
  }
}

async function register(req, res, next) {
  try {
    const { name, email, password, phone } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required.' });
    }
    if (String(password).length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters.' });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) {
      return res.status(409).json({ message: 'An account with this email already exists.' });
    }

    const passwordHash = await bcrypt.hash(String(password), 10);
    const user = await User.create({
      name: String(name).trim(),
      email: normalizedEmail,
      phone: phone ? String(phone).trim() : '',
      passwordHash,
    });

    const sessionId = (req.headers['x-session-id'] || '').trim();
    await mergeGuestDataToUser(sessionId, user._id);

    const token = signToken(user._id);
    return res.status(201).json({
      token,
      user: user.toSafeJSON(),
    });
  } catch (err) {
    return next(err);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail });
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const valid = await user.comparePassword(String(password));
    if (!valid) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const sessionId = (req.headers['x-session-id'] || '').trim();
    await mergeGuestDataToUser(sessionId, user._id);

    const token = signToken(user._id);
    return res.json({
      token,
      user: user.toSafeJSON(),
    });
  } catch (err) {
    return next(err);
  }
}

async function getMe(req, res) {
  return res.json({ user: req.user.toSafeJSON() });
}

module.exports = { register, login, getMe };
