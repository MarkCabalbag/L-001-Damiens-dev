// SC8 Drawn line: a copper pipe draws itself down the four promises, with a joint at each one.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function init(root: HTMLElement): () => void {
  const track = root.querySelector<HTMLElement>('.track');
  const draw = root.querySelector<SVGPathElement>('.pipe-draw');
  const points = Array.from(root.querySelectorAll<HTMLElement>('[data-point]'));
  if (!track || !draw) return () => {};

  root.classList.add('sc8-active');

  const ctx = gsap.context(() => {
    gsap.set(draw, { strokeDashoffset: 1 });
    gsap.to(draw, {
      strokeDashoffset: 0,
      ease: 'none',
      scrollTrigger: { trigger: track, start: 'top 65%', end: 'bottom 65%', scrub: 0.6, invalidateOnRefresh: true },
    });
    points.forEach((p) => {
      ScrollTrigger.create({
        trigger: p,
        start: 'top 65%',
        onEnter: () => p.classList.add('is-reached'),
        onLeaveBack: () => p.classList.remove('is-reached'),
        invalidateOnRefresh: true,
      });
    });
  }, root);

  return () => {
    ctx.revert();
    points.forEach((p) => p.classList.remove('is-reached'));
    root.classList.remove('sc8-active');
  };
}
