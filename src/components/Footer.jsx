import { ArrowUpRight } from 'lucide-react';
import { NexoraLogo } from './NexoraLogo';

/* ==========================================================================
   Footer
   Section 8: High-contrast dark Midnight footer using explicit universal hex
   text colors so every link is crisp on all mobile & desktop browsers.
   ========================================================================== */
export function Footer({ onSelectCategory, onOpenInfo, onScrollToSection }) {
  return (
    <footer
      style={{ backgroundColor: '#0B1220', color: '#E2E8F0' }}
      className="cv-auto mt-16 pb-24 md:pb-0"
    >
      <div className="mx-auto max-w-[1520px] px-5 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid grid-cols-2 gap-8 sm:gap-10 lg:grid-cols-4">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <NexoraLogo inverted />
            <p
              style={{ color: '#CBD5E1' }}
              className="mt-3.5 max-w-xs text-sm leading-relaxed"
            >
              Upgrade your everyday with a smarter, calmer electronics and
              lifestyle shopping experience.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h3
              style={{ color: '#FFFFFF' }}
              className="font-display text-sm font-bold uppercase tracking-wider"
            >
              Shop
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              {['Mobiles', 'Laptops', 'Audio', 'Wearables', 'Accessories'].map(
                (cat) => (
                  <li key={cat}>
                    <button
                      type="button"
                      onClick={() => onSelectCategory(cat)}
                      style={{ color: '#CBD5E1' }}
                      className="transition hover:text-white"
                    >
                      {cat}
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3
              style={{ color: '#FFFFFF' }}
              className="font-display text-sm font-bold uppercase tracking-wider"
            >
              Customer Care
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              {[
                { label: 'FAQs', key: 'faqs' },
                { label: 'Easy Returns', key: 'returns' },
                { label: 'Contact Support', key: 'contact' },
                { label: 'Featured Deals', scroll: 'featured-deals' },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() =>
                      link.scroll
                        ? onScrollToSection(link.scroll)
                        : onOpenInfo(link.key)
                    }
                    style={{ color: '#CBD5E1' }}
                    className="transition hover:text-white"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Legal */}
          <div className="col-span-2 lg:col-span-1">
            <h3
              style={{ color: '#FFFFFF' }}
              className="font-display text-sm font-bold uppercase tracking-wider"
            >
              Company
            </h3>
            <ul className="mt-3.5 flex flex-wrap gap-x-6 gap-y-2.5 text-sm lg:flex-col lg:gap-y-2.5">
              {[
                { label: 'About Nexora', key: 'about' },
                { label: 'Privacy Policy', key: 'privacy' },
                { label: 'Terms & Conditions', key: 'terms' },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => onOpenInfo(link.key)}
                    style={{ color: '#CBD5E1' }}
                    className="transition hover:text-white"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li>
                <a
                  href="https://github.com/ek-coder/Nexora"
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: '#CBD5E1' }}
                  className="inline-flex items-center gap-1 transition hover:text-white"
                >
                  GitHub Repository
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          style={{ borderColor: 'rgba(255,255,255,0.14)', color: '#94A3B8' }}
          className="mt-10 flex flex-col items-start justify-between gap-2 border-t pt-5 text-xs sm:flex-row sm:items-center"
        >
          <p>© 2026 Nexora. All rights reserved.</p>
          <p>Built with React, Vite, Tailwind CSS & Motion.</p>
        </div>
      </div>
    </footer>
  );
}
