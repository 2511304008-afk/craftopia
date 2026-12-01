const express = require('express');
const { createOrder, getOrders } = require('../controllers/orderController');
const { optionalAuth } = require('../middleware/auth');

const router = express.Router();

router.use(optionalAuth);
router.post('/', createOrder);
router.get('/', getOrders);

module.exports = router;
