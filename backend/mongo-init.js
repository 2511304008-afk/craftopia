// MongoDB initialization script (runnable via mongosh: mongosh < mongo-init.js)
// Ensures the craftopia database and helpful indexes exist.

const dbName = 'craftopia';
const craftopiaDb = db.getSiblingDB(dbName);

craftopiaDb.products.createIndex({ slug: 1 }, { unique: true });
craftopiaDb.products.createIndex({ category: 1, price: 1 });
craftopiaDb.craftkits.createIndex({ slug: 1 }, { unique: true });
craftopiaDb.tutorials.createIndex({ slug: 1 }, { unique: true });
craftopiaDb.tutorials.createIndex({ level: 1 });
craftopiaDb.workshops.createIndex({ slug: 1 }, { unique: true });
craftopiaDb.workshops.createIndex({ format: 1 });
craftopiaDb.users.createIndex({ email: 1 }, { unique: true });
craftopiaDb.carts.createIndex({ ownerKey: 1 }, { unique: true });
craftopiaDb.wishlists.createIndex({ ownerKey: 1 }, { unique: true });
craftopiaDb.orders.createIndex({ orderNumber: 1 }, { unique: true });
craftopiaDb.newslettersubscribers.createIndex({ email: 1 }, { unique: true });

print(`Craftopia MongoDB indexes verified on database: ${dbName}`);
