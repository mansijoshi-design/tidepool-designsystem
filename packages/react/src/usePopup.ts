import { useEffect, useLayoutEffect, type RefObject } from 'react';

// Layout effects warn during server rendering, where there is nothing to place anyway.
const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export type Placement = 'top' | 'bottom' | 'left' | 'right';
interface Options {
  open: boolean;
  anchor: RefObject<HTMLElement | null>;
  popup: RefObject<HTMLElement | null>;
  placement?: Placement;
  align?: 'start' | 'center' | 'end';
  gap?: number;
  matchWidth?: boolean;
}

const opposite: Record<Placement, Placement> = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' };
const EDGE = 8;

/**
 * Shows an element in the browser's top layer next to its anchor, so dialogs, tables and scroll areas never clip it.
 * Flips to the other side when there is no room and follows the anchor while the page scrolls.
 */
export function usePopup({ open, anchor, popup, placement = 'bottom', align = 'start', gap = 4, matchWidth }: Options) {
  useBrowserLayoutEffect(() => {
    const el = popup.current;
    const target = anchor.current;
    if (!open || !el || !target) return;
    if (typeof el.showPopover === 'function') {
      el.setAttribute('popover', 'manual');
      if (!el.matches(':popover-open')) el.showPopover();
    }
    const place = () => {
      const a = target.getBoundingClientRect();
      const rtl = getComputedStyle(target).direction === 'rtl';
      if (matchWidth) el.style.width = `${a.width}px`;
      // offset sizes ignore the entrance animation's transform
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;
      const room: Record<Placement, number> = { top: a.top - gap - h, bottom: vh - a.bottom - gap - h, left: a.left - gap - w, right: vw - a.right - gap - w };
      const side = room[placement] < EDGE && room[opposite[placement]] > room[placement] ? opposite[placement] : placement;
      const vertical = side === 'top' || side === 'bottom';
      const start = rtl ? a.right - w : a.left;
      const end = rtl ? a.left : a.right - w;
      const x = vertical ? (align === 'center' ? a.left + (a.width - w) / 2 : align === 'end' ? end : start) : side === 'left' ? a.left - gap - w : a.right + gap;
      const y = vertical ? (side === 'top' ? a.top - gap - h : a.bottom + gap) : a.top + (a.height - h) / 2;
      const left = Math.max(EDGE, Math.min(x, vw - w - EDGE));
      const top = Math.max(EDGE, Math.min(y, vh - h - EDGE));
      el.style.left = `${left}px`;
      el.style.top = `${top}px`;
      el.dataset.placement = side;
      el.style.setProperty('--arrow', `${vertical ? a.left + a.width / 2 - left : a.top + a.height / 2 - top}px`);
    };
    place();
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(place) : undefined;
    observer?.observe(el);
    window.addEventListener('scroll', place, true);
    window.addEventListener('resize', place);
    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', place, true);
      window.removeEventListener('resize', place);
    };
  }, [open, anchor, popup, placement, align, gap, matchWidth]);
}
