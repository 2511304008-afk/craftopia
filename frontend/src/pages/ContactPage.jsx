import { useRef, useState } from 'react';
import { api } from '../services/api';
import { useStore } from '../context/StoreContext';

const FAQS = [
  {
    question: 'How long does it take to dispatch handmade orders?',
    answer:
      'Every handmade item is crafted in small batches at our studio. Ready-to-ship pieces are dispatched within 2–3 business days. Made-to-order ceramics and custom embroidery pieces take 7–10 business days to finish, glaze, and pack safely.',
  },
  {
    question: 'Do you ship craft kits and handmade goods across India?',
    answer:
      'Yes! We ship across all major cities and towns in India using trusted courier partners. Metro deliveries typically arrive in 3–5 business days, while other locations take 5–8 business days. Fragile ceramics are double-boxed with eco-friendly honeycomb wrap.',
  },
  {
    question: 'How do I access DIY tutorials after purchasing?',
    answer:
      'Once you enroll in a DIY tutorial or purchase a craft kit, you receive an instant email with a private link to your step-by-step video lessons and downloadable pattern PDFs. You retain lifetime access to revisit any technique at your own pace.',
  },
  {
    question: 'What is included inside a Craftopia Craft Kit?',
    answer:
      'Each kit is thoughtfully curated so you can start creating right out of the box. It includes all pre-measured raw materials (such as air-dry clay, organic cotton threads, or natural pigments), essential studio tools, a printed illustrated guide, and QR access to our companion video tutorial.',
  },
  {
    question: 'Can I reschedule or cancel a studio workshop booking?',
    answer:
      'We understand plans change! You can reschedule your workshop seat or request a full studio credit up to 48 hours before the session begins. Simply reply to your booking confirmation email or call us at +91 98765 43210.',
  },
];

export default function ContactPage() {
  const { showToast } = useStore();
  const successRef = useRef(null);

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: 'handmade-order',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await api.submitContact(form);
      setSubmitted(true);
      setForm({
        fullName: '',
        email: '',
        phone: '',
        subject: 'handmade-order',
        message: '',
      });
      showToast(res.message || 'Message received!');
      setTimeout(() => {
        successRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 100);
    } catch (err) {
      showToast(err.message || 'Could not send message', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col w-full">
      {/* Hero Banner */}
      <section className="relative w-full overflow-hidden py-space-xl">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary-fixed/40 blur-3xl pointer-events-none" />
        <div className="absolute top-32 -left-20 w-72 h-72 rounded-full bg-secondary-fixed/50 blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-margin relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-end">
            <div className="lg:col-span-8 space-y-space-md">
              <div className="inline-flex items-center gap-space-sm px-space-md py-space-xs rounded-full bg-secondary-container text-on-secondary-container">
                <span className="material-symbols-outlined material-symbols-filled text-base">
                  spa
                </span>
                <span className="font-label-md text-label-md uppercase">
                  Sunlit Studio • Bengaluru
                </span>
              </div>
              <h1 className="font-display-lg text-display-lg text-on-surface">
                Get in Touch — We Would Love to Hear From You
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Whether you have a question about a custom handmade piece, a craft kit, or an upcoming weekend workshop, our studio team is here to help.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Direct Inquiry + Studio Details */}
      <section className="w-full pb-space-xl">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
            <div className="lg:col-span-7 bg-surface-container-lowest rounded-xl p-space-xl shadow-md">
              <div className="flex items-center justify-between gap-space-md mb-space-lg">
                <div>
                  <span className="font-label-md text-label-md uppercase text-primary">
                    01 / Direct Inquiry
                  </span>
                  <h2 className="font-headline-md text-headline-md text-on-surface mt-space-xs">
                    Send Us a Note
                  </h2>
                </div>
                <div className="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center text-on-primary-fixed-variant shrink-0">
                  <span className="material-symbols-outlined">edit_note</span>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-space-lg">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-lg">
                  <div className="space-y-space-xs">
                    <label
                      className="block font-label-lg text-label-lg text-on-surface"
                      htmlFor="full-name"
                    >
                      Full Name
                    </label>
                    <input
                      className="w-full px-space-md py-3 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md placeholder:text-on-surface-variant/60 focus:outline-none focus:bg-surface-container transition-colors"
                      id="full-name"
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Aarav Sharma"
                      required
                      type="text"
                      value={form.fullName}
                    />
                  </div>
                  <div className="space-y-space-xs">
                    <label
                      className="block font-label-lg text-label-lg text-on-surface"
                      htmlFor="email-address"
                    >
                      Email Address
                    </label>
                    <input
                      className="w-full px-space-md py-3 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md placeholder:text-on-surface-variant/60 focus:outline-none focus:bg-surface-container transition-colors"
                      id="email-address"
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="aarav@example.in"
                      required
                      type="email"
                      value={form.email}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-lg">
                  <div className="space-y-space-xs">
                    <label
                      className="block font-label-lg text-label-lg text-on-surface"
                      htmlFor="phone-number"
                    >
                      Phone Number
                    </label>
                    <input
                      className="w-full px-space-md py-3 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md placeholder:text-on-surface-variant/60 focus:outline-none focus:bg-surface-container transition-colors"
                      id="phone-number"
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98765 00000"
                      type="tel"
                      value={form.phone}
                    />
                  </div>
                  <div className="space-y-space-xs">
                    <label
                      className="block font-label-lg text-label-lg text-on-surface"
                      htmlFor="subject"
                    >
                      Subject
                    </label>
                    <select
                      className="w-full px-space-md py-3 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md focus:outline-none focus:bg-surface-container transition-colors"
                      id="subject"
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      value={form.subject}
                    >
                      <option value="handmade-order">Handmade Order Inquiry</option>
                      <option value="craft-kit">Craft Kit Contents &amp; Bulk Orders</option>
                      <option value="workshop">Workshop Booking</option>
                      <option value="tutorial">DIY Tutorial Access</option>
                      <option value="other">General Studio Question</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-space-xs">
                  <label
                    className="block font-label-lg text-label-lg text-on-surface"
                    htmlFor="message"
                  >
                    Message
                  </label>
                  <textarea
                    className="w-full px-space-md py-3 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md placeholder:text-on-surface-variant/60 focus:outline-none focus:bg-surface-container transition-colors resize-none"
                    id="message"
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about the project, order, or workshop you have in mind..."
                    required
                    rows="5"
                    value={form.message}
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-md pt-space-sm">
                  <p className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-space-xs">
                    <span className="material-symbols-outlined text-base text-secondary">
                      schedule
                    </span>
                    Typical reply within 24 studio hours
                  </p>
                  <button
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-space-sm px-space-xl py-3.5 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg shadow-sm hover:bg-primary-container hover:text-on-primary-container transition-all cursor-pointer disabled:opacity-60"
                    type="submit"
                  >
                    <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                    <span className="material-symbols-outlined text-lg">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </form>

              {submitted && (
                <div
                  ref={successRef}
                  className="mt-space-lg p-space-lg rounded-xl bg-secondary-container text-on-secondary-container flex items-start gap-space-md"
                >
                  <span className="material-symbols-outlined material-symbols-filled text-2xl shrink-0">
                    check_circle
                  </span>
                  <div>
                    <h3 className="font-title-md text-title-md">
                      Thank you for reaching out!
                    </h3>
                    <p className="font-body-sm text-body-sm mt-space-xs">
                      Your note has arrived at our sunlit studio. One of our makers will reply to your email shortly.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-5 space-y-space-lg">
              <div className="bg-surface-container rounded-xl p-space-xl space-y-space-lg">
                <div>
                  <span className="font-label-md text-label-md uppercase text-primary">
                    02 / Studio Details
                  </span>
                  <h2 className="font-headline-md text-headline-md text-on-surface mt-space-xs">
                    Visit or Call Us
                  </h2>
                </div>
                <div className="space-y-space-md">
                  <a
                    className="flex items-start gap-space-md p-space-md rounded-lg bg-surface-container-lowest hover:shadow-sm transition-all group"
                    href="mailto:hello@craftopia.in"
                  >
                    <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-on-primary-fixed-variant shrink-0">
                      <span className="material-symbols-outlined text-xl">mail</span>
                    </div>
                    <div className="min-w-0">
                      <p className="font-label-md text-label-md text-on-surface-variant uppercase">
                        Email
                      </p>
                      <p className="font-title-md text-title-md text-on-surface group-hover:text-primary transition-colors truncate">
                        hello@craftopia.in
                      </p>
                    </div>
                  </a>

                  <a
                    className="flex items-start gap-space-md p-space-md rounded-lg bg-surface-container-lowest hover:shadow-sm transition-all group"
                    href="tel:+919876543210"
                  >
                    <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed-variant shrink-0">
                      <span className="material-symbols-outlined text-xl">call</span>
                    </div>
                    <div className="min-w-0">
                      <p className="font-label-md text-label-md text-on-surface-variant uppercase">
                        Phone
                      </p>
                      <p className="font-title-md text-title-md text-on-surface group-hover:text-primary transition-colors">
                        +91 98765 43210
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-space-md p-space-md rounded-lg bg-surface-container-lowest">
                    <div className="w-10 h-10 rounded-full bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed-variant shrink-0">
                      <span className="material-symbols-outlined text-xl">schedule</span>
                    </div>
                    <div className="min-w-0">
                      <p className="font-label-md text-label-md text-on-surface-variant uppercase">
                        Studio Hours
                      </p>
                      <p className="font-title-md text-title-md text-on-surface">
                        Tue – Sun, 10:00 AM – 7:00 PM IST
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Closed Mondays for kiln firing &amp; restocking
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-space-sm">
                  <p className="font-label-md text-label-md text-on-surface-variant uppercase mb-space-md">
                    Follow Our Makers
                  </p>
                  <div className="grid grid-cols-2 gap-space-sm">
                    <a
                      className="flex items-center gap-space-sm p-space-md rounded-lg bg-surface-container-lowest text-on-surface hover:bg-primary hover:text-on-primary transition-colors"
                      href="https://instagram.com"
                      rel="noreferrer"
                      target="_blank"
                    >
                      <span className="material-symbols-outlined text-xl">
                        photo_camera
                      </span>
                      <span className="font-label-lg text-label-lg">Instagram</span>
                    </a>
                    <a
                      className="flex items-center gap-space-sm p-space-md rounded-lg bg-surface-container-lowest text-on-surface hover:bg-primary hover:text-on-primary transition-colors"
                      href="https://pinterest.com"
                      rel="noreferrer"
                      target="_blank"
                    >
                      <span className="material-symbols-outlined text-xl">bookmark</span>
                      <span className="font-label-lg text-label-lg">Pinterest</span>
                    </a>
                    <a
                      className="flex items-center gap-space-sm p-space-md rounded-lg bg-surface-container-lowest text-on-surface hover:bg-primary hover:text-on-primary transition-colors"
                      href="https://facebook.com"
                      rel="noreferrer"
                      target="_blank"
                    >
                      <span className="material-symbols-outlined text-xl">public</span>
                      <span className="font-label-lg text-label-lg">Facebook</span>
                    </a>
                    <a
                      className="flex items-center gap-space-sm p-space-md rounded-lg bg-surface-container-lowest text-on-surface hover:bg-primary hover:text-on-primary transition-colors"
                      href="https://youtube.com"
                      rel="noreferrer"
                      target="_blank"
                    >
                      <span className="material-symbols-outlined text-xl">
                        play_circle
                      </span>
                      <span className="font-label-lg text-label-lg">YouTube</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-surface-container-low rounded-xl overflow-hidden shadow-sm">
                <div
                  className="w-full h-48 bg-cover bg-center"
                  style={{
                    backgroundImage:
                      "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBBGmmkZ7zHO1Lm-_ORBeJW2atC-jOsP_J6rsXqY9VupaF5JlVG-6HAzWcZApXMxXtXAPrAx40eHnfRtwx296fWPpp-hbVTuZdANb5C3Dgsbydg3KVdgj32IPt9SbER8s757eE1HXzvW7qAMW1y66fBbd-Zjd_HUbd4magA5Hx0iBJFN0iq_BDUYFcDFe43KhmFkD8qxGsJkNEtOydKUR0BNiJC2Lty7iBYJI0OcDE')",
                  }}
                />
                <div className="p-space-md flex items-center justify-between gap-space-md">
                  <div>
                    <p className="font-title-md text-title-md text-on-surface">
                      Craftopia Sunlit Studio
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      12th Main Road, Indiranagar, Bengaluru 560038
                    </p>
                  </div>
                  <span className="material-symbols-outlined text-primary">
                    location_on
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full py-space-xl bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
            <div className="lg:col-span-4 space-y-space-md">
              <span className="font-label-md text-label-md uppercase text-primary">
                03 / Common Questions
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                Frequently Asked Questions
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Everything you need to know about our handmade treasures, pan-India shipping, craft kits, and studio workshops.
              </p>
              <div className="pt-space-sm">
                <img
                  alt="Warm sunlit artisan craft studio table"
                  className="w-full h-56 object-cover rounded-xl shadow-sm"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCRmMl4A1sKhn1NAAy4454LI-NBo8zB2vKqZSO6MBj3xWKs0X-wmR75AkwbLTJe_BQMWDo-1AT4y1Fxhv4XSiO0OIrOOvP_1Wym6zfdJ4gST9ito6tdtg-Y_tmRhYkinSInVotdNLLJZwxCbVqX4L8H3cwT_Dl2s-Q8j_7M5-XrqNlNqrK8nCDu-R8k0m9pFoDxRLqrUlr7ckoKn3E_afviFJYxGKcw4tkiO2kta_8"
                />
              </div>
            </div>

            <div className="lg:col-span-8 space-y-space-md">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={faq.question}
                    className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden"
                  >
                    <button
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                      className="w-full px-space-lg py-space-lg flex items-center justify-between gap-space-md text-left cursor-pointer"
                      type="button"
                    >
                      <span className="font-title-lg text-title-lg text-on-surface">
                        {faq.question}
                      </span>
                      <span
                        className={`material-symbols-outlined text-primary transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      >
                        expand_more
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-space-lg pb-space-lg">
                        <p className="font-body-md text-body-md text-on-surface-variant">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
