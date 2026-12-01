import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/format';

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateCartQty,
    removeCartItem,
    setIsCheckoutOpen,
  } = useStore();

  const handleCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <>
      <div
        onClick={() => setIsCartOpen(false)}
        className={`fixed inset-0 z-50 bg-on-surface/30 backdrop-blur-sm transition-opacity duration-300 ${
          isCartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />
      <aside
        className={`fixed inset-y-0 right-0 z-50 w-full max-w-md bg-surface-container-lowest shadow-xl transform transition-transform duration-300 flex flex-col ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-space-lg bg-surface-container-low flex items-center justify-between">
          <div className="flex items-center gap-space-sm">
            <span className="material-symbols-outlined text-primary">shopping_bag</span>
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Your Craft Bag
            </h2>
          </div>
          <button
            aria-label="Close Cart"
            onClick={() => setIsCartOpen(false)}
            className="p-2 rounded-full bg-surface-container-lowest text-on-surface-variant hover:text-on-surface transition-colors"
            type="button"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-space-lg space-y-space-md">
          {cart.items.length === 0 ? (
            <div className="py-space-xl text-center space-y-space-sm">
              <span
                className="material-symbols-outlined text-on-surface-variant"
                style={{ fontSize: '40px' }}
              >
                shopping_bag
              </span>
              <p className="font-title-md text-title-md text-on-surface">
                Your craft bag is empty
              </p>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Explore our handmade treasures to add items.
              </p>
            </div>
          ) : (
            cart.items.map((item) => (
              <div
                key={item._id || `${item.itemType}-${item.itemId}`}
                className="flex gap-space-md p-space-sm rounded-xl bg-surface-container-low"
              >
                <img
                  alt={item.name}
                  className="w-20 h-20 rounded-lg object-cover shrink-0 bg-surface-container"
                  src={item.image}
                />
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-space-xs">
                    <div className="min-w-0">
                      <h4 className="font-title-md text-title-md text-on-surface truncate">
                        {item.name}
                      </h4>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">
                        {item.category}
                      </span>
                    </div>
                    <button
                      aria-label="Remove item"
                      onClick={() => removeCartItem(item._id || item.itemId)}
                      className="text-on-surface-variant hover:text-error transition-colors"
                      type="button"
                    >
                      <span
                        className="material-symbols-outlined"
                        style={{ fontSize: '18px' }}
                      >
                        delete
                      </span>
                    </button>
                  </div>
                  <div className="flex items-center justify-between pt-space-xs">
                    <span className="font-label-lg text-label-lg text-primary">
                      {formatINR(item.price * item.qty)}
                    </span>
                    <div className="flex items-center gap-space-xs bg-surface-container-lowest rounded-lg px-1.5 py-0.5 shadow-sm">
                      <button
                        aria-label="Decrease quantity"
                        onClick={() => updateCartQty(item._id || item.itemId, item.qty - 1)}
                        className="w-6 h-6 flex items-center justify-center text-on-surface-variant hover:text-primary"
                        type="button"
                      >
                        <span
                          className="material-symbols-outlined"
                          style={{ fontSize: '16px' }}
                        >
                          remove
                        </span>
                      </button>
                      <span className="font-label-lg text-label-lg text-on-surface w-5 text-center">
                        {item.qty}
                      </span>
                      <button
                        aria-label="Increase quantity"
                        onClick={() => updateCartQty(item._id || item.itemId, item.qty + 1)}
                        className="w-6 h-6 flex items-center justify-center text-on-surface-variant hover:text-primary"
                        type="button"
                      >
                        <span
                          className="material-symbols-outlined"
                          style={{ fontSize: '16px' }}
                        >
                          add
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-space-lg bg-surface-container-low space-y-space-md">
          <div className="space-y-space-xs">
            <div className="flex items-center justify-between font-body-md text-body-md text-on-surface-variant">
              <span>Subtotal</span>
              <span>{formatINR(cart.subtotal)}</span>
            </div>
            <div className="flex items-center justify-between font-body-sm text-body-sm text-secondary">
              <span>Artisan Packaging &amp; Shipping</span>
              <span>
                {cart.items.length === 0
                  ? 'Free'
                  : cart.shipping === 0
                  ? 'Free'
                  : formatINR(cart.shipping)}
              </span>
            </div>
            <div className="flex items-center justify-between pt-space-sm font-title-lg text-title-lg text-on-surface">
              <span>Total</span>
              <span className="text-primary">{formatINR(cart.total)}</span>
            </div>
          </div>
          <button
            disabled={cart.items.length === 0}
            onClick={handleCheckout}
            className="w-full py-3.5 rounded-xl bg-primary text-on-primary font-label-lg text-label-lg shadow-md hover:bg-primary-container hover:text-on-primary-container transition-all flex items-center justify-center gap-space-sm disabled:opacity-50 disabled:cursor-not-allowed"
            type="button"
          >
            <span>Proceed to Checkout</span>
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>
      </aside>
    </>
  );
}
