const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });
const { connectDB } = require('../config/db');
const { seedDatabaseIfEmpty } = require('./seedData');

(async () => {
  try {
    await connectDB();
    const force = process.argv.includes('--force');
    await seedDatabaseIfEmpty({ force });
    console.log('[Seed] Database seeding complete.');
    process.exit(0);
  } catch (err) {
    console.error('[Seed] Failed:', err);
    process.exit(1);
  }
})();
