import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useStore } from '../context/StoreContext';
import { CRAFTOPIA_LOGO_URL, DEFAULT_AVATAR_URL } from '../utils/format';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/craft-shop', label: 'Craft Shop' },
  { to: '/diy-tutorials', label: 'DIY Tutorials' },
  { to: '/craft-kits', label: 'Craft Kits' },
  { to: '/workshops', label: 'Workshops' },
  { to: '/about-us', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { user } = useAuth();
  const {
    cart,
    wishlist,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsSearchOpen,
    setIsAuthOpen,
  } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface/90 backdrop-blur-xl border-b border-outline-variant/50">
      <div className="h-20 max-w-7xl mx-auto px-margin flex items-center justify-between gap-gutter">
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-space-sm shrink-0"
        >
          <img
            alt="Craftopia Logo"
            className="h-8 w-auto object-contain"
            src={CRAFTOPIA_LOGO_URL}
          />
          <span className="font-headline-sm text-headline-sm text-on-surface tracking-tight">
            Craftopia
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-space-lg">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                isActive
                  ? 'transition-colors bg-primary-container text-on-primary-container px-3 py-1.5 rounded-lg font-semibold font-label-lg text-label-lg'
                  : 'font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-colors'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-space-md shrink-0">
          <button
            aria-label="Search"
            onClick={() => setIsSearchOpen(true)}
            className="p-2 rounded-full text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"
            type="button"
          >
            <span className="material-symbols-outlined">search</span>
          </button>

          <button
            aria-label="Wishlist"
            onClick={() => setIsWishlistOpen(true)}
            className="relative p-2 rounded-full text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"
            type="button"
          >
            <span className="material-symbols-outlined">favorite</span>
            {wishlist.length > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-primary" />
            )}
          </button>

          <button
            aria-label="Shopping Cart"
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 rounded-full text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"
            type="button"
          >
            <span className="material-symbols-outlined">shopping_bag</span>
            <span className="absolute top-0.5 right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-primary text-on-primary font-label-sm text-label-sm flex items-center justify-center">
              {cart.itemCount || 0}
            </span>
          </button>

          <button
            aria-label="User Profile"
            onClick={() => setIsAuthOpen(true)}
            className="ml-1 rounded-full p-0.5 hover:bg-surface-container-high transition-colors flex items-center gap-2"
            type="button"
          >
            <img
              alt={user ? user.name : 'Profile'}
              className="w-8 h-8 rounded-full object-cover"
              src={user?.avatar || DEFAULT_AVATAR_URL}
            />
          </button>

          <button
            aria-label="Toggle Menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-full text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"
            type="button"
          >
            <span className="material-symbols-outlined">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-surface border-t border-outline-variant/40 px-margin py-space-md space-y-space-xs shadow-lg">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                isActive
                  ? 'block px-4 py-2.5 rounded-lg bg-primary-container text-on-primary-container font-label-lg text-label-lg'
                  : 'block px-4 py-2.5 rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface font-label-lg text-label-lg transition-colors'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}
