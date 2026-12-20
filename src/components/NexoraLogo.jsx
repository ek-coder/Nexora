/* ==========================================================================
   Nexora Brand Logo
   Clean geometric emblem matching the Midnight / Primary / Amber palette.
   ========================================================================== */
export function NexoraLogo({ inverted = false, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <span
        className={`relative grid h-9 w-9 place-items-center rounded-xl shadow-sm transition-transform duration-300 group-hover:scale-105 ${
          inverted ? 'bg-white text-[#0B1220]' : 'bg-[#0B1220] text-white'
        }`}
      >
        <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none" aria-hidden="true">
          <path d="M8 24V8h4.2l7.6 10.2V8H24v16h-4.2L12.2 13.8V24H8Z" fill="currentColor" />
        </svg>
        <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#F59E0B]" />
      </span>
      <span
        className={`font-display text-xl font-extrabold tracking-tight ${
          inverted ? 'text-white' : 'text-[#0B1220]'
        }`}
      >
        Nexora
      </span>
    </span>
  );
}
