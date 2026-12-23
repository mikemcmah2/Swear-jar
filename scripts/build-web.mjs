// Copies the web app into www/ for the iOS build (Capacitor serves www/).
import { rmSync, mkdirSync, cpSync } from 'node:fs';
const out = 'www';
rmSync(out, { recursive: true, force: true });
mkdirSync(out);
['index.html', 'manifest.json', 'icon-180.png', 'icon-512.png'].forEach(f => cpSync(f, `${out}/${f}`));
cpSync('vendor', `${out}/vendor`, { recursive: true });
console.log('Built www/');
