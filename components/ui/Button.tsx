import Link from 'next/link';
import s from './Button.module.css';

/** Background/text pairs. Pick the variant that contrasts with the section behind it. */
export const buttonColors = {
  gold: {bg: '#F2B006', fg: '#121B28'},
  navy: {bg: '#121B28', fg: '#FFFFFF'},
  white: {bg: '#FFFFFF', fg: '#121B28'},
  ghost: {bg: '#121B28', fg: '#FFFFFF'}, // transparent with a 2px border, only over navy sections
} as const;

export type ButtonVariant = keyof typeof buttonColors;

type Props = {
  href: string;
  variant?: ButtonVariant;
  arrow?: boolean;
  size?: 'md' | 'lg';
  className?: string;
  children: React.ReactNode;
};

export function Button({href, variant = 'gold', arrow, size = 'lg', className = '', children}: Props) {
  const external = href.startsWith('http');
  const cls = `${s.btn} ${s[variant]} ${s[size]} ${className}`;
  const inner = (
    <>
      <span className={s.label}>{children}</span>
      {arrow && (
        <span className={s.arrow} data-arrow aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      )}
    </>
  );
  return external ? (
    <a href={href} className={cls}>{inner}</a>
  ) : (
    <Link href={href} className={cls}>{inner}</Link>
  );
}
