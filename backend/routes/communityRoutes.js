const express = require('express');
const { submitContact, subscribeNewsletter } = require('../controllers/communityController');

const router = express.Router();

router.post('/contact', submitContact);
router.post('/newsletter', subscribeNewsletter);

module.exports = router;
