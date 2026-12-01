import { useEffect, useMemo, useState } from 'react';
import { api } from '../services/api';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/format';

const CATEGORIES = [
  'All',
  'Handmade Jewellery',
  'Handmade Gifts',
  'Home Decoration',
  'Paintings',
  'Handmade Candles',
  'Customized Products',
];

export default function CraftShopPage() {
  const {
    cart,
    setIsCartOpen,
    addToCart,
    toggleWishlist,
    isInWishlist,
    setSelectedProduct,
  } = useStore();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [maxPrice, setMaxPrice] = useState(4000);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  useEffect(() => {
    let active = true;
    const loadProducts = async () => {
      try {
        const res = await api.getProducts();
        if (active) setProducts(res.products || []);
      } catch (err) {
        console.error('Failed to load products:', err);
      } finally {
        if (active) setLoading(false);
      }
    };
    loadProducts();
    return () => {
      active = false;
    };
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      const matchesCat = activeCategory === 'All' || p.category === activeCategory;
      const matchesPrice = p.price <= maxPrice;
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchesCat && matchesPrice && matchesSearch;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'rating-desc') {
      return [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [products, activeCategory, maxPrice, searchQuery, sortBy]);

  const handleReset = () => {
    setActiveCategory('All');
    setMaxPrice(4000);
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <div className="flex flex-col w-full">
      {/* Header Section */}
      <section className="w-full max-w-7xl mx-auto px-margin pt-space-xl pb-space-lg">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-lg">
          <div className="space-y-space-sm max-w-2xl">
            <div className="flex items-center gap-space-sm">
              <span className="font-label-md text-label-md uppercase tracking-widest text-primary">
                01 / Artisan Marketplace
              </span>
              <span className="w-8 h-px bg-outline-variant" />
              <span className="font-label-md text-label-md text-on-surface-variant">
                11 Curated Treasures
              </span>
            </div>
            <h1 className="font-display-lg text-display-lg text-on-surface">
              Craft Shop
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              Thoughtfully handmade pieces from our sunlit studio—crafted in small batches with natural clay, organic soy wax, and botanical pigments.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-space-md w-full lg:w-auto">
            <div className="relative flex-1 sm:w-72">
              <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant">
                search
              </span>
              <input
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-surface-container-lowest text-on-surface font-body-md text-body-md placeholder:text-on-surface-variant/60 shadow-sm focus:outline-none"
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search handmade crafts..."
                type="text"
                value={searchQuery}
              />
            </div>
            <button
              onClick={() => setIsCartOpen(true)}
              className="flex items-center justify-center gap-space-sm px-5 py-3 rounded-xl bg-primary text-on-primary font-label-lg text-label-lg shadow-sm hover:bg-primary-container hover:text-on-primary-container transition-all"
              type="button"
            >
              <span className="material-symbols-outlined">shopping_bag</span>
              <span>Cart</span>
              <span className="px-2 py-0.5 rounded-full bg-surface-container-lowest text-primary font-label-sm text-label-sm">
                {cart.itemCount || 0}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="w-full max-w-7xl mx-auto px-margin pb-space-lg">
        <div className="p-space-md rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-space-md">
          <div className="flex flex-wrap items-center gap-space-sm">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={
                  activeCategory === category
                    ? 'px-4 py-2 rounded-full font-label-lg text-label-lg bg-primary text-on-primary transition-all'
                    : 'px-4 py-2 rounded-full font-label-lg text-label-lg bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-high transition-all'
                }
                type="button"
              >
                {category}
              </button>
            ))}
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md pt-space-xs">
            <div className="flex flex-wrap items-center gap-space-md">
              <div className="flex items-center gap-space-sm">
                <span className="material-symbols-outlined text-primary">tune</span>
                <label
                  className="font-label-lg text-label-lg text-on-surface"
                  htmlFor="price-range"
                >
                  Max Price:
                </label>
                <span className="font-title-md text-title-md text-primary">
                  {formatINR(maxPrice)}
                </span>
              </div>
              <input
                className="w-48 accent-primary cursor-pointer"
                id="price-range"
                max="4000"
                min="400"
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                step="100"
                type="range"
                value={maxPrice}
              />
            </div>

            <div className="flex items-center gap-space-sm">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Sort by:
              </span>
              <select
                className="px-4 py-2 rounded-lg bg-surface-container-lowest text-on-surface font-label-lg text-label-lg shadow-sm focus:outline-none cursor-pointer"
                onChange={(e) => setSortBy(e.target.value)}
                value={sortBy}
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating-desc">Top Rated</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="w-full max-w-7xl mx-auto px-margin pb-space-xl">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="h-96 rounded-xl bg-surface-container-low animate-pulse"
              />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="py-space-xl text-center space-y-space-md bg-surface-container-low rounded-xl">
            <span
              className="material-symbols-outlined text-primary"
              style={{ fontSize: '48px' }}
            >
              palette
            </span>
            <h2 className="font-headline-md text-headline-md text-on-surface">
              No crafts match your filters
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Try adjusting your price range or selecting a different category.
            </p>
            <button
              onClick={handleReset}
              className="px-5 py-2.5 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-colors"
              type="button"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
            {filteredProducts.map((p) => {
              const isWished = isInWishlist('product', p._id || p.slug);
              return (
                <article
                  key={p._id}
                  className="group rounded-xl bg-surface-container-low hover:bg-surface-container-lowest shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col overflow-hidden"
                >
                  <div className="relative p-3 pb-0">
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-surface-container">
                      <img
                        alt={p.imageAlt || p.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 cursor-pointer"
                        onClick={() => setSelectedProduct(p)}
                        src={p.image}
                      />
                      <button
                        aria-label="Toggle Wishlist"
                        onClick={() =>
                          toggleWishlist({ itemType: 'product', itemId: p._id || p.slug })
                        }
                        className={`absolute top-3 right-3 w-9 h-9 rounded-full bg-surface-container-lowest/90 backdrop-blur-sm flex items-center justify-center shadow-sm hover:scale-110 transition-transform ${
                          isWished ? 'text-primary' : 'text-on-surface-variant'
                        }`}
                        type="button"
                      >
                        <span
                          className={`material-symbols-outlined ${
                            isWished ? 'material-symbols-filled' : ''
                          }`}
                        >
                          favorite
                        </span>
                      </button>
                      <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-secondary-container/95 text-on-secondary-container font-label-sm text-label-sm">
                        {p.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-space-md flex-1 flex flex-col justify-between gap-space-md">
                    <div className="space-y-space-xs">
                      <div className="flex items-start justify-between gap-space-sm">
                        <h3 className="font-headline-sm text-headline-sm text-on-surface line-clamp-1">
                          {p.name}
                        </h3>
                        <span className="font-title-lg text-title-lg text-primary shrink-0">
                          {formatINR(p.price)}
                        </span>
                      </div>
                      <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">
                        {p.description}
                      </p>
                    </div>

                    <div className="space-y-space-md">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1 text-primary">
                          <span
                            className="material-symbols-outlined material-symbols-filled text-base"
                            style={{ fontSize: '18px' }}
                          >
                            star
                          </span>
                          <span className="font-label-lg text-label-lg text-on-surface">
                            {Number(p.rating).toFixed(1)}
                          </span>
                        </div>
                        <button
                          onClick={() => setSelectedProduct(p)}
                          className="font-label-lg text-label-lg text-secondary hover:text-primary transition-colors flex items-center gap-1"
                          type="button"
                        >
                          <span>View Details</span>
                          <span
                            className="material-symbols-outlined"
                            style={{ fontSize: '16px' }}
                          >
                            arrow_outward
                          </span>
                        </button>
                      </div>

                      <button
                        onClick={() =>
                          addToCart({
                            itemType: 'product',
                            itemId: p._id || p.slug,
                            openDrawer: true,
                          })
                        }
                        className="w-full py-2.5 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container hover:text-on-primary-container transition-colors flex items-center justify-center gap-space-sm"
                        type="button"
                      >
                        <span
                          className="material-symbols-outlined"
                          style={{ fontSize: '18px' }}
                        >
                          add_shopping_cart
                        </span>
                        <span>Add to Cart</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
