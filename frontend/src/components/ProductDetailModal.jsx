import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/format';

export default function ProductDetailModal() {
  const {
    selectedProduct,
    setSelectedProduct,
    addToCart,
    toggleWishlist,
    isInWishlist,
  } = useStore();

  if (!selectedProduct) return null;

  const isWished = isInWishlist('product', selectedProduct._id || selectedProduct.slug);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-on-surface/40 backdrop-blur-sm"
        onClick={() => setSelectedProduct(null)}
      />
      <div className="relative z-10 w-full max-w-3xl bg-surface-container-lowest rounded-xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 max-h-[90vh]">
        <div className="relative aspect-square md:aspect-auto bg-surface-container">
          <img
            alt={selectedProduct.imageAlt || selectedProduct.name}
            className="w-full h-full object-cover"
            src={selectedProduct.image}
          />
          <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-secondary-container/95 text-on-secondary-container font-label-sm text-label-sm">
            {selectedProduct.category}
          </span>
        </div>

        <div className="p-space-lg flex flex-col justify-between overflow-y-auto space-y-space-md">
          <div className="space-y-space-md">
            <div className="flex items-start justify-between gap-space-sm">
              <div>
                <span className="font-label-md text-label-md uppercase tracking-wider text-primary">
                  Crafted by {selectedProduct.artisanName || 'Craftopia Studio'}
                </span>
                <h2 className="font-headline-md text-headline-md text-on-surface mt-1">
                  {selectedProduct.name}
                </h2>
              </div>
              <button
                aria-label="Close details"
                onClick={() => setSelectedProduct(null)}
                className="p-2 rounded-full bg-surface-container-low text-on-surface-variant hover:text-on-surface"
                type="button"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="flex items-center justify-between">
              <span className="font-headline-sm text-headline-sm text-primary">
                {formatINR(selectedProduct.price)}
              </span>
              <div className="flex items-center gap-1 text-primary">
                <span className="material-symbols-outlined material-symbols-filled text-base">
                  star
                </span>
                <span className="font-label-lg text-label-lg text-on-surface">
                  {Number(selectedProduct.rating || 4.8).toFixed(1)}
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  ({selectedProduct.reviewsCount || 24} reviews)
                </span>
              </div>
            </div>

            <p className="font-body-md text-body-md text-on-surface-variant">
              {selectedProduct.description}
            </p>

            {selectedProduct.materials?.length > 0 && (
              <div className="bg-surface-container-low rounded-lg p-space-md space-y-space-xs">
                <p className="font-label-md text-label-md uppercase text-on-surface-variant">
                  Materials &amp; Craftsmanship
                </p>
                <ul className="space-y-1 font-body-sm text-body-sm text-on-surface">
                  {selectedProduct.materials.map((mat) => (
                    <li key={mat} className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary text-[16px]">
                        check_circle
                      </span>
                      <span>{mat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {selectedProduct.dimensions && (
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                <strong className="text-on-surface">Dimensions:</strong>{' '}
                {selectedProduct.dimensions}
              </p>
            )}
          </div>

          <div className="flex items-center gap-space-sm pt-space-sm">
            <button
              onClick={() => {
                addToCart({
                  itemType: 'product',
                  itemId: selectedProduct._id || selectedProduct.slug,
                  openDrawer: true,
                });
                setSelectedProduct(null);
              }}
              className="flex-1 py-3 px-4 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-colors flex items-center justify-center gap-2"
              type="button"
            >
              <span className="material-symbols-outlined text-[18px]">
                add_shopping_cart
              </span>
              <span>Add to Cart</span>
            </button>
            <button
              aria-label="Toggle Wishlist"
              onClick={() =>
                toggleWishlist({
                  itemType: 'product',
                  itemId: selectedProduct._id || selectedProduct.slug,
                })
              }
              className={`p-3 rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors ${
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
          </div>
        </div>
      </div>
    </div>
  );
}
