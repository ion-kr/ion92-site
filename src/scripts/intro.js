// On arrival: the mark rolls in piece by piece, then moves into the header while the page rises.
const COUNT_MS = 1500;
const MAX_WAIT_MS = 4000;
const PIECE_STAGGER_MS = 110;
const EASE_ROLL = 'cubic-bezier(0.65, 0, 0.15, 1)';
const EASE_SETTLE = 'cubic-bezier(0.76, 0, 0.18, 1)';

const root = document.documentElement;
const wait = (ms) => new Promise((resolve) => { setTimeout(resolve, ms); });
const animate = (el, frames, options) => el.animate(frames, { fill: 'both', ...options }).finished;

function rollIn(intro) {
  const roll = (selector, from, to) => [...intro.querySelectorAll(selector)].map((piece, i) => animate(
    piece,
    [{ transform: `translateY(${from})` }, { transform: `translateY(${to})` }],
    { duration: 1100, delay: i * PIECE_STAGGER_MS, easing: EASE_ROLL },
  ));
  // One copy passes through while the second one lands.
  return Promise.all([...roll('.intro-pass .piece', '110%', '-110%'), ...roll('.intro-land .piece', '220%', '0%')]);
}

const moveLines = (intro, from, to) => Promise.all([...intro.querySelectorAll('.intro-line')].map((line) => animate(
  line,
  [{ transform: `translateY(${from})` }, { transform: `translateY(${to})` }],
  { duration: 600, easing: EASE_ROLL },
)));

async function countUp(output) {
  const loaded = document.readyState === 'complete' ? Promise.resolve() : new Promise((resolve) => { addEventListener('load', resolve, { once: true }); });
  let isLoaded = false;
  Promise.race([loaded, wait(MAX_WAIT_MS)]).then(() => { isLoaded = true; });
  const start = performance.now();
  let progress = 0;
  while (progress < 1) {
    const now = await new Promise(requestAnimationFrame);
    const t = Math.min(1, (now - start) / COUNT_MS);
    progress = isLoaded ? t : Math.min(0.99, t);
    output.textContent = `${Math.max(0, Math.round((1 - (1 - progress) ** 3) * 100))}%`;
  }
}

function settle(intro) {
  scrollTo({ top: 0, behavior: 'instant' }); // browsers may still restore the old position on reload
  const page = document.querySelector('.page');
  const logo = intro.querySelector('.intro-logo');
  const target = document.querySelector('.brand svg').getBoundingClientRect();
  // The header ends up stuck to the top of the viewport, so measure the logo's place inside it.
  const headerTop = document.querySelector('.site-header').getBoundingClientRect().top;
  const from = logo.getBoundingClientRect();
  const x = target.left - from.left;
  const y = target.top - headerTop - from.top;
  const options = { duration: 1150, easing: EASE_SETTLE };
  return Promise.all([
    moveLines(intro, '0%', '-110%'),
    animate(logo, [{ transform: 'none' }, { transform: `translate(${x}px, ${y}px) scale(${target.width / from.width})` }], options),
    animate(page, [{ transform: 'translateY(100svh) scale(0.72)' }, { transform: 'translateY(0) scale(1)' }], options),
  ]);
}

async function play(intro) {
  const skipped = new Promise((resolve) => {
    ['pointerdown', 'keydown'].forEach((type) => addEventListener(type, resolve, { once: true }));
  });
  const sequence = async () => {
    await Promise.all([rollIn(intro), moveLines(intro, '110%', '0%'), countUp(intro.querySelector('[data-count]'))]);
    await wait(250);
    await settle(intro);
  };
  try {
    await Promise.race([sequence(), skipped]);
  } finally {
    scrollTo({ top: 0, behavior: 'instant' });
    document.querySelector('.page').getAnimations().forEach((animation) => animation.cancel());
    root.classList.remove('has-intro');
    intro.remove();
    history.scrollRestoration = 'auto';
  }
}

const intro = document.getElementById('intro');
export const introDone = intro && root.classList.contains('has-intro') ? play(intro) : Promise.resolve();
