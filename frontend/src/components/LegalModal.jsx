import { useStore } from '../context/StoreContext';

export default function LegalModal() {
  const { legalModalType, setLegalModalType } = useStore();

  if (!legalModalType) return null;

  const isPrivacy = legalModalType === 'privacy';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-on-surface/40 backdrop-blur-sm"
        onClick={() => setLegalModalType(null)}
      />
      <div className="relative z-10 w-full max-w-lg bg-surface-container-lowest rounded-xl shadow-2xl overflow-hidden">
        <div className="p-space-lg bg-surface-container-low flex items-center justify-between border-b border-outline-variant/40">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
          </h2>
          <button
            aria-label="Close"
            onClick={() => setLegalModalType(null)}
            className="p-2 rounded-full bg-surface-container-lowest text-on-surface-variant hover:text-on-surface"
            type="button"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        <div className="p-space-lg space-y-space-md font-body-sm text-body-sm text-on-surface-variant">
          {isPrivacy ? (
            <>
              <p>
                Craftopia respects your creative privacy. Information collected during orders, workshop bookings, and newsletter sign-ups is used solely to fulfill your handmade deliveries and studio sessions.
              </p>
              <p>
                We never sell or share your email address, shipping information, or phone number with third-party advertisers.
              </p>
            </>
          ) : (
            <>
              <p>
                All handmade products are crafted in small batches; subtle variations in glaze, grain, and botanical placement celebrate authentic handiwork.
              </p>
              <p>
                Workshop seats can be rescheduled or transferred up to 48 hours prior to the session start time. Ready-to-ship orders dispatch within 2–3 business days across India.
              </p>
            </>
          )}
          <button
            onClick={() => setLegalModalType(null)}
            className="w-full py-2.5 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-colors"
            type="button"
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
}
