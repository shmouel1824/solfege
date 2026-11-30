import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const dist = join(process.cwd(), 'dist');
const built = existsSync(join(dist, 'index.html'));

describe.skipIf(!built)('application hors ligne (après npm run build)', () => {
  it('manifeste en français', () => {
    const m = JSON.parse(readFileSync(join(dist, 'manifest.webmanifest'), 'utf8'));
    expect(m.lang).toBe('fr');
    expect(m.name).toBe('Solfège');
    expect(m.start_url).toBe('/solfege/');
  });
  it('le service worker met en cache les échantillons et la police', () => {
    const sw = readFileSync(join(dist, 'sw.js'), 'utf8') + readdirSync(dist).filter((f) => f.startsWith('workbox-')).map((f) => readFileSync(join(dist, f), 'utf8')).join('');
    expect(sw).toContain('samples/piano/A0.mp3');
    expect(sw).toContain('samples/piano/C8.mp3');
    expect(sw).toContain('fonts/Bravura.woff2');
  });
});
