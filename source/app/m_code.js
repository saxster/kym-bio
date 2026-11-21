// The Master Code (3D DNA to Protein) shell on section#explore-code.
import { explorerShell } from './explore_shell.js';

explorerShell('code', {
  preview: {
    kicker: 'MOLECULAR CONFOCAL PREVIEW · B-DNA HELIX · RIBOSOME · FOLDED BETA-GLOBIN',
    caption: 'Follow the central dogma from a 2.0 nm twisted ladder through three-letter mRNA codons to a folded 3D protein—and test a single-base Codon 6 mutation.',
    svg: `<svg class="explore-preview-svg" viewBox="0 0 760 210" role="img" aria-label="Preview of the 3D DNA to Protein Explorer">
      <rect x="0" y="0" width="760" height="210" rx="12" fill="#07111A"/>
      <path d="M48,74 C108,18 168,154 228,98 C288,42 348,154 408,98" fill="none" stroke="#38BDF8" stroke-width="3.5"/>
      <path d="M48,118 C108,174 168,38 228,94 C288,150 348,38 408,94" fill="none" stroke="#FB7185" stroke-width="3.5"/>
      <line x1="88" y1="62" x2="88" y2="130" stroke="#34D399" stroke-width="2.5"/>
      <line x1="138" y1="74" x2="138" y2="118" stroke="#FBBF24" stroke-width="2.5"/>
      <line x1="188" y1="68" x2="188" y2="124" stroke="#34D399" stroke-width="2.5"/>
      <line x1="278" y1="66" x2="278" y2="126" stroke="#FBBF24" stroke-width="2.5"/>
      <line x1="338" y1="68" x2="338" y2="124" stroke="#38BDF8" stroke-width="2.5"/>
      <rect x="458" y="38" width="268" height="128" rx="12" fill="#0F1E2E" stroke="#10B981" stroke-width="1.8"/>
      <text x="592" y="68" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" font-weight="bold" fill="#6EE7B7">CODON 6: 5'-GAG-3' → 5'-GUG-3'</text>
      <text x="592" y="96" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#F8FAFC">Glutamate (Hydrophilic) → Valine</text>
      <text x="592" y="122" text-anchor="middle" font-family="ui-monospace,monospace" font-size="10.5" fill="#7DD3FC">3.4 nm Pitch · 0.34 nm Step · 64 Triplets</text>
      <text x="228" y="184" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#94A3B8">Antiparallel B-DNA Double Helix (A=T · C≡G)</text>
    </svg>`,
  },
});
