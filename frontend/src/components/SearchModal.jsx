import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/format';

export default function SearchModal() {
  const navigate = useNavigate();
  const { isSearchOpen, setIsSearchOpen, setSelectedProduct } = useStore();
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState({
    products: [],
    kits: [],
    tutorials: [],
    workshops: [],
  });

  useEffect(() => {
    if (!isSearchOpen) return;
    const trimmed = query.trim();
    if (!trimmed) {
      setResults({ products: [], kits: [], tutorials: [], workshops: [] });
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const data = await api.globalSearch(trimmed);
        setResults(data);
      } catch (_err) {
        // ignore transient search errors
      } finally {
        setLoading(false);
      }
    }, 220);

    return () => clearTimeout(timer);
  }, [query, isSearchOpen]);

  if (!isSearchOpen) return null;

  const hasResults =
    results.products.length > 0 ||
    results.kits.length > 0 ||
    results.tutorials.length > 0 ||
    results.workshops.length > 0;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
      <div
        className="fixed inset-0 bg-on-surface/40 backdrop-blur-sm"
        onClick={() => setIsSearchOpen(false)}
      />
      <div className="relative z-10 w-full max-w-2xl bg-surface-container-lowest rounded-xl shadow-2xl overflow-hidden border border-outline-variant/40">
        <div className="flex items-center gap-space-sm px-space-lg py-space-md bg-surface-container-low border-b border-outline-variant/40">
          <span className="material-symbols-outlined text-primary">search</span>
          <input
            autoFocus
            className="flex-1 bg-transparent font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none"
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search handmade crafts, DIY kits, tutorials, or workshops..."
            type="text"
            value={query}
          />
          <button
            aria-label="Close Search"
            className="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant"
            onClick={() => setIsSearchOpen(false)}
            type="button"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-space-lg space-y-space-lg">
          {!query.trim() ? (
            <div className="space-y-space-sm">
              <p className="font-label-md text-label-md uppercase tracking-wider text-on-surface-variant">
                Quick Explore
              </p>
              <div className="flex flex-wrap gap-space-sm">
                {[
                  { label: 'Terracotta Earrings', q: 'Terracotta' },
                  { label: 'Candle Kit', q: 'Candle' },
                  { label: 'Resin Art', q: 'Resin' },
                  { label: 'Macramé', q: 'Macrame' },
                  { label: 'Pottery', q: 'Pottery' },
                ].map((chip) => (
                  <button
                    key={chip.label}
                    onClick={() => setQuery(chip.q)}
                    className="px-3 py-1.5 rounded-full bg-surface-container text-on-surface font-label-md text-label-md hover:bg-primary-fixed transition-colors"
                    type="button"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>
          ) : loading ? (
            <p className="font-body-sm text-body-sm text-on-surface-variant text-center py-6">
              Searching sunlit studio catalog...
            </p>
          ) : !hasResults ? (
            <p className="font-body-sm text-body-sm text-on-surface-variant text-center py-6">
              No matches found for &ldquo;{query}&rdquo;. Try searching for clay, candle, resin, or painting.
            </p>
          ) : (
            <>
              {results.products.length > 0 && (
                <div className="space-y-space-xs">
                  <p className="font-label-md text-label-md uppercase text-primary">
                    Handmade Products
                  </p>
                  {results.products.map((p) => (
                    <button
                      key={p._id}
                      onClick={() => {
                        setIsSearchOpen(false);
                        setSelectedProduct(p);
                        navigate('/craft-shop');
                      }}
                      className="w-full flex items-center justify-between gap-space-md p-2 rounded-lg hover:bg-surface-container-low text-left transition-colors"
                      type="button"
                    >
                      <div className="flex items-center gap-space-sm min-w-0">
                        <img
                          alt={p.name}
                          className="w-11 h-11 rounded-lg object-cover shrink-0"
                          src={p.image}
                        />
                        <div className="min-w-0">
                          <p className="font-title-md text-title-md text-on-surface truncate">
                            {p.name}
                          </p>
                          <p className="font-body-sm text-body-sm text-on-surface-variant">
                            {p.category}
                          </p>
                        </div>
                      </div>
                      <span className="font-label-lg text-label-lg text-primary shrink-0">
                        {formatINR(p.price)}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {results.kits.length > 0 && (
                <div className="space-y-space-xs">
                  <p className="font-label-md text-label-md uppercase text-primary">
                    Craft Kits
                  </p>
                  {results.kits.map((k) => (
                    <button
                      key={k._id}
                      onClick={() => {
                        setIsSearchOpen(false);
                        navigate('/craft-kits');
                      }}
                      className="w-full flex items-center justify-between gap-space-md p-2 rounded-lg hover:bg-surface-container-low text-left transition-colors"
                      type="button"
                    >
                      <div className="flex items-center gap-space-sm min-w-0">
                        <img
                          alt={k.name}
                          className="w-11 h-11 rounded-lg object-cover shrink-0"
                          src={k.image}
                        />
                        <div className="min-w-0">
                          <p className="font-title-md text-title-md text-on-surface truncate">
                            {k.name}
                          </p>
                          <p className="font-body-sm text-body-sm text-on-surface-variant">
                            {k.subtitle}
                          </p>
                        </div>
                      </div>
                      <span className="font-label-lg text-label-lg text-primary shrink-0">
                        {formatINR(k.price)}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {results.tutorials.length > 0 && (
                <div className="space-y-space-xs">
                  <p className="font-label-md text-label-md uppercase text-secondary">
                    DIY Tutorials
                  </p>
                  {results.tutorials.map((t) => (
                    <button
                      key={t._id}
                      onClick={() => {
                        setIsSearchOpen(false);
                        navigate(`/diy-tutorials?tutorial=${encodeURIComponent(t.slug)}`);
                      }}
                      className="w-full flex items-center justify-between gap-space-md p-2 rounded-lg hover:bg-surface-container-low text-left transition-colors"
                      type="button"
                    >
                      <div className="flex items-center gap-space-sm min-w-0">
                        <img
                          alt={t.title}
                          className="w-11 h-11 rounded-lg object-cover shrink-0"
                          src={t.image}
                        />
                        <div className="min-w-0">
                          <p className="font-title-md text-title-md text-on-surface truncate">
                            {t.title}
                          </p>
                          <p className="font-body-sm text-body-sm text-on-surface-variant capitalize">
                            {t.level} • {t.duration}
                          </p>
                        </div>
                      </div>
                      <span className="material-symbols-outlined text-secondary">
                        arrow_forward
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {results.workshops.length > 0 && (
                <div className="space-y-space-xs">
                  <p className="font-label-md text-label-md uppercase text-secondary">
                    Workshops
                  </p>
                  {results.workshops.map((w) => (
                    <button
                      key={w._id}
                      onClick={() => {
                        setIsSearchOpen(false);
                        navigate(
                          `/workshops?workshop=${encodeURIComponent(w.title)}#registration-section`
                        );
                      }}
                      className="w-full flex items-center justify-between gap-space-md p-2 rounded-lg hover:bg-surface-container-low text-left transition-colors"
                      type="button"
                    >
                      <div className="flex items-center gap-space-sm min-w-0">
                        <img
                          alt={w.title}
                          className="w-11 h-11 rounded-lg object-cover shrink-0"
                          src={w.image}
                        />
                        <div className="min-w-0">
                          <p className="font-title-md text-title-md text-on-surface truncate">
                            {w.title}
                          </p>
                          <p className="font-body-sm text-body-sm text-on-surface-variant">
                            {w.dateLabel} • {w.locationDetail}
                          </p>
                        </div>
                      </div>
                      <span className="font-label-lg text-label-lg text-primary shrink-0">
                        {formatINR(w.price)}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
