import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/format';

export default function WorkshopsPage() {
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const { showToast } = useStore();
  const registrationRef = useRef(null);

  const [workshops, setWorkshops] = useState([]);
  const [allWorkshops, setAllWorkshops] = useState([]);
  const [filter, setFilter] = useState('all');
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    workshopTitle: 'Candle Making Workshop',
  });
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const [pageRes, allRes] = await Promise.all([
          api.getWorkshops(),
          api.getWorkshops({ scope: 'all' }),
        ]);
        if (!active) return;
        setWorkshops(pageRes.workshops || []);
        setAllWorkshops(allRes.workshops || []);

        const requested = searchParams.get('workshop');
        if (requested) {
          setForm((prev) => ({ ...prev, workshopTitle: requested }));
          setTimeout(() => {
            registrationRef.current?.scrollIntoView({
              behavior: 'smooth',
              block: 'start',
            });
          }, 150);
        }
      } catch (err) {
        console.error('Failed to load workshops:', err);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [searchParams]);

  useEffect(() => {
    if (user) {
      setForm((prev) => ({
        ...prev,
        fullName: prev.fullName || user.name || '',
        email: prev.email || user.email || '',
        phone: prev.phone || user.phone || '',
      }));
    }
  }, [user]);

  const counts = useMemo(() => {
    const online = workshops.filter((w) => w.format === 'online').length;
    const offline = workshops.filter((w) => w.format === 'offline').length;
    return { all: workshops.length, online, offline };
  }, [workshops]);

  const visibleWorkshops = workshops.filter(
    (w) => filter === 'all' || w.format === filter
  );

  const handleBookClick = (workshopTitle) => {
    setForm((prev) => ({ ...prev, workshopTitle }));
    setSuccessMessage('');
    setErrorMessage('');
    registrationRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');
    setSubmitting(true);
    try {
      const res = await api.registerWorkshop(form);
      setSuccessMessage(res.message);
      showToast('Workshop spot reserved!');
      if (res.workshop) {
        setWorkshops((prev) =>
          prev.map((w) => (w._id === res.workshop._id ? res.workshop : w))
        );
        setAllWorkshops((prev) =>
          prev.map((w) => (w._id === res.workshop._id ? res.workshop : w))
        );
      }
      setForm((prev) => ({
        ...prev,
        fullName: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || '',
      }));
    } catch (err) {
      const msg = err.message || 'Could not complete registration.';
      setErrorMessage(msg);
      showToast(msg, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col w-full">
      {/* Header & Format Tabs */}
      <section className="w-full max-w-7xl mx-auto px-margin pt-space-xl pb-space-lg">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-lg">
          <div className="max-w-2xl space-y-space-sm">
            <div className="flex items-center gap-space-sm text-primary font-label-md text-label-md uppercase tracking-widest">
              <span>01</span>
              <span>•</span>
              <span>Sunlit Studio Calendar</span>
            </div>
            <h1 className="font-display-lg text-display-lg text-on-surface">
              Creative Workshops &amp; Upcoming Events
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              Hands-on sessions led by independent makers. Join us in our sunlit studios or craft along live from home.
            </p>
          </div>
          <div
            aria-label="Filter workshops by format"
            className="flex flex-wrap items-center gap-space-sm bg-surface-container p-1.5 rounded-full self-start lg:self-end"
            role="tablist"
          >
            {[
              { key: 'all', label: `All (${counts.all || 6})` },
              { key: 'online', label: `Online (${counts.online || 2})` },
              { key: 'offline', label: `Offline (${counts.offline || 4})` },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setFilter(tab.key)}
                className={
                  filter === tab.key
                    ? 'px-5 py-2 rounded-full font-label-lg text-label-lg bg-primary text-on-primary shadow-sm transition-all'
                    : 'px-5 py-2 rounded-full font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-all'
                }
                type="button"
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Workshops Grid */}
      <section className="w-full max-w-7xl mx-auto px-margin pb-space-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {visibleWorkshops.map((w) => {
            const isOnline = w.format === 'online';
            return (
              <article
                key={w._id}
                className="group bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-container">
                  <img
                    alt={w.imageAlt || w.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    src={w.image}
                  />
                  <span
                    className={`absolute top-3 left-3 px-3 py-1 rounded-full font-label-md text-label-md shadow-sm ${
                      isOnline
                        ? 'bg-secondary-container text-on-secondary-container'
                        : 'bg-tertiary-fixed text-on-tertiary-fixed'
                    }`}
                  >
                    {w.locationBadge}
                  </span>
                </div>

                <div className="p-space-lg flex flex-col flex-1 justify-between gap-space-md">
                  <div className="space-y-space-sm">
                    <div className="flex items-start justify-between gap-space-sm">
                      <h2 className="font-headline-sm text-headline-sm text-on-surface">
                        {w.title}
                      </h2>
                      <span className="font-title-lg text-title-lg text-primary shrink-0">
                        {formatINR(w.price)}
                      </span>
                    </div>
                    <div className="space-y-1.5 pt-1">
                      <div className="flex items-center gap-2 text-on-surface-variant font-body-sm text-body-sm">
                        <span className="material-symbols-outlined text-[18px] text-primary">
                          calendar_today
                        </span>
                        <span>{w.dateLabel}</span>
                      </div>
                      <div className="flex items-center gap-2 text-on-surface-variant font-body-sm text-body-sm">
                        <span className="material-symbols-outlined text-[18px] text-secondary">
                          {isOnline ? 'videocam' : 'location_on'}
                        </span>
                        <span>{w.locationDetail}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-space-sm space-y-space-md">
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-label-md text-label-md px-2.5 py-1 rounded-full ${
                          isOnline
                            ? 'text-secondary bg-secondary-container/60'
                            : 'text-primary bg-primary-fixed/60'
                        }`}
                      >
                        {w.seatsLeft > 0 ? `${w.seatsLeft} seats left` : 'Sold out'}
                      </span>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">
                        {w.perks}
                      </span>
                    </div>
                    <button
                      disabled={w.seatsLeft <= 0}
                      onClick={() => handleBookClick(w.title)}
                      className="w-full py-3 px-space-md rounded-lg bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container hover:text-on-primary-container transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                      type="button"
                    >
                      <span>{w.seatsLeft > 0 ? 'Book Now' : 'Waitlist Full'}</span>
                      <span className="material-symbols-outlined text-[18px]">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 02 • Reserve Your Seat */}
      <section
        ref={registrationRef}
        className="w-full bg-surface-container-low py-space-xl"
        id="registration-section"
      >
        <div className="max-w-7xl mx-auto px-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
            <div className="lg:col-span-5 space-y-space-lg">
              <div className="space-y-space-sm">
                <div className="flex items-center gap-space-sm text-primary font-label-md text-label-md uppercase tracking-widest">
                  <span>02</span>
                  <span>•</span>
                  <span>Reserve Your Seat</span>
                </div>
                <h2 className="font-headline-lg text-headline-lg text-on-surface">
                  Workshop Registration
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Small-batch sessions ensure personal guidance from our resident artists. Complete the form to lock in your spot.
                </p>
              </div>
              <div className="bg-surface-container rounded-xl p-space-lg space-y-space-md">
                <div className="flex items-start gap-space-md">
                  <div className="w-10 h-10 rounded-full bg-primary-fixed text-on-primary-fixed flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined">palette</span>
                  </div>
                  <div>
                    <h3 className="font-title-md text-title-md text-on-surface">
                      All Materials Provided
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Offline guests enjoy studio tools &amp; refreshments; online attendees receive a curated supply list.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-space-md">
                  <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined">event_available</span>
                  </div>
                  <div>
                    <h3 className="font-title-md text-title-md text-on-surface">
                      Flexible Rescheduling
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Plans changed? Transfer your seat to another upcoming session up to 48 hours prior.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-surface-container-lowest rounded-xl shadow-md p-space-lg lg:p-space-xl">
              <form onSubmit={handleSubmit} className="space-y-space-md">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
                  <div className="space-y-1.5">
                    <label
                      className="block font-label-lg text-label-lg text-on-surface"
                      htmlFor="full-name"
                    >
                      Full Name
                    </label>
                    <input
                      className="w-full px-space-md py-3 rounded-lg bg-surface text-on-surface font-body-md text-body-md placeholder:text-on-surface-variant/60 focus:outline-none focus:bg-surface-container-low transition-colors"
                      id="full-name"
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="e.g., Ananya Sharma"
                      required
                      type="text"
                      value={form.fullName}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      className="block font-label-lg text-label-lg text-on-surface"
                      htmlFor="email-address"
                    >
                      Email Address
                    </label>
                    <input
                      className="w-full px-space-md py-3 rounded-lg bg-surface text-on-surface font-body-md text-body-md placeholder:text-on-surface-variant/60 focus:outline-none focus:bg-surface-container-low transition-colors"
                      id="email-address"
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="ananya@example.com"
                      required
                      type="email"
                      value={form.email}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
                  <div className="space-y-1.5">
                    <label
                      className="block font-label-lg text-label-lg text-on-surface"
                      htmlFor="phone-number"
                    >
                      Phone Number
                    </label>
                    <input
                      className="w-full px-space-md py-3 rounded-lg bg-surface text-on-surface font-body-md text-body-md placeholder:text-on-surface-variant/60 focus:outline-none focus:bg-surface-container-low transition-colors"
                      id="phone-number"
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      required
                      type="tel"
                      value={form.phone}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      className="block font-label-lg text-label-lg text-on-surface"
                      htmlFor="selected-workshop"
                    >
                      Selected Workshop
                    </label>
                    <select
                      className="w-full px-space-md py-3 rounded-lg bg-surface text-on-surface font-body-md text-body-md focus:outline-none focus:bg-surface-container-low transition-colors"
                      id="selected-workshop"
                      onChange={(e) =>
                        setForm({ ...form, workshopTitle: e.target.value })
                      }
                      required
                      value={form.workshopTitle}
                    >
                      {allWorkshops.map((opt) => (
                        <option key={opt._id} value={opt.title}>
                          {opt.title} ({formatINR(opt.price)})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="pt-space-sm">
                  <button
                    disabled={submitting}
                    className="w-full py-3.5 px-space-lg rounded-lg bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container hover:text-on-primary-container shadow-sm transition-all flex items-center justify-center gap-2 disabled:opacity-60"
                    type="submit"
                  >
                    <span>
                      {submitting ? 'Reserving Spot...' : 'Confirm Registration'}
                    </span>
                    <span className="material-symbols-outlined text-[20px]">
                      check_circle
                    </span>
                  </button>
                </div>
              </form>

              {errorMessage && (
                <div className="mt-space-md p-space-md rounded-xl bg-error-container text-on-error-container font-body-sm text-body-sm">
                  {errorMessage}
                </div>
              )}

              {successMessage && (
                <div className="mt-space-md p-space-md rounded-xl bg-secondary-container text-on-secondary-container flex items-start gap-space-md">
                  <span className="material-symbols-outlined material-symbols-filled text-[24px] shrink-0">
                    verified
                  </span>
                  <div className="space-y-1">
                    <h3 className="font-title-md text-title-md">Seat Reserved!</h3>
                    <p className="font-body-sm text-body-sm">{successMessage}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
