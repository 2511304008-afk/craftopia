import { useEffect, useState } from 'react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useStore } from '../context/StoreContext';
import { DEFAULT_AVATAR_URL, formatINR } from '../utils/format';

export default function AuthModal() {
  const { user, login, register, logout } = useAuth();
  const { isAuthOpen, setIsAuthOpen, showToast } = useStore();

  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [orders, setOrders] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [loadingActivity, setLoadingActivity] = useState(false);

  useEffect(() => {
    if (!isAuthOpen) return;
    setError('');
    const loadActivity = async () => {
      setLoadingActivity(true);
      try {
        const [ordersRes, regRes] = await Promise.all([
          api.getOrders(),
          api.getWorkshopRegistrations(),
        ]);
        setOrders(ordersRes.orders || []);
        setRegistrations(regRes.registrations || []);
      } catch (_err) {
        // ignore if backend unreachable
      } finally {
        setLoadingActivity(false);
      }
    };
    loadActivity();
  }, [isAuthOpen, user]);

  if (!isAuthOpen) return null;

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      if (mode === 'login') {
        const loggedUser = await login(email, password);
        showToast(`Welcome back, ${loggedUser.name}!`);
      } else {
        const created = await register({ name, email, phone, password });
        showToast(`Welcome to Craftopia, ${created.name}!`);
      }
      setPassword('');
    } catch (err) {
      setError(err.message || 'Authentication failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleUseDemo = () => {
    setMode('login');
    setEmail('ananya@craftopia.in');
    setPassword('Craftopia@2026');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-on-surface/40 backdrop-blur-sm"
        onClick={() => setIsAuthOpen(false)}
      />
      <div className="relative z-10 w-full max-w-xl bg-surface-container-lowest rounded-xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="p-space-lg bg-surface-container-low flex items-center justify-between border-b border-outline-variant/40">
          <div className="flex items-center gap-space-sm">
            <img
              alt="Maker Profile"
              className="w-9 h-9 rounded-full object-cover"
              src={user?.avatar || DEFAULT_AVATAR_URL}
            />
            <div>
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                {user ? user.name : 'Maker Account'}
              </h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                {user ? user.email : 'Sign in to sync your craft bag, orders & workshops'}
              </p>
            </div>
          </div>
          <button
            aria-label="Close Account Modal"
            onClick={() => setIsAuthOpen(false)}
            className="p-2 rounded-full bg-surface-container-lowest text-on-surface-variant hover:text-on-surface"
            type="button"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="p-space-lg overflow-y-auto space-y-space-lg">
          {!user ? (
            <div className="space-y-space-md">
              <div className="flex gap-space-sm bg-surface-container p-1 rounded-lg">
                <button
                  onClick={() => setMode('login')}
                  className={`flex-1 py-2 rounded-lg font-label-lg text-label-lg transition-colors ${
                    mode === 'login'
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'text-on-surface-variant'
                  }`}
                  type="button"
                >
                  Sign In
                </button>
                <button
                  onClick={() => setMode('register')}
                  className={`flex-1 py-2 rounded-lg font-label-lg text-label-lg transition-colors ${
                    mode === 'register'
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'text-on-surface-variant'
                  }`}
                  type="button"
                >
                  Create Account
                </button>
              </div>

              {error && (
                <div className="p-3 rounded-lg bg-error-container text-on-error-container font-body-sm text-body-sm">
                  {error}
                </div>
              )}

              <form onSubmit={handleAuthSubmit} className="space-y-space-md">
                {mode === 'register' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
                    <div className="space-y-1">
                      <label className="font-label-lg text-label-lg text-on-surface">
                        Full Name
                      </label>
                      <input
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ananya Sharma"
                        className="w-full px-4 py-2.5 rounded-lg bg-surface-container-low text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-label-lg text-label-lg text-on-surface">
                        Phone Number
                      </label>
                      <input
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-2.5 rounded-lg bg-surface-container-low text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-1">
                  <label className="font-label-lg text-label-lg text-on-surface">
                    Email Address
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ananya@craftopia.in"
                    className="w-full px-4 py-2.5 rounded-lg bg-surface-container-low text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-label-lg text-label-lg text-on-surface">
                    Password
                  </label>
                  <input
                    required
                    type="password"
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    className="w-full px-4 py-2.5 rounded-lg bg-surface-container-low text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <button
                  disabled={submitting}
                  type="submit"
                  className="w-full py-3 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-colors disabled:opacity-60"
                >
                  {submitting
                    ? 'Please wait...'
                    : mode === 'login'
                    ? 'Sign In to Studio'
                    : 'Join Craftopia'}
                </button>
              </form>

              <div className="flex items-center justify-between p-3 rounded-lg bg-surface-container-low">
                <div className="text-xs text-on-surface-variant">
                  <span className="font-semibold text-on-surface">Demo Maker:</span>{' '}
                  ananya@craftopia.in / Craftopia@2026
                </div>
                <button
                  onClick={handleUseDemo}
                  className="font-label-md text-label-md text-primary hover:underline shrink-0"
                  type="button"
                >
                  Fill Demo
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between p-space-md rounded-xl bg-surface-container-low">
              <div>
                <p className="font-title-md text-title-md text-on-surface">
                  Signed in as {user.name}
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {user.phone || 'Craftopia Studio Member'}
                </p>
              </div>
              <button
                onClick={() => {
                  logout();
                  showToast('Signed out');
                }}
                className="px-4 py-2 rounded-lg bg-surface-container-high text-on-surface font-label-lg text-label-lg hover:bg-error-container hover:text-on-error-container transition-colors"
                type="button"
              >
                Sign Out
              </button>
            </div>
          )}

          <div className="space-y-space-md pt-space-xs border-t border-outline-variant/40">
            <h3 className="font-headline-sm text-headline-sm text-on-surface">
              Recent Orders &amp; Workshop Bookings
            </h3>
            {loadingActivity ? (
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Loading your studio activity...
              </p>
            ) : orders.length === 0 && registrations.length === 0 ? (
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                No orders or workshop bookings recorded yet in this session.
              </p>
            ) : (
              <div className="space-y-space-sm">
                {orders.map((ord) => (
                  <div
                    key={ord._id}
                    className="p-3 rounded-lg bg-surface-container-low flex items-center justify-between gap-space-sm"
                  >
                    <div>
                      <p className="font-title-md text-title-md text-on-surface">
                        Order #{ord.orderNumber}
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        {ord.items.length} item(s) • {ord.status}
                      </p>
                    </div>
                    <span className="font-label-lg text-label-lg text-primary">
                      {formatINR(ord.total)}
                    </span>
                  </div>
                ))}
                {registrations.map((reg) => (
                  <div
                    key={reg._id}
                    className="p-3 rounded-lg bg-secondary-container/40 flex items-center justify-between gap-space-sm"
                  >
                    <div>
                      <p className="font-title-md text-title-md text-on-surface">
                        {reg.workshopTitle}
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Pass {reg.registrationCode} • {reg.status}
                      </p>
                    </div>
                    <span className="font-label-lg text-label-lg text-secondary">
                      {formatINR(reg.price)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
