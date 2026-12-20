import { ArrowUpRight } from 'lucide-react';
import { NexoraLogo } from './NexoraLogo';

/* ==========================================================================
   Footer
   Section 8: Premium dark Midnight footer where every link works — either
   filtering the catalogue or opening an informational modal.
   ========================================================================== */
export function Footer({ onSelectCategory, onOpenInfo, onScrollToSection }) {
  return (
    <footer className="mt-20 bg-[#0B1220] pb-24 text-slate-300 md:pb-0">
      <div className="mx-auto max-w-[1680px] px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <NexoraLogo inverted />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              Upgrade your everyday with a smarter, calmer electronics and
              lifestyle shopping experience.
            </p>
            <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-slate-300">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
              Frontend Demo Storefront
            </p>
          </div>

          {/* Shop */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Shop
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {['Mobiles', 'Laptops', 'Audio', 'Wearables', 'Accessories'].map(
                (cat) => (
                  <li key={cat}>
                    <button
                      type="button"
                      onClick={() => onSelectCategory(cat)}
                      className="text-slate-400 transition hover:text-white"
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
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Customer Care
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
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
                    className="text-slate-400 transition hover:text-white"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Legal */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'About Nexora', key: 'about' },
                { label: 'Privacy Policy', key: 'privacy' },
                { label: 'Terms & Conditions', key: 'terms' },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => onOpenInfo(link.key)}
                    className="text-slate-400 transition hover:text-white"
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
                  className="inline-flex items-center gap-1 text-slate-400 transition hover:text-white"
                >
                  GitHub Repository
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© 2026 Nexora. All rights reserved.</p>
          <p>Built with React, Vite, Tailwind CSS & Motion.</p>
        </div>
      </div>
    </footer>
  );
}
