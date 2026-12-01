const express = require('express');
const {
  getCart,
  addToCart,
  updateCartItemQty,
  removeCartItem,
  clearCart,
} = require('../controllers/cartController');
const { optionalAuth } = require('../middleware/auth');

const router = express.Router();

router.use(optionalAuth);
router.get('/', getCart);
router.post('/', addToCart);
router.patch('/:itemId', updateCartItemQty);
router.delete('/:itemId', removeCartItem);
router.delete('/', clearCart);

module.exports = router;
