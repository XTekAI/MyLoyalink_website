'use client';
import {useInView} from './Reveal';

/** Gold word with an orbit underline that draws itself when it enters the viewport. */
export function Underline({children, accent, color}: {children: React.ReactNode; accent?: boolean; color?: string}) {
  const [ref, inView] = useInView<HTMLSpanElement>(0.4);
  // Long phrases may wrap on narrow screens; short accent words stay on one line.
  const long = typeof children === 'string' && children.length > 16;
  return (
    <span
      ref={ref}
      style={{position: 'relative', display: 'inline-block', whiteSpace: long ? 'normal' : 'nowrap', maxWidth: '100%', color: color ?? 'var(--color-gold)', fontFamily: accent ? 'var(--font-accent)' : undefined, fontSize: accent ? '1.06em' : undefined}}
    >
      {children}
      <svg viewBox="0 0 300 30" preserveAspectRatio="none" aria-hidden="true" style={{position: 'absolute', left: '-2%', bottom: '-.22em', width: '104%', height: '.42em', overflow: 'visible'}}>
        <path pathLength={1} d="M4 20 C 80 6, 210 4, 286 16" fill="none" stroke="currentColor" strokeWidth={5} strokeLinecap="round"
          style={{strokeDasharray: 1, strokeDashoffset: inView ? 0 : 1, transition: 'stroke-dashoffset 1s var(--ease) .3s'}} />
        <circle cx="290" cy="16" r="7" fill="currentColor"
          style={{transformBox: 'fill-box', transformOrigin: 'center', transform: inView ? 'scale(1)' : 'scale(0)', transition: 'transform .5s var(--pop) 1.1s'}} />
      </svg>
    </span>
  );
}
