// Shared design tokens for every SVG on the profile, matched to victordevsystems.com.
// Edit colours here, then run: node scripts/build-static.mjs && node scripts/generate-cards.mjs

export const FONT_SANS =
  "'Segoe UI', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Ubuntu, 'Noto Sans', Arial, sans-serif";
export const FONT_MONO =
  "ui-monospace, SFMono-Regular, 'Cascadia Code', Consolas, 'Liberation Mono', Menlo, monospace";

// Brand colours alternate between `blue` (crimson) and `violet` (coral orange).
// The key names are kept from the first version so the card code stays unchanged.
export const THEMES = {
  dark: {
    name: 'dark',
    bg: '#141212',
    bgDeep: '#0f0d0d',
    bgTop: '#1d1414',
    card: '#1a1717',
    cardEdge: '#2f2727',
    grid: '#2b2424',
    text: '#f5efeb',
    muted: '#a8a09b',
    faint: '#5c5350',
    blue: '#e5484d', // crimson
    violet: '#f28c4a', // coral orange
    green: '#3ecf6e', // status green
    coral: '#ff6b57',
    amber: '#f2b24a',
    codeBg: '#141111',
    codeBar: '#1e1818',
    codeString: '#f7c6a3',
    codeKey: '#e5484d',
    codeVar: '#f28c4a',
    codePunct: '#a8a09b',
  },
  light: {
    name: 'light',
    bg: '#ffffff',
    bgDeep: '#f5f3f0',
    bgTop: '#fbf4f1',
    card: '#fcfbfa',
    cardEdge: '#e4dcd6',
    grid: '#ece6e1',
    text: '#1c1917',
    muted: '#5f5752',
    faint: '#b9aea7',
    blue: '#b42318', // crimson
    violet: '#d9622b', // coral orange
    green: '#15803d',
    coral: '#c2412d',
    amber: '#a16207',
    codeBg: '#f7f4f1',
    codeBar: '#efe9e4',
    codeString: '#7c2d12',
    codeKey: '#b42318',
    codeVar: '#c2410c',
    codePunct: '#5f5752',
  },
};

export function esc(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Rough text width for layout. SVGs rendered through <img> cannot measure text,
// so chips and legends are sized from an average glyph width.
export function textWidth(text, size, { mono = false, bold = false } = {}) {
  const factor = mono ? 0.6 : bold ? 0.58 : 0.53;
  return String(text).length * size * factor;
}

// Colour alternation: crimson and orange swap every 2 seconds (4 s cycle,
// short cross-fade between holds). Classes:
//   .af / .afr   fill        (afr runs in the opposite phase)
//   .as / .asr   stroke
//   .sa / .sar   gradient stop-color
//   .afs / .afsr fill and stroke together
export function altStyle(t) {
  const A = t.blue;
  const B = t.violet;
  const frames = (prop, from, to) =>
    `{ 0%, 42% { ${prop}: ${from}; } 50%, 92% { ${prop}: ${to}; } 100% { ${prop}: ${from}; } }`;
  return `
  @keyframes altF ${frames('fill', A, B)}
  @keyframes altFr ${frames('fill', B, A)}
  @keyframes altS ${frames('stroke', A, B)}
  @keyframes altSr ${frames('stroke', B, A)}
  @keyframes altStop ${frames('stop-color', A, B)}
  @keyframes altStopR ${frames('stop-color', B, A)}
  @keyframes altFS { 0%, 42% { fill: ${A}; stroke: ${A}; } 50%, 92% { fill: ${B}; stroke: ${B}; } 100% { fill: ${A}; stroke: ${A}; } }
  @keyframes altFSr { 0%, 42% { fill: ${B}; stroke: ${B}; } 50%, 92% { fill: ${A}; stroke: ${A}; } 100% { fill: ${B}; stroke: ${B}; } }
  .af  { animation: altF 4s ease-in-out infinite; }
  .afr { animation: altFr 4s ease-in-out infinite; }
  .as  { animation: altS 4s ease-in-out infinite; }
  .asr { animation: altSr 4s ease-in-out infinite; }
  .sa  { animation: altStop 4s ease-in-out infinite; }
  .sar { animation: altStopR 4s ease-in-out infinite; }
  .afs  { animation: altFS 4s ease-in-out infinite; }
  .afsr { animation: altFSr 4s ease-in-out infinite; }`;
}

export function svgOpen(width, height, title, extraStyle = '', theme = null) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(title)}">
<title>${esc(title)}</title>
<style>
  .sans { font-family: ${FONT_SANS}; }
  .mono { font-family: ${FONT_MONO}; }
  ${theme ? altStyle(theme) : ''}
  ${extraStyle}
  @media (prefers-reduced-motion: reduce) { * { animation: none !important; } }
</style>`;
}
