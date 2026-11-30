function luminance(hex: string): number {
  const n = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG 2 contrast ratio between two hex colors. */
export function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** Text tones for light (paper) sections; the brand gold #F2B006/#D79005 is too light for text there. */
export const lightTones = {
  goldInk: '#9A6600', // accent words in large headings on paper
  muted: '#5B6475', // secondary text on paper
  noteTime: '#5B6475', // time stamp on notification cards
} as const;
