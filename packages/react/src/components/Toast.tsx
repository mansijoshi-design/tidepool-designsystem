import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { cx, Slot } from '../utils';
import { Button } from './Button';
import { statusIcon } from './Feedback';

export interface ToastOptions {
  message: ReactNode;
  status?: 'info' | 'success' | 'warning' | 'danger';
  /** Text of the one action, such as "Undo". */
  actionLabel?: string;
  onAction?: () => void;
  /** Time on screen in ms. Defaults to 5 seconds, 8 with an action. */
  duration?: number;
}

export interface ToastProps extends Omit<ToastOptions, 'duration'> {
  className?: string;
}

/** The toast surface. In an app, call `useToast()` instead of placing it by hand. */
export function Toast({ message, status = 'info', actionLabel, onAction, className }: ToastProps) {
  return (
    <div role="status" className={cx('tp-toast', status !== 'info' && `tp-${status}`, className)}>
      <Slot>{statusIcon[status]}</Slot>
      <span className="tp-toast-text">{message}</span>
      {actionLabel && <Button variant="text" size="small" onClick={onAction}>{actionLabel}</Button>}
    </div>
  );
}

const ToastContext = createContext<((options: ToastOptions) => void) | null>(null);

/** Queues toasts and shows them one at a time. TidepoolProvider already includes it. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [queue, setQueue] = useState<(ToastOptions & { id: number })[]>([]);
  const [paused, setPaused] = useState(false);
  const nextId = useRef(0);
  const current = queue[0];
  const show = useCallback((options: ToastOptions) => setQueue((q) => [...q, { ...options, id: nextId.current++ }]), []);
  const close = useCallback(() => {
    setPaused(false);
    setQueue((q) => q.slice(1));
  }, []);

  useEffect(() => {
    if (!current || paused) return;
    const timer = setTimeout(close, current.duration ?? (current.actionLabel ? 8000 : 5000));
    return () => clearTimeout(timer);
  }, [current, paused, close]);

  const region = useMemo(
    () => (
      // Always in the page, so screen readers announce what appears in it.
      <div className="tp-toast-region" aria-live="polite">
        {current && (
          <div
            key={current.id}
            className="tp-enter"
            style={{ width: '100%', display: 'flex', justifyContent: 'center' }}
            onPointerEnter={() => setPaused(true)}
            onPointerLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <Toast
              {...current}
              onAction={() => {
                current.onAction?.();
                close();
              }}
            />
          </div>
        )}
      </div>
    ),
    [current, close],
  );
  return (
    <ToastContext.Provider value={show}>
      {children}
      {region}
    </ToastContext.Provider>
  );
}

/** Returns a function that shows a toast: `toast({ message: 'Note deleted', actionLabel: 'Undo', onAction })`. */
export function useToast() {
  const show = useContext(ToastContext);
  if (!show) throw new Error('useToast needs a <TidepoolProvider> around the app.');
  return show;
}
