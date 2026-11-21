// The 3D Cell & Nanocity Explorer shell on section#explore-cell.
import { explorerShell } from './explore_shell.js';

explorerShell('cell', {
  preview: {
    kicker: 'CONFOCAL FLUORESCENCE PREVIEW · ANIMAL · PALISADE LEAF · BACTERIUM',
    caption: 'Slice open three cellular architectures at 1 µm resolution. Compare DAPI-stained nuclear DNA, GFP chloroplasts, and MitoTracker cristae.',
    svg: `<svg class="explore-preview-svg" viewBox="0 0 760 220" role="img" aria-label="Preview of the 3D Cell Explorer showing animal, plant and bacterial cutaways">
      <rect x="0" y="0" width="760" height="220" rx="12" fill="#07111A"/>
      <g transform="translate(135,112)">
        <ellipse cx="0" cy="0" rx="92" ry="68" fill="#0F292E" stroke="#34D399" stroke-width="2.5"/>
        <circle cx="-22" cy="-6" r="28" fill="#3B1234" stroke="#F472B6" stroke-width="2.2"/>
        <circle cx="-26" cy="-10" r="9" fill="#EC4899"/>
        <rect x="24" y="-26" width="36" height="18" rx="9" fill="#7C2D12" stroke="#FDBA74" stroke-width="1.8"/>
        <path d="M30,-21 L35,-12 L40,-21 L45,-12 L50,-21" fill="none" stroke="#FED7AA" stroke-width="1.5"/>
        <text x="0" y="88" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#6EE7B7">Animal Cell (~20 µm)</text>
      </g>
      <g transform="translate(385,112)">
        <rect x="-98" y="-68" width="196" height="136" rx="14" fill="#0A2E23" stroke="#4ADE80" stroke-width="3.2"/>
        <rect x="-46" y="-44" width="104" height="86" rx="16" fill="#082F49" stroke="#38BDF8" stroke-width="2"/>
        <text x="6" y="4" text-anchor="middle" font-family="ui-monospace,monospace" font-size="10" fill="#BAE6FD">Turgid Sap Vacuole</text>
        <rect x="-82" y="-42" width="26" height="16" rx="8" fill="#065F46" stroke="#86EFAC" stroke-width="1.8"/>
        <rect x="-82" y="-18" width="26" height="16" rx="8" fill="#065F46" stroke="#86EFAC" stroke-width="1.8"/>
        <circle cx="-68" cy="36" r="16" fill="#3B1234" stroke="#F472B6" stroke-width="1.8"/>
        <text x="0" y="88" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#86EFAC">Palisade Leaf (~60 µm)</text>
      </g>
      <g transform="translate(625,112)">
        <rect x="-78" y="-42" width="156" height="84" rx="42" fill="#0F172A" stroke="#38BDF8" stroke-width="2.8"/>
        <path d="M-42,-4 C-48,-22 -6,-22 4,-4 C14,14 -32,18 -42,-4 Z" fill="none" stroke="#FB7185" stroke-width="2.2"/>
        <circle cx="36" cy="-6" r="10" fill="none" stroke="#FBBF24" stroke-width="2"/>
        <text x="0" y="88" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#7DD3FC">Bacterium (~2 µm · 10× Zoom)</text>
      </g>
    </svg>`,
  },
});
