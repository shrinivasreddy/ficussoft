'use client';

import { useEffect, useRef, type RefObject } from 'react';

export function useScrollReveal(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const section = root.current;
    if (!section || !('IntersectionObserver' in window)) return;
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    if (!motion.matches) return;

    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        target.classList.add('ficus-revealed');
      }
    }, { threshold: 0.08 });

    section.querySelectorAll('[data-reveal]').forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [root]);
}

export function ScrollCounter({ value }: { value: string }) {
  const target = useRef<HTMLSpanElement>(null);
  const animated = useRef<HTMLSpanElement>(null);
  const played = useRef(new Set<string>());

  useEffect(() => {
    const element = target.current;
    const output = animated.current;
    if (!element || !output || played.current.has(value) || !('IntersectionObserver' in window)) return;

    const metric = /^(\d+)(?:\.(\d+))?(.*)$/.exec(value);
    if (!metric) return;
    const [, integer, fraction, suffix] = metric;
    const final = Number(fraction === undefined ? integer : `${integer}.${fraction}`);
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    if (!motion.matches) return;

    let frame = 0;
    let started: number | undefined;

    function finish() {
      cancelAnimationFrame(frame);
      element?.classList.remove('ficus-counting');
      if (output) output.textContent = '';
    }

    function tick(now: number) {
      started ??= now;
      const progress = Math.min(1, (now - started) / 1700);
      if (progress === 1) {
        finish();
        return;
      }
      const next = final * (1 - (1 - progress) ** 3);
      const [whole, decimal] = next.toFixed(fraction?.length ?? 0).split('.');
      if (output) output.textContent = whole.padStart(integer.length > 1 && integer.startsWith('0') ? integer.length : 1, '0')
        + (decimal === undefined ? '' : `.${decimal}`) + suffix;
      frame = requestAnimationFrame(tick);
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (!motion.matches) return;
      played.current.add(value);
      output.textContent = '0' + (fraction ? '.' + '0'.repeat(fraction.length) : '') + suffix;
      element.classList.add('ficus-counting');
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    observer.observe(element);
    motion.addEventListener('change', finish);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', finish);
      finish();
    };
  }, [value]);

  return <span className="ficus-counter" ref={target}>
    <span>{value}</span>
    <span className="ficus-counter-tick" aria-hidden="true" ref={animated} />
  </span>;
}
