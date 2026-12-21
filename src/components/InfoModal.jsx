import { useEffect } from 'react';
import { X } from 'lucide-react';
import { INFO_MODALS } from '../data/catalog';
import { useScrollLock } from '../hooks/useScrollLock';

/* ==========================================================================
   InfoModal
   Crash-safe informational modal (About, FAQs, Returns, Policies).
   ========================================================================== */
export function InfoModal({ modalKey, onClose }) {
  const content = modalKey ? INFO_MODALS[modalKey] : null;
  useScrollLock(Boolean(content));

  useEffect(() => {
    if (!content) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [content, onClose]);

  if (!content) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
    >
      <div
        onClick={onClose}
        className="animate-fade-in fixed inset-0 bg-[#0B1220]/60"
      />
      <div
        data-scroll-lock-allow
        className="animate-modal-in relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto overscroll-contain rounded-3xl bg-white p-6 shadow-2xl sm:p-7"
      >
        <div className="flex items-start justify-between gap-4">
          <h2
            id="info-modal-title"
            className="font-display text-2xl font-extrabold text-[#0B1220]"
          >
            {content.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#F4F6FA] text-[#0B1220] transition hover:bg-slate-200"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {content.body && (
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
            {content.body.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        )}

        {content.items && (
          <div className="mt-4 space-y-3">
            {content.items.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-[#F4F6FA] p-4 text-sm"
              >
                <p className="font-bold text-[#0B1220]">{item.q}</p>
                <p className="mt-1 leading-relaxed text-slate-600">{item.a}</p>
              </div>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          style={{ backgroundColor: '#0B1220', color: '#FFFFFF' }}
          className="mt-6 h-10.5 w-full rounded-full text-sm font-semibold transition hover:brightness-125"
        >
          Got it
        </button>
      </div>
    </div>
  );
}
