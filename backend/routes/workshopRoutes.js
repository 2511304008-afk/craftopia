const express = require('express');
const {
  getWorkshops,
  registerForWorkshop,
  getMyWorkshopRegistrations,
} = require('../controllers/workshopController');
const { optionalAuth } = require('../middleware/auth');

const router = express.Router();

router.get('/', getWorkshops);
router.post('/register', optionalAuth, registerForWorkshop);
router.get('/registrations', optionalAuth, getMyWorkshopRegistrations);

module.exports = router;
