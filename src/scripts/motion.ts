// Lenis + GSAP setup, hero entrance, scene loader (MASTER-PROMPT section 7).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

type SceneModule = { init: (root: HTMLElement) => () => void };
const scenes: Record<string, () => Promise<SceneModule>> = {
  sc4: () => import('./scenes/sc4-track'),
  sc8: () => import('./scenes/sc8-line'),
};

function loadScene(name: string, root: HTMLElement) {
  let cleanup: (() => void) | undefined;
  let cancelled = false;
  scenes[name]?.().then((m) => {
    if (!cancelled) cleanup = m.init(root);
  });
  return () => {
    cancelled = true;
    cleanup?.();
  };
}

function startScenes(allowed: string[]) {
  const cleanups: Array<() => void> = [];
  document.querySelectorAll<HTMLElement>('[data-scene]').forEach((el) => {
    const name = el.dataset.scene!;
    if (allowed.includes(name)) cleanups.push(loadScene(name, el));
  });
  return () => cleanups.forEach((c) => c());
}

// Hero entrance: runs once on load, finishes inside 0.9s. CSS paints the final state first.
function heroEntrance() {
  const els = document.querySelectorAll<HTMLElement>('[data-enter]');
  if (!els.length) return;
  gsap.from(els, { opacity: 0, y: 16, duration: 0.6, stagger: 0.06, ease: 'power3.out', clearProps: 'opacity,transform' });
}

let lenis: Lenis | null = null;
function startLenis() {
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  const tick = (time: number) => lenis?.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  return () => {
    gsap.ticker.remove(tick);
    lenis?.destroy();
    lenis = null;
  };
}

// Same-page anchor links scroll under the sticky header.
document.addEventListener('click', (e) => {
  const a = (e.target as HTMLElement).closest?.('a[href*="#"]') as HTMLAnchorElement | null;
  if (!a || !lenis) return;
  const url = new URL(a.href, location.href);
  if (url.pathname !== location.pathname || !url.hash) return;
  const target = document.querySelector<HTMLElement>(url.hash);
  if (!target) return;
  e.preventDefault();
  const header = document.getElementById('site-header');
  lenis.scrollTo(target, { offset: -((header?.offsetHeight ?? 72) + 8) });
  history.pushState(null, '', url.hash);
});

const mm = gsap.matchMedia();
mm.add('(prefers-reduced-motion: no-preference) and (min-width: 1024px)', () => {
  const stopLenis = startLenis();
  heroEntrance();
  const stopScenes = startScenes(['sc4', 'sc8']);
  return () => { stopScenes(); stopLenis(); };
});
mm.add('(prefers-reduced-motion: no-preference) and (max-width: 1023px)', () => {
  heroEntrance();
  // SC4 has no pin on small screens: the strip is a native swipe row with scroll-snap.
  const stopScenes = startScenes(['sc8']);
  return () => stopScenes();
});
mm.add('(prefers-reduced-motion: reduce)', () => {
  // No Lenis, no scroll effects, everything in its final state.
});

const refresh = () => ScrollTrigger.refresh();
document.fonts?.ready.then(refresh);
window.addEventListener('load', refresh);
