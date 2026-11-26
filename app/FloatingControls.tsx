'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

const hoverTargets = 'a, button, summary, [role="button"], [role="tab"], [role="link"]';
const editingTargets = 'input, textarea, select, label, [contenteditable]:not([contenteditable="false"])';
const selectableText = 'p, h1, h2, h3, h4, h5, h6, pre, code, blockquote';

function Pointer() {
  const dot = useRef<HTMLSpanElement>(null);
  const ring = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    const point = dot.current;
    const trail = ring.current;
    if (!point || !trail) return;

    let frame = 0;
    let lastTime = 0;
    let x = 0;
    let y = 0;
    let ringX = 0;
    let ringY = 0;
    let visible = false;
    let mode = 'default';

    function draw(time: number) {
      frame = 0;
      const ease = 1 - Math.exp(-Math.min(time - lastTime || 16, 50) / 62);
      lastTime = time;
      ringX += (x - ringX) * ease;
      ringY += (y - ringY) * ease;
      point!.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      trail!.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      if (document.documentElement.dataset.ficusPointer !== mode) {
        document.documentElement.dataset.ficusPointer = mode;
      }
      if (Math.abs(x - ringX) + Math.abs(y - ringY) > .2) {
        frame = requestAnimationFrame(draw);
      }
    }

    function hide() {
      visible = false;
      cancelAnimationFrame(frame);
      frame = 0;
      delete document.documentElement.dataset.ficusPointer;
    }

    function move(event: PointerEvent) {
      const target = event.target;
      if (!media.matches || event.pointerType !== 'mouse' || event.buttons || !(target instanceof Element)) {
        hide();
        return;
      }

      const interactive = target.closest(hoverTargets);
      if (target.closest(editingTargets) || (!interactive && target.closest(selectableText))) {
        hide();
        return;
      }

      x = event.clientX;
      y = event.clientY;
      if (!visible) {
        visible = true;
        ringX = x;
        ringY = y;
        lastTime = 0;
      }
      mode = interactive ? 'interactive' : 'default';
      if (!frame) frame = requestAnimationFrame(draw);
    }

    function attach() {
      hide();
      if (media.matches) {
        window.addEventListener('pointermove', move, { passive: true });
        window.addEventListener('pointerdown', hide);
        window.addEventListener('pointerup', move);
        window.addEventListener('blur', hide);
        window.addEventListener('scroll', hide, { passive: true });
        document.documentElement.addEventListener('pointerleave', hide);
      } else {
        detach();
      }
    }

    function detach() {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', hide);
      window.removeEventListener('pointerup', move);
      window.removeEventListener('blur', hide);
      window.removeEventListener('scroll', hide);
      document.documentElement.removeEventListener('pointerleave', hide);
      hide();
    }

    attach();
    media.addEventListener('change', attach);
    return () => {
      media.removeEventListener('change', attach);
      detach();
    };
  }, []);

  return <div className="ficus-pointer" aria-hidden="true">
    <span className="ficus-pointer-dot" ref={dot} />
    <span className="ficus-pointer-ring" ref={ring} />
  </div>;
}

export default function FloatingControls() {
  const button = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const control = button.current;
    const progressBar = document.querySelector<HTMLElement>('.px-progress');
    const footer = document.querySelector('.px-footer, .policy-page > footer');
    if (!control) return;

    let frame = 0;
    function update() {
      frame = 0;
      const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollRange > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollRange)) : 0;
      control!.style.setProperty('--scroll-progress', String(progress));
      progressBar?.style.setProperty('--scroll-progress', String(progress));
      control!.classList.toggle('is-visible', window.scrollY > 100);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    const observer = new IntersectionObserver(([entry]) => {
      control.classList.toggle('is-at-footer', entry.isIntersecting);
    });
    if (footer) observer.observe(footer);
    const resizeObserver = new ResizeObserver(schedule);
    resizeObserver.observe(document.body);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    schedule();
    return () => {
      observer.disconnect();
      resizeObserver.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [pathname]);

  return <>
    <button
      ref={button}
      className="ficus-back-top"
      type="button"
      aria-label="Scroll to top"
      onClick={(event) => {
        if (event.detail === 0) {
          document.querySelector<HTMLElement>('.premium-site .skip-link, .policy-page > header a')?.focus({ preventScroll: true });
        }
        window.scrollTo({
          top: 0,
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        });
      }}
    >
      <span className="ficus-back-top-label" aria-hidden="true">Scroll to top</span>
      <span className="ficus-back-top-track" aria-hidden="true" />
    </button>
    <Pointer />
  </>;
}
