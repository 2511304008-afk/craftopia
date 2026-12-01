const Product = require('../models/Product');
const CraftKit = require('../models/CraftKit');
const Tutorial = require('../models/Tutorial');
const Workshop = require('../models/Workshop');

async function getProducts(req, res, next) {
  try {
    const { category, maxPrice, search, sort, featured, scope } = req.query;
    const filter = {};

    if (featured === 'true') {
      filter.featuredOnHome = true;
    } else if (scope !== 'all') {
      filter.showInShop = true;
    }

    if (category && category !== 'All') {
      filter.category = category;
    }

    if (maxPrice !== undefined && maxPrice !== '') {
      const limit = Number(maxPrice);
      if (!Number.isNaN(limit)) {
        filter.price = { $lte: limit };
      }
    }

    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      filter.$or = [{ name: regex }, { description: regex }, { category: regex }];
    }

    let sortObj = { productCode: 1 };
    if (sort === 'price-asc') sortObj = { price: 1 };
    else if (sort === 'price-desc') sortObj = { price: -1 };
    else if (sort === 'rating-desc') sortObj = { rating: -1, reviewsCount: -1 };

    const products = await Product.find(filter).sort(sortObj).lean();
    return res.json({ products });
  } catch (err) {
    return next(err);
  }
}

async function getProductById(req, res, next) {
  try {
    const { id } = req.params;
    const product =
      (await Product.findOne({ slug: id }).lean()) ||
      (id.match(/^[0-9a-fA-F]{24}$/) ? await Product.findById(id).lean() : null);

    if (!product) {
      return res.status(404).json({ message: 'Product not found.' });
    }
    return res.json({ product });
  } catch (err) {
    return next(err);
  }
}

async function getKits(req, res, next) {
  try {
    const { category, featured, scope } = req.query;
    const filter = {};

    if (featured === 'true') {
      filter.featuredOnHome = true;
    } else if (scope !== 'all') {
      filter.showOnKitsPage = true;
    }

    if (category && category !== 'all') {
      filter.category = category;
    }

    const kits = await CraftKit.find(filter).sort({ kitCode: 1 }).lean();
    return res.json({ kits });
  } catch (err) {
    return next(err);
  }
}

async function getTutorials(req, res, next) {
  try {
    const { level, search, featured } = req.query;
    const filter = {};

    if (featured === 'true') {
      filter.featuredOnHome = true;
    }
    if (level && level !== 'all') {
      filter.level = level;
    }
    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      filter.$or = [{ title: regex }, { previewTitle: regex }, { shortSummary: regex }];
    }

    const tutorials = await Tutorial.find(filter).sort({ createdAt: 1 }).lean();
    return res.json({ tutorials });
  } catch (err) {
    return next(err);
  }
}

async function downloadTutorialGuide(req, res, next) {
  try {
    const { slug } = req.params;
    const tutorial = await Tutorial.findOne({ slug }).lean();
    if (!tutorial) {
      return res.status(404).json({ message: 'Tutorial not found.' });
    }

    const lines = [
      'CRAFTOPIA SUNLIT STUDIO — DIY TUTORIAL GUIDE',
      '============================================',
      `Title: ${tutorial.previewTitle || tutorial.title}`,
      `Skill Level: ${tutorial.level.toUpperCase()}`,
      `Estimated Time: ${tutorial.duration}`,
      '',
      'PROJECT INTRODUCTION',
      '--------------------',
      tutorial.introduction,
      '',
      `REQUIRED MATERIALS (${tutorial.requiredMaterials.length})`,
      '--------------------',
      ...tutorial.requiredMaterials.map((m, i) => `  [ ] ${i + 1}. ${m}`),
      '',
      'STEP-BY-STEP INSTRUCTIONS',
      '-------------------------',
      ...tutorial.steps.map(
        (s) => `${s.stepNumber}. ${s.title}\n   ${s.description}\n`
      ),
      '--------------------------------------------',
      'Craftopia • Your Imagination, Your Creation!',
      '12th Main Road, Indiranagar, Bengaluru 560038 | hello@craftopia.in',
    ];

    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="craftopia-${tutorial.slug}-guide.txt"`
    );
    return res.send(lines.join('\n'));
  } catch (err) {
    return next(err);
  }
}

async function globalSearch(req, res, next) {
  try {
    const q = (req.query.q || '').trim();
    if (!q) {
      return res.json({ products: [], kits: [], tutorials: [], workshops: [] });
    }
    const regex = new RegExp(q, 'i');

    const [products, kits, tutorials, workshops] = await Promise.all([
      Product.find({ $or: [{ name: regex }, { category: regex }, { description: regex }] })
        .limit(6)
        .lean(),
      CraftKit.find({ $or: [{ name: regex }, { subtitle: regex }, { shortDescription: regex }] })
        .limit(4)
        .lean(),
      Tutorial.find({ $or: [{ title: regex }, { previewTitle: regex }, { shortSummary: regex }] })
        .limit(6)
        .lean(),
      Workshop.find({ $or: [{ title: regex }, { locationDetail: regex }, { description: regex }] })
        .limit(4)
        .lean(),
    ]);

    return res.json({ products, kits, tutorials, workshops });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getProducts,
  getProductById,
  getKits,
  getTutorials,
  downloadTutorialGuide,
  globalSearch,
};
