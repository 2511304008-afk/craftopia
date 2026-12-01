import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { useStore } from '../context/StoreContext';
import { CRAFTOPIA_LOGO_URL } from '../utils/format';

export default function Footer() {
  const { showToast, setLegalModalType } = useStore();
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [subscribedLabel, setSubscribedLabel] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    try {
      const res = await api.subscribeNewsletter({ email: email.trim(), source: 'footer' });
      setEmail('');
      setSubscribedLabel(true);
      showToast(res.message || 'Subscribed to Craftopia Sunlit Studio!');
      setTimeout(() => setSubscribedLabel(false), 2500);
    } catch (err) {
      showToast(err.message || 'Could not subscribe right now', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="w-full bg-surface-container-low pt-space-xl pb-space-lg">
      <div className="max-w-7xl mx-auto px-margin">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter pb-space-xl">
          <div className="lg:col-span-4 space-y-space-md">
            <div className="flex items-center gap-space-sm">
              <img
                alt="Craftopia Logo"
                className="h-8 w-auto object-contain"
                src={CRAFTOPIA_LOGO_URL}
              />
              <span className="font-headline-sm text-headline-sm text-on-surface">
                Craftopia
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant max-w-xs">
              Your Imagination, Your Creation! Discover handmade treasures, curated craft kits, and step-by-step DIY tutorials.
            </p>
            <div className="flex items-center gap-space-md pt-space-xs">
              <a
                className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
                href="https://instagram.com"
                rel="noreferrer"
                target="_blank"
              >
                Instagram
              </a>
              <a
                className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
                href="https://pinterest.com"
                rel="noreferrer"
                target="_blank"
              >
                Pinterest
              </a>
              <a
                className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
                href="https://facebook.com"
                rel="noreferrer"
                target="_blank"
              >
                Facebook
              </a>
              <a
                className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
                href="https://youtube.com"
                rel="noreferrer"
                target="_blank"
              >
                YouTube
              </a>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-space-sm">
            <h3 className="font-title-md text-title-md text-on-surface">Quick Links</h3>
            <ul className="space-y-space-xs">
              <li>
                <Link
                  className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
                  to="/"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
                  to="/workshops"
                >
                  Workshops
                </Link>
              </li>
              <li>
                <Link
                  className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
                  to="/about-us"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
                  to="/contact"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-space-sm">
            <h3 className="font-title-md text-title-md text-on-surface">Shop &amp; Learn</h3>
            <ul className="space-y-space-xs">
              <li>
                <Link
                  className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
                  to="/craft-shop"
                >
                  Craft Shop
                </Link>
              </li>
              <li>
                <Link
                  className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
                  to="/craft-kits"
                >
                  Craft Kits
                </Link>
              </li>
              <li>
                <Link
                  className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
                  to="/diy-tutorials"
                >
                  DIY Tutorials
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-space-sm">
            <h3 className="font-title-md text-title-md text-on-surface">
              Join Our Sunlit Studio
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Get weekly DIY inspiration, workshop invites, and seasonal craft kit releases.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-space-sm pt-space-xs">
              <input
                className="flex-1 px-space-md py-space-sm rounded-lg bg-surface-container-lowest text-on-surface font-body-sm text-body-sm placeholder:text-on-surface-variant/70 focus:outline-none focus:ring-2 focus:ring-primary"
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                type="email"
                value={email}
              />
              <button
                className="px-space-md py-space-sm rounded-lg bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container hover:text-on-primary-container transition-colors disabled:opacity-60"
                disabled={submitting}
                type="submit"
              >
                {subscribedLabel ? 'Subscribed!' : submitting ? 'Saving...' : 'Subscribe'}
              </button>
            </form>
          </div>
        </div>

        <div className="pt-space-lg flex flex-col sm:flex-row items-center justify-between gap-space-md text-on-surface-variant font-body-sm text-body-sm">
          <p>© 2026 Craftopia. All Rights Reserved.</p>
          <div className="flex items-center gap-space-lg">
            <Link className="hover:text-on-surface transition-colors" to="/contact">
              Customer Support
            </Link>
            <button
              className="hover:text-on-surface transition-colors"
              onClick={() => setLegalModalType('privacy')}
              type="button"
            >
              Privacy Policy
            </button>
            <button
              className="hover:text-on-surface transition-colors"
              onClick={() => setLegalModalType('terms')}
              type="button"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
