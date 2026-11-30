import './globals.css';
import {fontVars} from './fonts';

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={fontVars}>
      <body>{children}</body>
    </html>
  );
}
