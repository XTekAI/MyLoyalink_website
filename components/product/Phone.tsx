import s from './product.module.css';

type Props = {children: React.ReactNode; lock?: boolean; className?: string; style?: React.CSSProperties; island?: React.ReactNode; islandBig?: boolean};

export function Phone({children, lock, className = '', style, island, islandBig}: Props) {
  return (
    <div className={`${s.phone} ${className}`} style={style}>
      <div className={`${s.screen} ${lock ? s.lock : ''}`}>
        <div className={`${s.island} ${islandBig ? s.islandBig : ''}`}>{island}</div>
        {children}
      </div>
    </div>
  );
}

export function StatusBar() {
  return <div className={s.status}><span>9:41</span><span>5G</span></div>;
}

export function WalletTitle() {
  return <div className={s.walletTitle}>Wallet</div>;
}

export function LockClock({time = '9:41', date}: {time?: string; date: string}) {
  return (
    <div className={s.clock}>
      <div className={s.clockTime}>{time}</div>
      <div className={s.clockDate}>{date}</div>
    </div>
  );
}
