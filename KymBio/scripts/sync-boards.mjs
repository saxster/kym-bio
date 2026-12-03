// KymBio/scripts/sync-boards.mjs — Syncs offline Biology Byrne boards from visualisations/atlas
// into source/live/atlas/ (via Atlas vendor.mjs, preserving existing chapters) and
// KymBio/KymBio/Resources/LivingWorldBook/boards/ (excluding checks.mjs / embed.html).

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(SCRIPT_DIR, '..', '..');
const WORKSPACE = path.dirname(REPO_ROOT);
const ATLAS_ROOT = path.join(WORKSPACE, 'visualisations', 'atlas');
const SRC_BOARDS = path.join(ATLAS_ROOT, 'examples', 'biology', 'boards');
const WEB_ATLAS_DEST = path.join(REPO_ROOT, 'source', 'live', 'atlas');
const APP_BOARDS_DEST = path.join(REPO_ROOT, 'KymBio', 'KymBio', 'Resources', 'LivingWorldBook', 'boards');

if (!fs.existsSync(SRC_BOARDS)) {
  console.error(`Missing source boards at ${SRC_BOARDS}`);
  process.exit(1);
}

// 1. Update source/live/atlas/ via Atlas vendor.mjs, preserving existing chapters + adding biology/boards
const versionPath = path.join(WEB_ATLAS_DEST, 'VERSION');
let existingChapters = [];
if (fs.existsSync(versionPath)) {
  const m = fs.readFileSync(versionPath, 'utf8').match(/^Chapters:\s*(.+)$/m);
  if (m) existingChapters = m[1].trim().split(/\s+/).filter(Boolean);
}
const mergedChapters = [...new Set([...existingChapters, 'biology/boards'])];
execFileSync('node', ['tools/vendor.mjs', WEB_ATLAS_DEST, ...mergedChapters], {
  cwd: ATLAS_ROOT,
  stdio: 'inherit',
});

// 2. Copy pure Biology board modules + manifest into KymBio app bundle (zero checks.mjs, zero duplicate engine)
fs.rmSync(APP_BOARDS_DEST, { recursive: true, force: true });
fs.mkdirSync(APP_BOARDS_DEST, { recursive: true });
let copied = 0;
for (const entry of fs.readdirSync(SRC_BOARDS, { withFileTypes: true })) {
  if (!entry.isFile()) continue;
  if (entry.name === 'checks.mjs' || entry.name === 'embed.html') continue;
  if (!/\.(js|json)$/.test(entry.name)) continue;
  fs.copyFileSync(path.join(SRC_BOARDS, entry.name), path.join(APP_BOARDS_DEST, entry.name));
  copied++;
}
console.log(`Synced ${copied} Biology board files -> ${path.relative(REPO_ROOT, APP_BOARDS_DEST)}`);
