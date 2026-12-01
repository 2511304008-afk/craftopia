const jwt = require('jsonwebtoken');
const User = require('../models/User');

function getJwtSecret() {
  return process.env.JWT_SECRET || 'craftopia_dev_jwt_secret_change_in_production';
}

function getOwnerContext(req) {
  if (req.user && req.user._id) {
    return {
      ownerKey: `user:${req.user._id.toString()}`,
      userId: req.user._id,
    };
  }
  const sessionId = (req.headers['x-session-id'] || '').trim();
  const safeSession = sessionId || 'guest-default';
  return {
    ownerKey: `session:${safeSession}`,
    userId: null,
  };
}

async function optionalAuth(req, _res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    if (authHeader.startsWith('Bearer ')) {
      const token = authHeader.slice(7).trim();
      if (token) {
        const decoded = jwt.verify(token, getJwtSecret());
        const user = await User.findById(decoded.userId).select('-passwordHash');
        if (user) {
          req.user = user;
        }
      }
    }
  } catch (_err) {
    // Ignore invalid/expired optional tokens and proceed as guest session
  }
  next();
}

async function requireAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    if (!authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Authentication required. Please sign in.' });
    }
    const token = authHeader.slice(7).trim();
    const decoded = jwt.verify(token, getJwtSecret());
    const user = await User.findById(decoded.userId).select('-passwordHash');
    if (!user) {
      return res.status(401).json({ message: 'User account not found.' });
    }
    req.user = user;
    return next();
  } catch (_err) {
    return res.status(401).json({ message: 'Invalid or expired session. Please sign in again.' });
  }
}

module.exports = {
  getJwtSecret,
  getOwnerContext,
  optionalAuth,
  requireAuth,
};
