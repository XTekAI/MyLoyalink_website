import {Quicksand, Righteous} from 'next/font/google';
import localFont from 'next/font/local';

export const display = Righteous({weight: '400', subsets: ['latin', 'latin-ext'], variable: '--font-display', display: 'swap'});
export const body = Quicksand({weight: ['500', '600', '700'], subsets: ['latin', 'latin-ext'], variable: '--font-body', display: 'swap'});
export const accent = localFont({src: '../public/fonts/matcha.ttf', variable: '--font-accent', display: 'swap'});

export const fontVars = `${display.variable} ${body.variable} ${accent.variable}`;
