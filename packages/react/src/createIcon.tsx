import { forwardRef, type ReactNode, type SVGProps } from 'react';
import { cx } from './utils';

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Accessible name. Leave it out when text next to the icon already says the same thing. */
  title?: string;
}

/** Wraps 24px Material path data as a Tidepool icon: 20px by default, colored by its parent. */
export function createIcon(name: string, shapes: ReactNode) {
  const Icon = forwardRef<SVGSVGElement, IconProps>(({ title, className, ...rest }, ref) => (
    <svg
      ref={ref}
      viewBox="0 0 24 24"
      className={cx('tp-icon', className)}
      focusable="false"
      {...(title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true })}
      {...rest}
    >
      {shapes}
    </svg>
  ));
  Icon.displayName = `${name}Icon`;
  return Icon;
}
