import { useCallback, useState, type KeyboardEvent, type MutableRefObject, type ReactNode, type Ref } from 'react';

export type ClassValue = string | false | null | undefined;
export const cx = (...parts: ClassValue[]) => parts.filter(Boolean).join(' ');

export const sizeClass = { small: 'tp-sm', medium: 'tp-md', large: 'tp-lg' } as const;

/** Puts any icon (Tidepool, MUI or your own svg) in a slot that sets its size and color. */
export function Slot({ children, className }: { children: ReactNode; className?: string }) {
  if (children === null || children === undefined || children === false) return null;
  return <span className={cx('tp-icon', className)} aria-hidden="true">{children}</span>;
}

/** Controlled when `value` is set, otherwise keeps its own state. */
export function useControlled<T>(value: T | undefined, defaultValue: T, onChange?: (value: T) => void) {
  const [inner, setInner] = useState(defaultValue);
  const controlled = value !== undefined;
  const set = useCallback(
    (next: T) => {
      if (!controlled) setInner(next);
      onChange?.(next);
    },
    [controlled, onChange],
  );
  return [controlled ? value : inner, set] as const;
}

export function mergeRefs<T>(...refs: (Ref<T> | undefined)[]) {
  return (node: T | null) => {
    for (const ref of refs) {
      if (typeof ref === 'function') ref(node);
      else if (ref) (ref as MutableRefObject<T | null>).current = node;
    }
  };
}

/** Arrow, Home and End move focus between the enabled items of a group and, optionally, select them. */
export function moveFocus(event: KeyboardEvent<HTMLElement>, selector: string, select = false) {
  const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
  if (!step && event.key !== 'Home' && event.key !== 'End') return;
  const items = [...event.currentTarget.querySelectorAll<HTMLElement>(selector)].filter(
    (el) => !el.hasAttribute('disabled') && el.getAttribute('aria-disabled') !== 'true',
  );
  if (!items.length) return;
  event.preventDefault();
  const at = items.indexOf(document.activeElement as HTMLElement);
  const rtl = getComputedStyle(event.currentTarget).direction === 'rtl' && event.key.match(/Left|Right/) ? -1 : 1;
  const next = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1 : (at + (step ?? 0) * rtl + items.length) % items.length;
  items[next]?.focus();
  if (select) items[next]?.click();
}
