import s from './product.module.css';

export function Stamps({on, total = 10, className = ''}: {on: number; total?: number; className?: string}) {
  return (
    <div className={`${s.stamps} ${className}`} role="img" aria-label={`${on} / ${total}`}>
      {Array.from({length: total}, (_, i) => {
        const filled = i < on;
        const gift = i === total - 1;
        return (
          <span key={i} data-stamp data-on={filled ? 'true' : 'false'} {...(gift ? {'data-gift': ''} : {})} className={`${s.stamp} ${filled ? s.on : ''} ${gift ? s.gift : ''}`}>
            {gift && !filled && (
              <svg viewBox="0 0 64 64" width="20" height="20" aria-hidden="true">
                <g fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="14" y="24" width="36" height="8" rx="2" /><rect x="17" y="32" width="30" height="18" rx="2.5" /><path d="M32 24 V50" />
                </g>
              </svg>
            )}
          </span>
        );
      })}
    </div>
  );
}
