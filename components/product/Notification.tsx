import s from './product.module.css';

type Props = {
  app: string;
  text: string;
  time: string;
  icon: string; // cartoon icon name, e.g. "cumpleanos"
  show?: boolean;
  animate?: boolean;
  className?: string;
  style?: React.CSSProperties;
};

export function Notification({app, text, time, icon, show = true, animate, className = '', style}: Props) {
  const state = animate ? `${s.anim} ${show ? s.shown : s.hidden}` : '';
  return (
    <div className={`${s.note} ${state} ${className}`} style={style} role="status">
      <div className={s.noteIcon}><img loading="lazy" decoding="async" src={`/cartoon/ic-${icon}.svg`} alt="" width={34} height={34} /></div>
      <div className={s.noteText}>
        <div className={s.noteHead}>{app} <span>{time}</span></div>
        {text}
      </div>
    </div>
  );
}
