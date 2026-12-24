import { introDone } from './intro.js';

const CHAR_MS = 16;
const LINE_PAUSE_MS = 180;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = (ms) => new Promise((resolve) => { setTimeout(resolve, ms); });

// The full session text is in the HTML; this only replays it as typing.
async function typeSession(lines) {
  const texts = lines.map((line) => line.textContent);
  lines.forEach((line) => { line.textContent = ''; });
  for (const [i, line] of lines.entries()) {
    line.classList.add('is-typing');
    for (let n = 1; n <= texts[i].length; n += 1) {
      line.textContent = texts[i].slice(0, n);
      await wait(CHAR_MS);
    }
    await wait(LINE_PAUSE_MS);
    if (i < lines.length - 1) line.classList.remove('is-typing');
  }
}

if (!reducedMotion) introDone.then(() => typeSession([...document.querySelectorAll('[data-session-line]')]));

// Without WebGL the logo image stays as the fallback.
const host = document.getElementById('sculpture');
import('./sculpture.js')
  .then(({ mountSculpture }) => Promise.all([mountSculpture(host), introDone]))
  .then(([sculpture]) => sculpture.start())
  .catch((error) => console.warn('3D sculpture unavailable, showing the logo instead.', error));
