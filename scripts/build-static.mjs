// Builds the static profile graphics (header banner and expertise cards)
// in dark and light variants. Text lives in PROFILE below: edit it, then run
//   node scripts/build-static.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { THEMES, esc, textWidth, svgOpen } from './theme.mjs';

const PROFILE = {
  name: 'John Victor Gatimu',
  role: 'Full Stack Systems Developer',
  handle: 'gatimuvictor',
  chips: ['Laravel', 'Django', 'Database Administration', 'D365 Business Central'],
  // Rendered in the code window on the right of the banner
  code: [
    [['var', '$victor'], ['punct', ' = [']],
    [['key', "    'backend'"], ['punct', ' => ['], ['str', "'Laravel'"], ['punct', ', '], ['str', "'Django'"], ['punct', '],']],
    [['key', "    'data'   "], ['punct', ' => ['], ['str', "'MySQL'"], ['punct', ', '], ['str', "'PostgreSQL'"], ['punct', '],']],
    [['key', "    'erp'    "], ['punct', ' => '], ['str', "'Business Central'"], ['punct', ',']],
    [['key', "    'focus'  "], ['punct', ' => '], ['str', "'reliable systems'"], ['punct', ',']],
    [['punct', '];']],
  ],
  // Tech stack card. `core` items render as filled chips, the rest as outlined chips.
  stack: [
    {
      group: 'Backend',
      items: ['PHP', 'Laravel', 'Python', 'Django', 'REST APIs', 'Node.js', 'Firebase'],
      core: ['Laravel', 'Django'],
    },
    {
      group: 'Databases',
      items: ['MySQL', 'MariaDB', 'PostgreSQL', 'SQL Server', 'MongoDB', 'SQLite', 'Redis'],
      core: ['MySQL', 'PostgreSQL'],
    },
    {
      group: 'ERP & Microsoft',
      items: ['Dynamics 365 Business Central', 'AL Language', 'OData APIs', 'Power BI', 'Azure'],
      core: ['Dynamics 365 Business Central'],
    },
    {
      group: 'Frontend',
      items: ['HTML5', 'CSS3', 'JavaScript', 'Vue.js', 'jQuery', 'Bootstrap', 'Tailwind CSS', 'Chart.js'],
      core: ['Vue.js'],
    },
    {
      group: 'DevOps & tools',
      items: ['Git', 'Docker', 'Linux', 'Nginx', 'Apache', 'Postman', 'Figma'],
      core: ['Docker'],
    },
  ],
  expertise: [
    {
      no: '01',
      title: 'Laravel Development',
      line: 'ERP, POS, finance and HR/payroll systems',
      stack: 'PHP · Laravel · REST APIs · Queues',
      accent: 'coral',
    },
    {
      no: '02',
      title: 'Django Development',
      line: 'Python back ends and enterprise web platforms',
      stack: 'Python · Django · REST APIs · PostgreSQL',
      accent: 'green',
    },
    {
      no: '03',
      title: 'Database Administration',
      line: 'Design, tuning, backup, replication, security',
      stack: 'MySQL · MariaDB · PostgreSQL · SQL Server',
      accent: 'blue',
    },
    {
      no: '04',
      title: 'Dynamics 365 Business Central',
      line: 'AL extensions, APIs and system integrations',
      stack: 'AL · OData · Power BI · Azure',
      accent: 'violet',
    },
  ],
};

function header(t) {
  const W = 1200;
  const H = 360;
  const isDark = t.name === 'dark';

  // Chips under the role
  let x = 64;
  const chips = PROFILE.chips
    .map((label, i) => {
      const w = Math.round(textWidth(label, 15, { bold: true }) + 34);
      const out = `<g class="fade" style="animation-delay:${0.55 + i * 0.08}s">
      <rect class="${i % 2 ? 'afsr' : 'afs'}" x="${x}" y="262" width="${w}" height="36" rx="18" fill="${t.blue}" fill-opacity="${isDark ? 0.1 : 0.07}" stroke="${t.blue}" stroke-opacity="${isDark ? 0.5 : 0.4}"/>
      <text class="sans ${i % 2 ? 'afr' : 'af'}" x="${x + w / 2}" y="285.5" text-anchor="middle" font-size="15" font-weight="600" fill="${t.blue}">${esc(label)}</text>
    </g>`;
      x += w + 10;
      return out;
    })
    .join('\n    ');

  // Code window
  const cx = 742;
  const cy = 74;
  const cw = 404;
  const ch = 232;
  const colour = { var: t.codeVar, key: t.codeKey, str: t.codeString, punct: t.codePunct };
  const codeLines = PROFILE.code
    .map((tokens, i) => {
      const spans = tokens
        .map(([kind, txt]) => `<tspan fill="${colour[kind]}">${esc(txt).replace(/ /g, '&#160;')}</tspan>`)
        .join('');
      return `<text x="${cx + 24}" y="${cy + 78 + i * 25}" class="mono line" font-size="14" style="animation-delay:${0.8 + i * 0.12}s">${spans}</text>`;
    })
    .join('\n    ');

  return `${svgOpen(W, H, `${PROFILE.name}, ${PROFILE.role}`, `
  .fade { animation: fadeUp .7s cubic-bezier(.2,.7,.2,1) both; }
  .line { animation: fadeIn .5s ease both; }
  .orbA { animation: driftA 14s ease-in-out infinite alternate; }
  .orbB { animation: driftB 18s ease-in-out infinite alternate; }
  .cursor { animation: blink 1.1s steps(1) infinite; }
  @keyframes fadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes driftA { from { transform: translate(0,0); } to { transform: translate(60px,30px); } }
  @keyframes driftB { from { transform: translate(0,0); } to { transform: translate(-70px,-20px); } }
  @keyframes blink { 50% { opacity: 0; } }`, t)}
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${t.bgTop}"/>
      <stop offset="1" stop-color="${t.bg}"/>
    </linearGradient>
    <linearGradient id="role" x1="0" y1="0" x2="1" y2="0">
      <stop class="sa" offset="0" stop-color="${t.blue}"/>
      <stop class="sar" offset="1" stop-color="${t.violet}"/>
    </linearGradient>
    <radialGradient id="glowA"><stop class="sa" offset="0" stop-color="${t.blue}" stop-opacity="${isDark ? 0.32 : 0.16}"/><stop offset="1" stop-color="${t.blue}" stop-opacity="0"/></radialGradient>
    <radialGradient id="glowB"><stop class="sar" offset="0" stop-color="${t.violet}" stop-opacity="${isDark ? 0.28 : 0.14}"/><stop offset="1" stop-color="${t.violet}" stop-opacity="0"/></radialGradient>
    <pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.1" fill="${t.faint}" fill-opacity="${isDark ? 0.35 : 0.45}"/>
    </pattern>
    <linearGradient id="dotFade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#fff" stop-opacity="0"/>
      <stop offset=".55" stop-color="#fff" stop-opacity=".9"/>
      <stop offset="1" stop-color="#fff" stop-opacity=".4"/>
    </linearGradient>
    <mask id="dotMask"><rect width="${W}" height="${H}" fill="url(#dotFade)"/></mask>
    <clipPath id="frame"><rect width="${W}" height="${H}" rx="22"/></clipPath>
    <filter id="shadow" x="-10%" y="-10%" width="120%" height="130%">
      <feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="${isDark ? '#000' : '#3b1f1a'}" flood-opacity="${isDark ? 0.45 : 0.12}"/>
    </filter>
  </defs>

  <g clip-path="url(#frame)">
    <rect width="${W}" height="${H}" fill="url(#bg)"/>
    <rect width="${W}" height="${H}" fill="url(#dots)" mask="url(#dotMask)"/>
    <circle class="orbA" cx="880" cy="70" r="300" fill="url(#glowA)"/>
    <circle class="orbB" cx="1120" cy="340" r="260" fill="url(#glowB)"/>
  </g>
  <rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="21.5" fill="none" stroke="${t.cardEdge}"/>

  <g class="fade" style="animation-delay:.05s">
    <text x="64" y="92" class="mono" font-size="16" fill="${t.muted}"><tspan fill="${t.green}">~/${esc(PROFILE.handle)}</tspan> $ whoami<tspan class="cursor" fill="${t.violet}">&#160;_</tspan></text>
  </g>
  <g class="fade" style="animation-delay:.18s">
    <text x="62" y="162" class="sans" font-size="58" font-weight="700" letter-spacing="-1.2" fill="${t.text}">${esc(PROFILE.name)}</text>
  </g>
  <g class="fade" style="animation-delay:.32s">
    <text x="64" y="214" class="sans" font-size="28" font-weight="600" fill="url(#role)">${esc(PROFILE.role)}</text>
  </g>
  <g>
    ${chips}
  </g>

  <g class="fade" style="animation-delay:.45s" filter="url(#shadow)">
    <rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" rx="14" fill="${t.codeBg}" stroke="${t.cardEdge}"/>
    <path d="M${cx} ${cy + 14}a14 14 0 0 1 14 -14h${cw - 28}a14 14 0 0 1 14 14v26h-${cw}z" fill="${t.codeBar}"/>
    <line x1="${cx}" y1="${cy + 40}" x2="${cx + cw}" y2="${cy + 40}" stroke="${t.cardEdge}"/>
    <circle cx="${cx + 22}" cy="${cy + 20}" r="5.5" fill="#ff5f57"/>
    <circle cx="${cx + 40}" cy="${cy + 20}" r="5.5" fill="#febc2e"/>
    <circle cx="${cx + 58}" cy="${cy + 20}" r="5.5" fill="#28c840"/>
    <text x="${cx + cw / 2}" y="${cy + 25}" text-anchor="middle" class="mono" font-size="12.5" fill="${t.muted}">profile.php</text>
  </g>
  <g>
    ${codeLines}
  </g>
</svg>
`;
}

function expertise(t) {
  const W = 1200;
  const H = 452;
  const cardW = 584;
  const cardH = 214;
  const gap = 32;
  const cards = PROFILE.expertise
    .map((e, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = col * (cardW + gap);
      const y = row * (cardH + 24);
      const alt = i % 2 === 1; // neighbouring cards run in opposite phase
      const a = alt ? t.violet : t.blue;
      const cf = alt ? 'afr' : 'af';
      const cfs = alt ? 'afsr' : 'afs';
      return `<g class="fade" style="animation-delay:${0.08 + i * 0.1}s">
    <rect x="${x + 0.5}" y="${y + 0.5}" width="${cardW - 1}" height="${cardH - 1}" rx="18" fill="${t.card}" stroke="${t.cardEdge}"/>
    <rect x="${x + 0.5}" y="${y + 0.5}" width="${cardW - 1}" height="${cardH - 1}" rx="18" fill="url(#wash-${alt ? 'b' : 'a'})"/>
    <rect class="${cfs}" x="${x + 28}" y="${y + 30}" width="54" height="54" rx="14" fill="${a}" fill-opacity="${t.name === 'dark' ? 0.14 : 0.1}" stroke="${a}" stroke-opacity=".5"/>
    <text x="${x + 55}" y="${y + 64}" text-anchor="middle" class="mono ${cf}" font-size="19" font-weight="700" fill="${a}">${e.no}</text>
    <text x="${x + 102}" y="${y + 66}" class="sans" font-size="25" font-weight="700" fill="${t.text}">${esc(e.title)}</text>
    <text x="${x + 30}" y="${y + 128}" class="sans" font-size="20" fill="${t.muted}">${esc(e.line)}</text>
    <line x1="${x + 30}" y1="${y + 152}" x2="${x + cardW - 30}" y2="${y + 152}" stroke="${t.cardEdge}" stroke-dasharray="3 5"/>
    <text x="${x + 30}" y="${y + 186}" class="mono ${cf}" font-size="16.5" font-weight="600" fill="${a}">${esc(e.stack)}</text>
  </g>`;
    })
    .join('\n  ');

  const washes = [['a', 'sa', t.blue], ['b', 'sar', t.violet]]
    .map(
      ([id, cls, c]) => `<radialGradient id="wash-${id}" cx="1" cy="0" r="0.9">
      <stop class="${cls}" offset="0" stop-color="${c}" stop-opacity="${t.name === 'dark' ? 0.16 : 0.08}"/>
      <stop offset="1" stop-color="${c}" stop-opacity="0"/>
    </radialGradient>`,
    )
    .join('\n    ');

  return `${svgOpen(W, H, 'Areas of expertise: Laravel, Django, database administration, Dynamics 365 Business Central', `
  .fade { animation: fadeUp .7s cubic-bezier(.2,.7,.2,1) both; }
  @keyframes fadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }`, t)}
  <defs>
    ${washes}
  </defs>
  ${cards}
</svg>
`;
}

function stack(t) {
  const W = 1200;
  const isDark = t.name === 'dark';
  const labelX = 32;
  const chipX0 = 236;
  const chipRight = W - 32;
  const chipH = 36;
  const chipGap = 10;
  const rowGap = 10;
  const groupGap = 26;
  const minGroupH = 54;

  let y = 124;
  let chipIndex = 0;
  const total = PROFILE.stack.reduce((s, g) => s + g.items.length, 0);

  const groups = PROFILE.stack
    .map((g, gi) => {
      const alt = gi % 2 === 1; // neighbouring groups run in opposite phase
      const a = alt ? t.violet : t.blue;
      const cf = alt ? 'afr' : 'af';
      const cfs = alt ? 'afsr' : 'afs';
      const groupTop = y;
      let x = chipX0;
      let rowY = y;

      const chips = g.items
        .map((label) => {
          const core = g.core.includes(label);
          const w = Math.round(textWidth(label, 15, { bold: true }) + 34);
          if (x + w > chipRight) {
            x = chipX0;
            rowY += chipH + rowGap;
          }
          const delay = (0.1 + chipIndex++ * 0.03).toFixed(2);
          const out = core
            ? `<g class="fade" style="animation-delay:${delay}s">
      <rect class="${cf}" x="${x}" y="${rowY}" width="${w}" height="${chipH}" rx="18" fill="${a}"/>
      <text class="sans" x="${x + w / 2}" y="${rowY + 23.5}" text-anchor="middle" font-size="15" font-weight="700" fill="${isDark ? t.bgDeep : '#ffffff'}">${esc(label)}</text>
    </g>`
            : `<g class="fade" style="animation-delay:${delay}s">
      <rect class="${cfs}" x="${x}" y="${rowY}" width="${w}" height="${chipH}" rx="18" fill="${a}" fill-opacity="${isDark ? 0.1 : 0.07}" stroke="${a}" stroke-opacity="${isDark ? 0.5 : 0.4}"/>
      <text class="sans ${cf}" x="${x + w / 2}" y="${rowY + 23.5}" text-anchor="middle" font-size="15" font-weight="600" fill="${a}">${esc(label)}</text>
    </g>`;
          x += w + chipGap;
          return out;
        })
        .join('\n    ');

      const groupBottom = Math.max(rowY + chipH, groupTop + minGroupH);
      const label = `<g class="fade" style="animation-delay:${(0.05 + gi * 0.08).toFixed(2)}s">
      <circle class="${cf}" cx="${labelX + 6}" cy="${groupTop + 18}" r="5" fill="${a}"/>
      <text class="sans" x="${labelX + 22}" y="${groupTop + 24}" font-size="18" font-weight="700" fill="${t.text}">${esc(g.group)}</text>
      <text class="mono ${cf}" x="${labelX + 22}" y="${groupTop + 46}" font-size="13" fill="${a}">${g.items.length} tools</text>
    </g>`;
      const sep =
        gi < PROFILE.stack.length - 1
          ? `<line x1="${labelX}" y1="${groupBottom + groupGap / 2}" x2="${chipRight}" y2="${groupBottom + groupGap / 2}" stroke="${t.cardEdge}" stroke-dasharray="3 5"/>`
          : '';
      y = groupBottom + groupGap;
      return `${label}\n    ${chips}\n    ${sep}`;
    })
    .join('\n  ');

  const H = y - groupGap + 30;

  // Legend in the header: one filled and one outlined sample chip
  const legendY = 40;
  const legend = `<g class="fade" style="animation-delay:.05s">
    <rect class="af" x="${W - 32 - 196}" y="${legendY}" width="60" height="26" rx="13" fill="${t.blue}"/>
    <text class="sans" x="${W - 32 - 166}" y="${legendY + 17.5}" text-anchor="middle" font-size="12.5" font-weight="700" fill="${isDark ? t.bgDeep : '#ffffff'}">Core</text>
    <rect class="afsr" x="${W - 32 - 126}" y="${legendY}" width="126" height="26" rx="13" fill="${t.violet}" fill-opacity="${isDark ? 0.1 : 0.07}" stroke="${t.violet}" stroke-opacity="${isDark ? 0.5 : 0.4}"/>
    <text class="sans afr" x="${W - 32 - 63}" y="${legendY + 17.5}" text-anchor="middle" font-size="12.5" font-weight="600" fill="${t.violet}">Used regularly</text>
  </g>`;

  return `${svgOpen(W, H, `Tech stack: ${PROFILE.stack.map((g) => g.items.join(', ')).join('; ')}`, `
  .fade { animation: fadeUp .7s cubic-bezier(.2,.7,.2,1) both; }
  @keyframes fadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }`, t)}
  <defs>
    <radialGradient id="wash" cx="1" cy="0" r="0.9">
      <stop class="sa" offset="0" stop-color="${t.blue}" stop-opacity="${isDark ? 0.14 : 0.07}"/>
      <stop offset="1" stop-color="${t.blue}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="18" fill="${t.card}" stroke="${t.cardEdge}"/>
  <rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="18" fill="url(#wash)"/>
  <g class="fade">
    <text x="32" y="54" class="sans" font-size="24" font-weight="700" fill="${t.text}">Tech stack</text>
    <text x="32" y="84" class="sans" font-size="16" fill="${t.muted}">${total} technologies across ${PROFILE.stack.length} areas, from database to front end</text>
  </g>
  ${legend}
  ${groups}
</svg>
`;
}

mkdirSync('assets', { recursive: true });
for (const t of Object.values(THEMES)) {
  writeFileSync(`assets/header-${t.name}.svg`, header(t));
  writeFileSync(`assets/expertise-${t.name}.svg`, expertise(t));
  writeFileSync(`assets/stack-${t.name}.svg`, stack(t));
}
console.log('Built assets/header-*.svg, assets/expertise-*.svg and assets/stack-*.svg');
