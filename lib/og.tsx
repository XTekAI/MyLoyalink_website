import {ImageResponse} from 'next/og';
import {readFileSync} from 'node:fs';
import path from 'node:path';

export const ogSize = {width: 1200, height: 630};

/** Navy/gold share image with the page H1. */
export function ogImage(title: string, kicker: string) {
  const font = readFileSync(path.join(process.cwd(), 'public/fonts/righteous.ttf'));
  const logo = `data:image/png;base64,${readFileSync(path.join(process.cwd(), 'public/brand/logo-dark-bg.png')).toString('base64')}`;
  return new ImageResponse(
    (
      <div style={{width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 70, background: 'linear-gradient(135deg,#1F2D44 0%,#121B28 60%)', color: '#fff', fontFamily: 'Righteous'}}>
        <img src={logo} width={260} height={94} alt="" />
        <div style={{display: 'flex', flexDirection: 'column'}}>
          <div style={{fontSize: 30, color: '#F2B006', marginBottom: 18}}>{kicker}</div>
          <div style={{fontSize: title.length > 60 ? 58 : 70, lineHeight: 1.05, maxWidth: 1000}}>{title}</div>
        </div>
        <div style={{display: 'flex', gap: 14}}>
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
            <div key={i} style={{width: 34, height: 34, borderRadius: 34, background: i < 7 ? '#F2B006' : 'transparent', border: i < 7 ? 'none' : '3px dashed #394D6A'}} />
          ))}
        </div>
      </div>
    ),
    {...ogSize, fonts: [{name: 'Righteous', data: font, weight: 400, style: 'normal'}]},
  );
}
