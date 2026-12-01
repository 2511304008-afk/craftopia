import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/format';

const HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBgIAkDIUJWroPREzdPm_Zb9N9COJI3pM2jXBk-cjDrDU37xVIiSkoY_qHLtyvM3IiRj-ZyUDpE4WMJYRd1MNwGcctiq84yskntN6V6kvwYb6e54NVkFKfsl_eFoi7lk0nhCi2KFxs4jgHV4FztLFgUZYsqCClG93FQzsXSwoc1XxqPEH447a26y6WsdRfbNTXSabHBax6GFEIFD3gBoMI60URtAzYr1nbG_XZn-Ts';

export default function HomePage() {
  const navigate = useNavigate();
  const {
    addToCart,
    toggleWishlist,
    isInWishlist,
    setSelectedProduct,
    showToast,
  } = useStore();

  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [featuredTutorials, setFeaturedTutorials] = useState([]);
  const [featuredKits, setFeaturedKits] = useState([]);
  const [upcomingWorkshops, setUpcomingWorkshops] = useState([]);
  const [addedKey, setAddedKey] = useState('');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  useEffect(() => {
    let active = true;
    const loadHomeData = async () => {
      try {
        const [prodRes, tutRes, kitRes, workRes] = await Promise.all([
          api.getProducts({ featured: 'true' }),
          api.getTutorials({ featured: 'true' }),
          api.getKits({ featured: 'true' }),
          api.getWorkshops({ featured: 'true' }),
        ]);
        if (!active) return;
        setFeaturedProducts(prodRes.products || []);
        setFeaturedTutorials(tutRes.tutorials || []);
        setFeaturedKits(kitRes.kits || []);
        setUpcomingWorkshops(workRes.workshops || []);
      } catch (err) {
        console.error('Failed to load home data:', err);
      }
    };
    loadHomeData();
    return () => {
      active = false;
    };
  }, []);

  const handleAdd = async (itemType, item) => {
    const ok = await addToCart({
      itemType,
      itemId: item._id || item.slug,
      openDrawer: false,
    });
    if (ok) {
      const key = `${itemType}-${item._id || item.slug}`;
      setAddedKey(key);
      setTimeout(() => setAddedKey((prev) => (prev === key ? '' : prev)), 1500);
    }
  };

  const handleNewsletter = async (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    try {
      const res = await api.subscribeNewsletter({
        email: newsletterEmail.trim(),
        source: 'home-banner',
      });
      setNewsletterEmail('');
      setNewsletterSubscribed(true);
      showToast(res.message || 'Subscribed!');
      setTimeout(() => setNewsletterSubscribed(false), 2000);
    } catch (err) {
      showToast(err.message || 'Subscription failed', 'error');
    }
  };

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative w-full -mt-20 pt-20 min-h-[640px] flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${HERO_IMAGE}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-surface/95 via-surface/80 to-surface/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-margin py-space-xl w-full">
          <div className="max-w-2xl space-y-space-lg">
            <div className="inline-flex items-center gap-space-sm px-4 py-1.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-md text-label-md shadow-sm">
              <span className="material-symbols-outlined text-base">auto_awesome</span>
              <span>Sunlit Studio &amp; Artisan Collective</span>
            </div>
            <h1 className="font-display-lg text-display-lg text-on-surface">
              Welcome to Craftopia – Where Creativity Comes to Life!
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
              Discover unique handmade treasures, learn exciting DIY skills and turn your imagination into beautiful creations.
            </p>
            <div className="flex flex-wrap items-center gap-space-md pt-space-sm">
              <Link
                className="inline-flex items-center gap-space-sm px-6 py-3.5 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg shadow-md hover:bg-primary-container hover:text-on-primary-container transition-all hover:-translate-y-0.5"
                to="/craft-shop"
              >
                <span>Explore Craft Shop</span>
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </Link>
              <Link
                className="inline-flex items-center gap-space-sm px-6 py-3.5 rounded-lg bg-secondary-container text-on-secondary-fixed font-label-lg text-label-lg shadow-sm hover:bg-secondary-fixed transition-all hover:-translate-y-0.5"
                to="/diy-tutorials"
              >
                <span className="material-symbols-outlined text-lg">brush</span>
                <span>Start Creating</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 01 • Our Story */}
      <section className="w-full py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
            <div className="lg:col-span-5 space-y-space-md">
              <span className="font-label-md text-label-md uppercase tracking-widest text-primary">
                01 • Our Story
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                A Tactile Sanctuary for Makers &amp; Dreamers
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Born from a love for slow living and honest craftsmanship, Craftopia brings together independent artisans, curious beginners, and seasoned makers. Whether you are here to collect a one-of-a-kind ceramic piece or spend a quiet Sunday afternoon learning macramé, our sunlit studio is yours to explore.
              </p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-gutter">
              <Link
                to="/craft-shop"
                className="bg-surface-container-low p-space-lg rounded-xl shadow-sm hover:shadow-md transition-all hover:-translate-y-1 space-y-space-sm"
              >
                <div className="w-12 h-12 rounded-full bg-primary-fixed text-on-primary-fixed-variant flex items-center justify-center">
                  <span className="material-symbols-outlined">storefront</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Shop Handmade
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Curated small-batch ceramics, textiles, and decor crafted by local artisans.
                </p>
              </Link>
              <Link
                to="/diy-tutorials"
                className="bg-surface-container-low p-space-lg rounded-xl shadow-sm hover:shadow-md transition-all hover:-translate-y-1 space-y-space-sm"
              >
                <div className="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-fixed-variant flex items-center justify-center">
                  <span className="material-symbols-outlined">menu_book</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Learn DIY
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Step-by-step visual guides tailored for every skill level, at your own pace.
                </p>
              </Link>
              <Link
                to="/workshops"
                className="bg-surface-container-low p-space-lg rounded-xl shadow-sm hover:shadow-md transition-all hover:-translate-y-1 space-y-space-sm"
              >
                <div className="w-12 h-12 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant flex items-center justify-center">
                  <span className="material-symbols-outlined">groups</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Join Workshops
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Live online &amp; studio sessions where you create alongside master makers.
                </p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 02 • Curated Treasures */}
      <section className="w-full py-16 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-margin space-y-space-xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-space-md">
            <div className="space-y-space-xs">
              <span className="font-label-md text-label-md uppercase tracking-widest text-primary">
                02 • Curated Treasures
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                Featured Handmade Products
              </h2>
            </div>
            <Link
              className="inline-flex items-center gap-space-xs font-label-lg text-label-lg text-primary hover:text-on-primary-fixed-variant transition-colors"
              to="/craft-shop"
            >
              <span>View All Products</span>
              <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
            {featuredProducts.map((p) => {
              const wished = isInWishlist('product', p._id || p.slug);
              const isAdded = addedKey === `product-${p._id || p.slug}`;
              return (
                <div
                  key={p._id}
                  className="bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-md transition-all hover:-translate-y-1 overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-square w-full bg-surface-container overflow-hidden">
                    <img
                      alt={p.imageAlt || p.name}
                      className="w-full h-full object-cover cursor-pointer"
                      onClick={() => setSelectedProduct(p)}
                      src={p.image}
                    />
                    <button
                      aria-label="Add to Wishlist"
                      onClick={() =>
                        toggleWishlist({ itemType: 'product', itemId: p._id || p.slug })
                      }
                      className={`absolute top-3 right-3 w-9 h-9 rounded-full bg-surface/90 backdrop-blur-sm hover:text-primary flex items-center justify-center shadow-sm transition-colors ${
                        wished ? 'text-primary' : 'text-on-surface-variant'
                      }`}
                      type="button"
                    >
                      <span
                        className={`material-symbols-outlined text-xl ${
                          wished ? 'material-symbols-filled' : ''
                        }`}
                      >
                        favorite
                      </span>
                    </button>
                  </div>
                  <div className="p-space-md flex flex-col flex-1 justify-between space-y-space-md">
                    <div
                      className="space-y-space-xs cursor-pointer"
                      onClick={() => setSelectedProduct(p)}
                    >
                      <div className="flex items-center gap-1 text-primary">
                        {[1, 2, 3, 4].map((star) => (
                          <span
                            key={star}
                            className="material-symbols-outlined material-symbols-filled text-sm"
                          >
                            star
                          </span>
                        ))}
                        <span
                          className={`material-symbols-outlined text-sm ${
                            p.rating >= 4.8 ? 'material-symbols-filled' : ''
                          }`}
                        >
                          {p.rating >= 4.8 ? 'star' : 'star_half'}
                        </span>
                        <span className="font-label-sm text-label-sm text-on-surface-variant ml-1">
                          ({p.reviewsCount})
                        </span>
                      </div>
                      <h3 className="font-headline-sm text-headline-sm text-on-surface line-clamp-1">
                        {p.name}
                      </h3>
                      <p className="font-title-lg text-title-lg text-primary">
                        {formatINR(p.price)}
                      </p>
                    </div>
                    <button
                      onClick={() => handleAdd('product', p)}
                      className="w-full py-2.5 px-4 rounded-lg bg-surface-container text-on-surface font-label-lg text-label-lg hover:bg-primary hover:text-on-primary transition-colors flex items-center justify-center gap-space-xs"
                      type="button"
                    >
                      <span className="material-symbols-outlined text-lg">
                        {isAdded ? 'check' : 'shopping_bag'}
                      </span>
                      <span>{isAdded ? 'Added!' : 'Add to Cart'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 03 • Learn at Your Pace */}
      <section className="w-full py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-margin space-y-space-xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-space-md">
            <div className="space-y-space-xs">
              <span className="font-label-md text-label-md uppercase tracking-widest text-secondary">
                03 • Learn at Your Pace
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                Popular DIY Tutorials
              </h2>
            </div>
            <Link
              className="inline-flex items-center gap-space-xs font-label-lg text-label-lg text-secondary hover:text-on-secondary-fixed-variant transition-colors"
              to="/diy-tutorials"
            >
              <span>Browse All Tutorials</span>
              <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {featuredTutorials.map((tut) => {
              const badgeClasses =
                tut.level === 'beginner'
                  ? 'bg-secondary-container text-on-secondary-fixed-variant'
                  : tut.level === 'intermediate'
                  ? 'bg-tertiary-fixed text-on-tertiary-fixed-variant'
                  : 'bg-primary-fixed text-on-primary-fixed-variant';
              const displayTitle =
                tut.level === 'beginner'
                  ? 'Beginner Paper Flowers'
                  : tut.level === 'intermediate'
                  ? 'Intermediate Resin Art'
                  : 'Advanced Canvas Painting';
              return (
                <div
                  key={tut._id}
                  className="bg-surface-container rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all hover:-translate-y-1 flex flex-col"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      alt={tut.imageAlt || tut.title}
                      className="w-full h-full object-cover"
                      src={tut.videoPreviewImage || tut.image}
                    />
                  </div>
                  <div className="p-space-lg flex flex-col flex-1 justify-between space-y-space-md">
                    <div className="space-y-space-sm">
                      <div className="flex items-center justify-between gap-space-sm">
                        <span
                          className={`px-3 py-1 rounded-full font-label-sm text-label-sm capitalize ${badgeClasses}`}
                        >
                          {tut.level}
                        </span>
                        <span className="inline-flex items-center gap-1 font-label-md text-label-md text-on-surface-variant">
                          <span className="material-symbols-outlined text-base">
                            schedule
                          </span>
                          {tut.duration}
                        </span>
                      </div>
                      <h3 className="font-headline-sm text-headline-sm text-on-surface">
                        {displayTitle}
                      </h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        {tut.shortSummary}
                      </p>
                    </div>
                    <Link
                      className="inline-flex items-center gap-space-xs font-label-lg text-label-lg text-primary hover:text-on-primary-fixed-variant transition-colors"
                      to={`/diy-tutorials?tutorial=${encodeURIComponent(tut.slug)}`}
                    >
                      <span>Start Tutorial</span>
                      <span className="material-symbols-outlined text-lg">
                        arrow_forward
                      </span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 04 • Curated Boxes */}
      <section className="w-full py-20 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-margin space-y-space-xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-space-md">
            <div className="space-y-space-xs">
              <span className="font-label-md text-label-md uppercase tracking-widest text-primary">
                04 • Curated Boxes
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                Best-Selling Craft Kits
              </h2>
            </div>
            <Link
              className="inline-flex items-center gap-space-xs font-label-lg text-label-lg text-primary hover:text-on-primary-fixed-variant transition-colors"
              to="/craft-kits"
            >
              <span>Explore All Kits</span>
              <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {featuredKits.map((kit) => {
              const isAdded = addedKey === `kit-${kit._id || kit.slug}`;
              return (
                <div
                  key={kit._id}
                  className="bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-md transition-all hover:-translate-y-1 overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <img
                      alt={kit.imageAlt || kit.name}
                      className="w-full h-full object-cover"
                      src={kit.image}
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-sm text-label-sm shadow-sm">
                      {kit.badge}
                    </span>
                  </div>
                  <div className="p-space-lg flex flex-col flex-1 justify-between space-y-space-md">
                    <div className="space-y-space-xs">
                      <h3 className="font-headline-sm text-headline-sm text-on-surface">
                        {kit.name}
                      </h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        {kit.shortDescription}
                      </p>
                      <p className="font-title-lg text-title-lg text-primary pt-space-xs">
                        {formatINR(kit.price)}
                      </p>
                    </div>
                    <button
                      onClick={() => handleAdd('kit', kit)}
                      className="w-full py-2.5 px-4 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container hover:text-on-primary-container transition-colors flex items-center justify-center gap-space-xs"
                      type="button"
                    >
                      <span className="material-symbols-outlined text-lg">
                        {isAdded ? 'check' : 'shopping_bag'}
                      </span>
                      <span>{isAdded ? 'Added!' : 'Add to Cart'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 05 • Create Together */}
      <section className="w-full py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-margin space-y-space-xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-space-md">
            <div className="space-y-space-xs">
              <span className="font-label-md text-label-md uppercase tracking-widest text-secondary">
                05 • Create Together
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                Upcoming Workshops
              </h2>
            </div>
            <Link
              className="inline-flex items-center gap-space-xs font-label-lg text-label-lg text-secondary hover:text-on-secondary-fixed-variant transition-colors"
              to="/workshops"
            >
              <span>View Full Calendar</span>
              <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {upcomingWorkshops.map((w) => (
              <div
                key={w._id}
                className="bg-surface-container rounded-xl p-space-lg shadow-sm hover:shadow-md transition-all hover:-translate-y-1 flex flex-col justify-between space-y-space-lg"
              >
                <div className="space-y-space-sm">
                  <div className="flex items-center justify-between gap-space-sm">
                    <span
                      className={`px-3 py-1 rounded-full font-label-sm text-label-sm ${
                        w.format === 'online'
                          ? 'bg-tertiary-fixed text-on-tertiary-fixed-variant'
                          : 'bg-secondary-container text-on-secondary-fixed-variant'
                      }`}
                    >
                      {w.locationBadge}
                    </span>
                    <span className="font-title-md text-title-md text-primary">
                      {formatINR(w.price)}
                    </span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">
                    {w.title}
                  </h3>
                  <div className="flex items-center gap-space-xs font-body-sm text-body-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-base">
                      calendar_today
                    </span>
                    <span>{w.dateLabel}</span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    {w.description}
                  </p>
                </div>
                <button
                  onClick={() =>
                    navigate(
                      `/workshops?workshop=${encodeURIComponent(w.title)}#registration-section`
                    )
                  }
                  className="w-full py-2.5 px-4 rounded-lg bg-secondary text-on-secondary font-label-lg text-label-lg hover:bg-on-secondary-fixed-variant transition-colors"
                  type="button"
                >
                  Book Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06 • Community Voices */}
      <section className="w-full py-20 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-margin space-y-space-xl">
          <div className="text-center max-w-2xl mx-auto space-y-space-xs">
            <span className="font-label-md text-label-md uppercase tracking-widest text-primary">
              06 • Community Voices
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">
              Loved by Makers &amp; Collectors
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {[
              {
                quote:
                  '“The Air-Dry Clay Kit was my weekend therapy! Everything arrived thoughtfully packed, and the tutorial made it so easy to sculpt my first vase.”',
                author: 'Ananya Sharma',
                role: 'DIY Enthusiast, Pune',
              },
              {
                quote:
                  '“I bought the Speckled Clay Mug and Boho Macramé Hanging for my reading nook. The craftsmanship is extraordinary and feels so personal.”',
                author: 'Rohan Kulkarni',
                role: 'Craft Collector, Bengaluru',
              },
              {
                quote:
                  '“Attending the live calligraphy workshop was pure joy. The instructor was patient, warm, and I finally feel confident addressing my own cards!”',
                author: 'Priya Nair',
                role: 'Workshop Attendee, Kochi',
              },
            ].map((voice) => (
              <div
                key={voice.author}
                className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm space-y-space-md"
              >
                <div className="flex items-center gap-1 text-primary">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <span
                      key={s}
                      className="material-symbols-outlined material-symbols-filled text-base"
                    >
                      star
                    </span>
                  ))}
                </div>
                <p className="font-body-md text-body-md text-on-surface">
                  {voice.quote}
                </p>
                <div className="pt-space-xs">
                  <p className="font-title-md text-title-md text-on-surface">
                    {voice.author}
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    {voice.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Banner */}
      <section className="w-full py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="bg-tertiary-fixed rounded-xl p-space-xl md:p-16 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-gutter">
            <div className="max-w-xl space-y-space-sm text-center lg:text-left">
              <span className="font-label-md text-label-md uppercase tracking-widest text-on-tertiary-fixed-variant">
                Stay Inspired
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-tertiary-fixed">
                Get Weekly DIY Magic in Your Inbox
              </h2>
              <p className="font-body-md text-body-md text-on-tertiary-fixed-variant">
                Subscribe for fresh craft tutorials, early-bird workshop invites, and 10% off your first handmade order.
              </p>
            </div>
            <form
              onSubmit={handleNewsletter}
              className="w-full lg:w-auto flex flex-col sm:flex-row gap-space-sm min-w-0 lg:min-w-[420px]"
            >
              <input
                className="flex-1 px-4 py-3.5 rounded-lg bg-surface-container-lowest text-on-surface font-body-md text-body-md placeholder:text-on-surface-variant/70 focus:outline-none"
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Your email address"
                required
                type="email"
                value={newsletterEmail}
              />
              <button
                className="px-6 py-3.5 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container hover:text-on-primary-container transition-colors shrink-0"
                type="submit"
              >
                {newsletterSubscribed ? 'Subscribed!' : 'Subscribe'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
