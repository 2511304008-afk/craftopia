import { useEffect, useState } from 'react';
import { api } from '../services/api';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/format';

const KITS_HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCL3uspZrh85alT98TbWSbgmJhrL-k8vndy6dY1Arxvmdxnz8g2SZnfckq3F4YooibT6biQGBR8A29hpY2-WqXSCuxM0AG0PZFm_iHebDHVgchIvi1FyllvYy9VrLqcZddF2BKEmhY00ddJqkr1_5UvzA_pmtchD8_7ZnjRKnvBuhtDiwf2_1hlLbkHHBCsnmMLPfuB_iWl1vhbcHq2Cg8oythR0SKGxn9KjyEcCOU';

export default function CraftKitsPage() {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const [kits, setKits] = useState([]);
  const [filter, setFilter] = useState('all');
  const [expandedGuides, setExpandedGuides] = useState({});
  const [addedKitId, setAddedKitId] = useState('');

  useEffect(() => {
    let active = true;
    const loadKits = async () => {
      try {
        const res = await api.getKits();
        if (active) setKits(res.kits || []);
      } catch (err) {
        console.error('Failed to load craft kits:', err);
      }
    };
    loadKits();
    return () => {
      active = false;
    };
  }, []);

  const visibleKits = kits.filter(
    (kit) => filter === 'all' || kit.category === filter
  );

  const toggleGuide = (id) => {
    setExpandedGuides((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAddKit = async (kit) => {
    const ok = await addToCart({
      itemType: 'kit',
      itemId: kit._id || kit.slug,
      openDrawer: false,
    });
    if (ok) {
      setAddedKitId(kit._id);
      setTimeout(() => setAddedKitId((prev) => (prev === kit._id ? '' : prev)), 1800);
    }
  };

  return (
    <div className="flex flex-col w-full">
      {/* Hero */}
      <section className="relative -mt-20 w-full min-h-[540px] flex items-end overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${KITS_HERO_IMAGE}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-on-surface/85 via-on-surface/40 to-on-surface/20" />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-margin pt-32 pb-16 lg:pb-20">
          <div className="max-w-2xl space-y-space-md">
            <span className="inline-flex items-center gap-space-xs px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-md text-label-md uppercase tracking-wider">
              <span className="material-symbols-outlined text-[16px]">inventory_2</span>
              Curated Studio Boxes
            </span>
            <h1 className="font-display-lg text-display-lg text-surface-container-lowest">
              Craft Kits — Everything You Need in One Box!
            </h1>
            <p className="font-body-lg text-body-lg text-surface-container-low/90 max-w-xl">
              Thoughtfully portioned materials, studio-grade tools, and illustrated step-by-step guides delivered to your doorstep. Unbox, unwind, and create something lasting.
            </p>
            <div className="flex flex-wrap items-center gap-space-md pt-space-sm">
              <a
                className="inline-flex items-center gap-space-sm px-6 py-3 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg shadow-md hover:bg-primary-container hover:text-on-primary-container transition-all"
                href="#kits-grid"
              >
                <span>Explore All 4 Kits</span>
                <span className="material-symbols-outlined text-[20px]">
                  arrow_downward
                </span>
              </a>
              <div className="flex items-center gap-space-sm px-4 py-2.5 rounded-lg bg-surface/90 backdrop-blur-md text-on-surface font-label-md text-label-md">
                <span className="material-symbols-outlined text-primary text-[18px]">
                  local_shipping
                </span>
                <span>Free Studio Shipping across India</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 01 / The Collection */}
      <section className="w-full max-w-7xl mx-auto px-margin py-space-xl lg:py-16" id="kits-grid">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-lg mb-space-xl">
          <div className="space-y-space-xs">
            <p className="font-label-md text-label-md uppercase text-primary tracking-widest">
              01 / The Collection
            </p>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">
              Four Ways to Start Making
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-space-sm">
            {[
              { key: 'all', label: 'All Kits (4)' },
              { key: 'beginner', label: 'Beginner Friendly' },
              { key: 'kids', label: 'Kids & Family' },
            ].map((btn) => (
              <button
                key={btn.key}
                onClick={() => setFilter(btn.key)}
                className={
                  filter === btn.key
                    ? 'px-4 py-2 rounded-full bg-primary text-on-primary font-label-lg text-label-lg transition-all shadow-sm'
                    : 'px-4 py-2 rounded-full bg-surface-container text-on-surface-variant font-label-lg text-label-lg hover:bg-surface-container-high transition-all'
                }
                type="button"
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter">
          {visibleKits.map((kit) => {
            const wished = isInWishlist('kit', kit._id || kit.slug);
            const guideOpen = Boolean(expandedGuides[kit._id]);
            const isAdded = addedKitId === kit._id;

            return (
              <article
                key={kit._id}
                className="group bg-surface-container-low rounded-xl shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-container">
                  <img
                    alt={kit.imageAlt || kit.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    src={kit.image}
                  />
                  <div className="absolute top-4 left-4 flex flex-wrap gap-space-sm">
                    <span className="px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-md text-label-md shadow-sm">
                      {kit.badge}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-md text-label-md shadow-sm">
                      {kit.ageLabel}
                    </span>
                  </div>
                  <button
                    aria-label={`Add ${kit.name} to Wishlist`}
                    onClick={() =>
                      toggleWishlist({ itemType: 'kit', itemId: kit._id || kit.slug })
                    }
                    className={`absolute top-4 right-4 w-10 h-10 rounded-full bg-surface-container-lowest/90 backdrop-blur-sm hover:text-primary flex items-center justify-center shadow-sm transition-colors ${
                      wished ? 'text-primary' : 'text-on-surface-variant'
                    }`}
                    type="button"
                  >
                    <span
                      className={`material-symbols-outlined text-[20px] ${
                        wished ? 'material-symbols-filled' : ''
                      }`}
                    >
                      favorite
                    </span>
                  </button>
                </div>

                <div className="p-space-lg lg:p-space-xl flex-1 flex flex-col justify-between space-y-space-lg">
                  <div className="space-y-space-md">
                    <div className="flex items-start justify-between gap-space-md">
                      <div className="min-w-0">
                        <span className="font-label-sm text-label-sm uppercase text-primary tracking-wider">
                          {kit.subtitle}
                        </span>
                        <h3 className="font-headline-md text-headline-md text-on-surface mt-0.5">
                          {kit.name}
                        </h3>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="font-headline-sm text-headline-sm text-primary">
                          {formatINR(kit.price)}
                        </span>
                        <p className="font-label-sm text-label-sm text-on-surface-variant">
                          {kit.yieldLabel}
                        </p>
                      </div>
                    </div>

                    <div className="bg-surface-container rounded-lg p-space-md space-y-space-sm">
                      <p className="font-label-md text-label-md uppercase text-on-surface-variant tracking-wider">
                        Complete Material List
                      </p>
                      <ul className="grid grid-cols-2 gap-x-space-md gap-y-space-xs font-body-sm text-body-sm text-on-surface">
                        {kit.materials.map((mat, idx) => (
                          <li
                            key={mat}
                            className={`flex items-center gap-space-xs ${
                              kit.materials.length === 5 && idx === 4 ? 'col-span-2' : ''
                            }`}
                          >
                            <span className="material-symbols-outlined text-primary text-[16px]">
                              check_circle
                            </span>
                            <span>{mat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-surface-container-lowest rounded-lg p-space-md space-y-space-sm">
                      <div className="flex items-center justify-between">
                        <span className="font-label-md text-label-md text-on-surface flex items-center gap-space-xs">
                          <span className="material-symbols-outlined text-secondary text-[18px]">
                            menu_book
                          </span>
                          Step-by-Step Guide Preview
                        </span>
                        <button
                          onClick={() => toggleGuide(kit._id)}
                          className="font-label-md text-label-md text-primary hover:underline"
                          type="button"
                        >
                          {guideOpen ? 'Hide Steps' : 'Show Steps'}
                        </button>
                      </div>
                      {guideOpen && (
                        <div className="space-y-space-xs pt-space-xs font-body-sm text-body-sm text-on-surface-variant">
                          {kit.steps.map((s) => (
                            <p key={s.stepNumber}>
                              <strong className="text-on-surface">
                                {s.stepNumber}. {s.title}:
                              </strong>{' '}
                              {s.description}
                            </p>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-space-md pt-space-xs">
                    <button
                      onClick={() => handleAddKit(kit)}
                      className={`flex-1 py-3 px-space-lg rounded-lg font-label-lg text-label-lg transition-all flex items-center justify-center gap-space-sm shadow-sm ${
                        isAdded
                          ? 'bg-secondary text-on-secondary'
                          : 'bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container'
                      }`}
                      type="button"
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        {isAdded ? 'check' : 'shopping_bag'}
                      </span>
                      <span>
                        {isAdded ? 'Added to Bag' : `Add to Cart — ${formatINR(kit.price)}`}
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 02 / Studio Promise */}
      <section className="w-full bg-surface-container-low py-space-xl lg:py-16">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
            <div className="lg:col-span-5 space-y-space-md">
              <p className="font-label-md text-label-md uppercase text-primary tracking-widest">
                02 / Studio Promise
              </p>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                Zero Guesswork. Pure Creative Flow.
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Every Craftopia box is packed by hand in our sunlit studio. We pre-measure materials so there is no waste, test every tool for comfort, and illustrate each step clearly.
              </p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-gutter">
              <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm space-y-space-sm">
                <div className="w-10 h-10 rounded-full bg-primary-fixed text-on-primary-fixed flex items-center justify-center">
                  <span className="material-symbols-outlined text-[20px]">eco</span>
                </div>
                <h3 className="font-title-md text-title-md text-on-surface">
                  Mindful Materials
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Natural soy wax, non-toxic pigments, and recyclable kraft packaging.
                </p>
              </div>
              <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm space-y-space-sm">
                <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-[20px]">
                    auto_stories
                  </span>
                </div>
                <h3 className="font-title-md text-title-md text-on-surface">
                  Illustrated Guides
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Printed step-by-step cards designed for first-time makers.
                </p>
              </div>
              <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm space-y-space-sm">
                <div className="w-10 h-10 rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center">
                  <span className="material-symbols-outlined text-[20px]">redeem</span>
                </div>
                <h3 className="font-title-md text-title-md text-on-surface">
                  Gift-Ready Box
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Arrives neatly tied with twine, ready to gift or unbox yourself.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
