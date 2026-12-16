import { createContext, forwardRef, useContext, useMemo, useSyncExternalStore, type HTMLAttributes } from 'react';
import { cx } from '../utils';
import { ToastProvider } from './Toast';

export type Theme = 'light' | 'dark';

const ThemeContext = createContext<{ theme: Theme; brand?: string }>({ theme: 'light' });

const query = '(prefers-color-scheme: dark)';
const media = () => (typeof window !== 'undefined' && typeof window.matchMedia === 'function' ? window.matchMedia(query) : undefined);
const subscribe = (cb: () => void) => {
  const m = media();
  m?.addEventListener('change', cb);
  return () => m?.removeEventListener('change', cb);
};

export interface TidepoolProviderProps extends HTMLAttributes<HTMLDivElement> {
  /** `system` follows the device setting. */
  theme?: Theme | 'system';
  /** A client brand from `brands/<name>/tokens.css`. */
  brand?: string;
  /** Page frame: `mobile` adds phone safe areas, `desktop` is for web apps with an AppShell. */
  layout?: 'none' | 'mobile' | 'desktop';
}

/** Wrap the app once. Sets the theme, the brand and the toast area. */
export const TidepoolProvider = forwardRef<HTMLDivElement, TidepoolProviderProps>(
  ({ theme = 'light', brand, layout = 'none', className, children, ...rest }, ref) => {
    const dark = useSyncExternalStore(subscribe, () => media()?.matches ?? false, () => false);
    const resolved: Theme = theme === 'system' ? (dark ? 'dark' : 'light') : theme;
    const value = useMemo(() => ({ theme: resolved, brand }), [resolved, brand]);
    return (
      <ThemeContext.Provider value={value}>
        <div
          ref={ref}
          data-theme={resolved}
          data-brand={brand}
          className={cx('tp-app', layout !== 'none' && `tp-${layout}`, className)}
          {...rest}
        >
          <ToastProvider>{children}</ToastProvider>
        </div>
      </ThemeContext.Provider>
    );
  },
);
TidepoolProvider.displayName = 'TidepoolProvider';

/** The theme (`light` or `dark`) and brand in use. */
export const useTheme = () => useContext(ThemeContext);
