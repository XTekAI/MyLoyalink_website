'use client';
import {useEffect, useRef, useState} from 'react';

/** Hook: true once the element has entered the viewport. */
export function useInView<T extends Element>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setInView(true);
        io.disconnect();
      }
    }, {threshold});
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, inView] as const;
}

export function Reveal({children, delay = 0, className = '', as: Tag = 'div'}: {children: React.ReactNode; delay?: number; className?: string; as?: 'div' | 'section' | 'li'}) {
  const [ref, inView] = useInView<HTMLDivElement>(0.15);
  return (
    <Tag
      ref={ref as React.Ref<never>}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'none' : 'translateY(36px)',
        filter: inView ? 'none' : 'blur(8px)',
        transition: `opacity 1s var(--ease) ${delay}ms, transform 1s var(--ease) ${delay}ms, filter 1s var(--ease) ${delay}ms`,
      }}
    >
      {children}
    </Tag>
  );
}
