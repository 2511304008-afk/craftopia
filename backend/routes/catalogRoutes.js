const express = require('express');
const {
  getProducts,
  getProductById,
  getKits,
  getTutorials,
  downloadTutorialGuide,
  globalSearch,
} = require('../controllers/catalogController');

const router = express.Router();

router.get('/products', getProducts);
router.get('/products/:id', getProductById);
router.get('/kits', getKits);
router.get('/tutorials', getTutorials);
router.get('/tutorials/:slug/download', downloadTutorialGuide);
router.get('/search', globalSearch);

module.exports = router;
