import { useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/format';

export default function WishlistDrawer() {
  const navigate = useNavigate();
  const {
    wishlist,
    isWishlistOpen,
    setIsWishlistOpen,
    toggleWishlist,
    addToCart,
  } = useStore();

  const handleOpenItem = (item) => {
    setIsWishlistOpen(false);
    if (item.itemType === 'tutorial') {
      navigate(`/diy-tutorials?tutorial=${encodeURIComponent(item.slug)}`);
    } else if (item.itemType === 'kit') {
      navigate('/craft-kits');
    } else {
      navigate('/craft-shop');
    }
  };

  return (
    <>
      <div
        onClick={() => setIsWishlistOpen(false)}
        className={`fixed inset-0 z-50 bg-on-surface/30 backdrop-blur-sm transition-opacity duration-300 ${
          isWishlistOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />
      <aside
        className={`fixed inset-y-0 right-0 z-50 w-full max-w-md bg-surface-container-lowest shadow-xl transform transition-transform duration-300 flex flex-col ${
          isWishlistOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-space-lg bg-surface-container-low flex items-center justify-between">
          <div className="flex items-center gap-space-sm">
            <span className="material-symbols-outlined material-symbols-filled text-primary">
              favorite
            </span>
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Saved Favourites ({wishlist.length})
            </h2>
          </div>
          <button
            aria-label="Close Wishlist"
            onClick={() => setIsWishlistOpen(false)}
            className="p-2 rounded-full bg-surface-container-lowest text-on-surface-variant hover:text-on-surface transition-colors"
            type="button"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-space-lg space-y-space-md">
          {wishlist.length === 0 ? (
            <div className="py-space-xl text-center space-y-space-sm">
              <span
                className="material-symbols-outlined text-on-surface-variant"
                style={{ fontSize: '40px' }}
              >
                favorite
              </span>
              <p className="font-title-md text-title-md text-on-surface">
                Your wishlist is empty
              </p>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Tap the heart on any handmade item, kit, or DIY tutorial to save it here.
              </p>
            </div>
          ) : (
            wishlist.map((item) => (
              <div
                key={`${item.itemType}-${item.itemId}`}
                className="flex gap-space-md p-space-sm rounded-xl bg-surface-container-low"
              >
                <img
                  alt={item.title}
                  className="w-20 h-20 rounded-lg object-cover shrink-0 bg-surface-container cursor-pointer"
                  onClick={() => handleOpenItem(item)}
                  src={item.image}
                />
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-space-xs">
                    <div className="min-w-0">
                      <span className="font-label-sm text-label-sm uppercase text-secondary">
                        {item.badge || item.itemType}
                      </span>
                      <h4
                        onClick={() => handleOpenItem(item)}
                        className="font-title-md text-title-md text-on-surface truncate cursor-pointer hover:text-primary"
                      >
                        {item.title}
                      </h4>
                    </div>
                    <button
                      aria-label="Remove from wishlist"
                      onClick={() =>
                        toggleWishlist({ itemType: item.itemType, itemId: item.itemId })
                      }
                      className="text-on-surface-variant hover:text-error transition-colors"
                      type="button"
                    >
                      <span className="material-symbols-outlined text-[18px]">close</span>
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-space-xs">
                    <span className="font-label-lg text-label-lg text-primary">
                      {item.itemType === 'tutorial' ? 'Free Guide' : formatINR(item.price)}
                    </span>
                    {item.itemType === 'tutorial' ? (
                      <button
                        onClick={() => handleOpenItem(item)}
                        className="px-3 py-1.5 rounded-lg bg-secondary-container text-on-secondary-container font-label-md text-label-md hover:bg-secondary hover:text-on-secondary transition-colors"
                        type="button"
                      >
                        Open Guide
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          addToCart({
                            itemType: item.itemType,
                            itemId: item.itemId,
                            openDrawer: true,
                          });
                          setIsWishlistOpen(false);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-primary text-on-primary font-label-md text-label-md hover:bg-primary-container transition-colors"
                        type="button"
                      >
                        Add to Bag
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </>
  );
}
