'use client';
import { useEffect, useState } from 'react';

/**
 * Thin accent bar showing how far down the story the reader is. It hugs the
 * bottom edge of the sticky section nav (measured live, so it never covers
 * the nav) and falls back to the top of the viewport when there is no nav.
 */
export function ReadingProgress() {
  const [p, setP] = useState(0);
  const [top, setTop] = useState(0);
  useEffect(() => {
    let raf = 0;
    const nav = document.querySelector<HTMLElement>('nav.sticky');
    const update = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setP(max > 0 ? Math.min(1, h.scrollTop / max) : 0);
      if (nav) setTop(Math.max(0, Math.round(nav.getBoundingClientRect().bottom) - 2));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return <div className="reading-progress" style={{ top, transform: `scaleX(${p})` }} aria-hidden="true" />;
}
