import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { api } from '../services/api';
import { useAuth } from './AuthContext';

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const { user } = useAuth();
  const [cart, setCart] = useState({
    items: [],
    itemCount: 0,
    subtotal: 0,
    shipping: 0,
    total: 0,
  });
  const [wishlist, setWishlist] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [legalModalType, setLegalModalType] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, variant = 'success') => {
    setToast({ id: Date.now(), message, variant });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  const fetchCart = useCallback(async () => {
    try {
      const data = await api.getCart();
      setCart(data);
    } catch (_err) {
      // Backend might be offline during isolated UI preview
    }
  }, []);

  const fetchWishlist = useCallback(async () => {
    try {
      const data = await api.getWishlist();
      setWishlist(data.items || []);
    } catch (_err) {
      // Ignore if backend unavailable
    }
  }, []);

  useEffect(() => {
    fetchCart();
    fetchWishlist();
  }, [fetchCart, fetchWishlist, user]);

  const addToCart = async ({ itemType = 'product', itemId, qty = 1, openDrawer = true }) => {
    try {
      const data = await api.addToCart({ itemType, itemId, qty });
      setCart(data);
      if (openDrawer) setIsCartOpen(true);
      showToast('Added to your Craft Bag');
      return true;
    } catch (err) {
      showToast(err.message || 'Could not add item to bag', 'error');
      return false;
    }
  };

  const updateCartQty = async (itemId, qty) => {
    try {
      const data = await api.updateCartQty(itemId, qty);
      setCart(data);
    } catch (err) {
      showToast(err.message || 'Could not update quantity', 'error');
    }
  };

  const removeCartItem = async (itemId) => {
    try {
      const data = await api.removeCartItem(itemId);
      setCart(data);
    } catch (err) {
      showToast(err.message || 'Could not remove item', 'error');
    }
  };

  const toggleWishlist = async ({ itemType = 'product', itemId }) => {
    try {
      const res = await api.toggleWishlist({ itemType, itemId });
      setWishlist(res.items || []);
      showToast(res.added ? 'Saved to Wishlist' : 'Removed from Wishlist');
      return res.added;
    } catch (err) {
      showToast(err.message || 'Could not update wishlist', 'error');
      return false;
    }
  };

  const isInWishlist = useCallback(
    (itemType, itemIdOrSlug) =>
      wishlist.some(
        (w) =>
          w.itemType === itemType &&
          (w.itemId === String(itemIdOrSlug) || w.slug === String(itemIdOrSlug))
      ),
    [wishlist]
  );

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        isCartOpen,
        setIsCartOpen,
        isWishlistOpen,
        setIsWishlistOpen,
        isSearchOpen,
        setIsSearchOpen,
        isAuthOpen,
        setIsAuthOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        selectedProduct,
        setSelectedProduct,
        legalModalType,
        setLegalModalType,
        toast,
        showToast,
        fetchCart,
        fetchWishlist,
        addToCart,
        updateCartQty,
        removeCartItem,
        toggleWishlist,
        isInWishlist,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
