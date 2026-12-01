const express = require('express');
const { getWishlist, toggleWishlist } = require('../controllers/wishlistController');
const { optionalAuth } = require('../middleware/auth');

const router = express.Router();

router.use(optionalAuth);
router.get('/', getWishlist);
router.post('/toggle', toggleWishlist);

module.exports = router;
