// SC4 Horizontal track (desktop only). Pin length is capped at 150% of the screen height.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function init(root: HTMLElement): () => void {
  const strip = root.querySelector<HTMLElement>('.strip');
  const viewport = root.querySelector<HTMLElement>('.viewport');
  if (!strip || !viewport) return () => {};

  root.classList.add('sc4-active');
  const hadTabindex = viewport.getAttribute('tabindex');
  viewport.removeAttribute('tabindex');
  viewport.removeAttribute('role');
  viewport.removeAttribute('aria-label');

  const travel = () => {
    const cs = getComputedStyle(viewport);
    const pad = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
    return Math.max(0, strip.offsetWidth + pad - viewport.clientWidth);
  };
  const pinLength = () => Math.min(travel(), window.innerHeight * 1.5);

  const ctx = gsap.context(() => {
    gsap.to(strip, {
      x: () => -travel(),
      ease: 'none',
      scrollTrigger: {
        trigger: root,
        start: 'top top',
        end: () => `+=${pinLength()}`,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        scrub: 0.8,
        invalidateOnRefresh: true,
      },
    });
  }, root);

  return () => {
    ctx.revert();
    root.classList.remove('sc4-active');
    if (hadTabindex !== null) viewport.setAttribute('tabindex', hadTabindex);
    viewport.setAttribute('role', 'region');
    viewport.setAttribute('aria-label', 'Job photos, scroll sideways');
  };
}
