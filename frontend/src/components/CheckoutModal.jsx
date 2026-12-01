import { useEffect, useState } from 'react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/format';

export default function CheckoutModal() {
  const { user } = useAuth();
  const { cart, isCheckoutOpen, setIsCheckoutOpen, fetchCart, showToast } = useStore();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    addressLine: '',
    city: '',
    state: '',
    pincode: '',
    paymentMethod: 'UPI',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  useEffect(() => {
    if (user && isCheckoutOpen) {
      setForm((prev) => ({
        ...prev,
        fullName: prev.fullName || user.name || '',
        email: prev.email || user.email || '',
        phone: prev.phone || user.phone || '',
      }));
    }
  }, [user, isCheckoutOpen]);

  if (!isCheckoutOpen) return null;

  const closeModal = () => {
    setIsCheckoutOpen(false);
    setConfirmedOrder(null);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await api.createOrder(form);
      setConfirmedOrder(res.order);
      await fetchCart();
      showToast(`Order ${res.order.orderNumber} confirmed!`);
    } catch (err) {
      setError(err.message || 'Could not place order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-on-surface/40 backdrop-blur-sm"
        onClick={closeModal}
      />
      <div className="relative z-10 w-full max-w-2xl bg-surface-container-lowest rounded-xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="p-space-lg bg-surface-container-low flex items-center justify-between border-b border-outline-variant/40">
          <div className="flex items-center gap-space-sm">
            <span className="material-symbols-outlined text-primary">local_shipping</span>
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              {confirmedOrder ? 'Order Confirmed' : 'Studio Checkout'}
            </h2>
          </div>
          <button
            aria-label="Close Checkout"
            onClick={closeModal}
            className="p-2 rounded-full bg-surface-container-lowest text-on-surface-variant hover:text-on-surface"
            type="button"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="p-space-lg overflow-y-auto space-y-space-lg">
          {confirmedOrder ? (
            <div className="space-y-space-lg text-center py-space-md">
              <div className="w-16 h-16 mx-auto rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center">
                <span className="material-symbols-outlined material-symbols-filled text-3xl">
                  verified
                </span>
              </div>
              <div className="space-y-space-xs">
                <p className="font-label-md text-label-md uppercase tracking-widest text-primary">
                  Order #{confirmedOrder.orderNumber}
                </p>
                <h3 className="font-headline-md text-headline-md text-on-surface">
                  Thank you, {confirmedOrder.customer.fullName}!
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-md mx-auto">
                  Our artisans have received your order and will wrap each piece with eco-friendly honeycomb packaging.
                </p>
              </div>
              <div className="bg-surface-container-low rounded-xl p-space-md text-left space-y-space-sm">
                <div className="flex justify-between font-body-sm text-body-sm">
                  <span className="text-on-surface-variant">Shipping To</span>
                  <span className="text-on-surface font-medium">
                    {confirmedOrder.customer.city}, {confirmedOrder.customer.state} —{' '}
                    {confirmedOrder.customer.pincode}
                  </span>
                </div>
                <div className="flex justify-between font-body-sm text-body-sm">
                  <span className="text-on-surface-variant">Payment Method</span>
                  <span className="text-on-surface font-medium">
                    {confirmedOrder.paymentMethod}
                  </span>
                </div>
                <div className="flex justify-between font-title-md text-title-md pt-2 border-t border-outline-variant/40">
                  <span>Total Paid</span>
                  <span className="text-primary">{formatINR(confirmedOrder.total)}</span>
                </div>
              </div>
              <button
                onClick={closeModal}
                className="px-6 py-3 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-colors"
                type="button"
              >
                Continue Exploring Craftopia
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-space-md">
              {error && (
                <div className="p-3 rounded-lg bg-error-container text-on-error-container font-body-sm text-body-sm">
                  {error}
                </div>
              )}

              <div className="bg-surface-container-low rounded-xl p-space-md space-y-space-xs">
                <p className="font-label-md text-label-md uppercase text-primary">
                  Order Summary ({cart.itemCount} items)
                </p>
                <div className="flex items-center justify-between font-body-sm text-body-sm text-on-surface-variant">
                  <span>Subtotal + Studio Packaging</span>
                  <span>
                    {formatINR(cart.subtotal)} +{' '}
                    {cart.shipping === 0 ? 'Free' : formatINR(cart.shipping)}
                  </span>
                </div>
                <div className="flex items-center justify-between font-title-lg text-title-lg text-on-surface pt-1">
                  <span>Order Total</span>
                  <span className="text-primary">{formatINR(cart.total)}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
                <div className="space-y-1">
                  <label className="font-label-lg text-label-lg text-on-surface">
                    Full Name
                  </label>
                  <input
                    required
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Ananya Sharma"
                    className="w-full px-4 py-2.5 rounded-lg bg-surface-container-low text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-label-lg text-label-lg text-on-surface">
                    Email
                  </label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="ananya@example.com"
                    className="w-full px-4 py-2.5 rounded-lg bg-surface-container-low text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
                <div className="space-y-1">
                  <label className="font-label-lg text-label-lg text-on-surface">
                    Phone Number
                  </label>
                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-2.5 rounded-lg bg-surface-container-low text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-label-lg text-label-lg text-on-surface">
                    Payment Method
                  </label>
                  <select
                    value={form.paymentMethod}
                    onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg bg-surface-container-low text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="UPI">UPI / Instant Pay</option>
                    <option value="Card">Credit / Debit Card</option>
                    <option value="Cash on Delivery">Cash on Delivery</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-label-lg text-label-lg text-on-surface">
                  Street Address
                </label>
                <input
                  required
                  value={form.addressLine}
                  onChange={(e) => setForm({ ...form, addressLine: e.target.value })}
                  placeholder="12th Main Road, Indiranagar"
                  className="w-full px-4 py-2.5 rounded-lg bg-surface-container-low text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-md">
                <div className="space-y-1">
                  <label className="font-label-lg text-label-lg text-on-surface">City</label>
                  <input
                    required
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    placeholder="Bengaluru"
                    className="w-full px-4 py-2.5 rounded-lg bg-surface-container-low text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-label-lg text-label-lg text-on-surface">
                    State
                  </label>
                  <input
                    required
                    value={form.state}
                    onChange={(e) => setForm({ ...form, state: e.target.value })}
                    placeholder="Karnataka"
                    className="w-full px-4 py-2.5 rounded-lg bg-surface-container-low text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-label-lg text-label-lg text-on-surface">
                    PIN Code
                  </label>
                  <input
                    required
                    value={form.pincode}
                    onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                    placeholder="560038"
                    className="w-full px-4 py-2.5 rounded-lg bg-surface-container-low text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <button
                disabled={submitting}
                type="submit"
                className="w-full py-3.5 rounded-xl bg-primary text-on-primary font-label-lg text-label-lg shadow-md hover:bg-primary-container transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
              >
                <span>{submitting ? 'Confirming Order...' : `Place Order — ${formatINR(cart.total)}`}</span>
                <span className="material-symbols-outlined">check_circle</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
