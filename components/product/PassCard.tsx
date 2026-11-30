import s from './product.module.css';
import {Stamps} from './Stamps';

type Props = {
  business: string;
  colors?: [string, string];
  stampsOn: number;
  total?: number;
  rewardLabel: string;
  reward: string;
  stampsLabel: string;
  corner?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
};

const BARS = Array.from({length: 34});

export function PassCard({business, colors = ['#121B28', '#394D6A'], stampsOn, total = 10, rewardLabel, reward, stampsLabel, corner, className = '', style}: Props) {
  const vars = {'--c1': colors[0], '--c2': colors[1], ...style} as React.CSSProperties;
  return (
    <div className={`${s.pass} ${className}`} style={vars}>
      <div className={s.passHead}>
        <div className={s.brand}><span className={s.badge}>{business.trim()[0]?.toUpperCase()}</span>{business}</div>
        {corner}
      </div>
      <Stamps on={stampsOn} total={total} />
      <div className={s.foot}>
        <div><div className={s.label}>{rewardLabel}</div><div style={{fontWeight: 700}}>{reward}</div></div>
        <div style={{textAlign: 'right'}}><div className={s.label}>{stampsLabel}</div><b className={s.count}>{stampsOn}</b>/{total}</div>
      </div>
      <div className={s.bars} aria-hidden="true">{BARS.map((_, i) => <i key={i} />)}</div>
    </div>
  );
}
