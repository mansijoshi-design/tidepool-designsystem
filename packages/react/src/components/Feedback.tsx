import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { CheckCircleIcon, CloseIcon, ErrorIcon, InfoIcon, WarningIcon } from '../icons';
import { cx, Slot } from '../utils';
import type { Size } from './Button';

export type StatusColor = 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
export type Hue = 'violet' | 'magenta' | 'coral' | 'olive' | 'cobalt';

export const statusIcon = {
  neutral: <InfoIcon />,
  primary: <InfoIcon />,
  info: <InfoIcon />,
  success: <CheckCircleIcon />,
  warning: <WarningIcon />,
  danger: <ErrorIcon />,
};

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'color'> {
  variant?: 'subtle' | 'outlined' | 'filled';
  color?: StatusColor;
  title?: ReactNode;
  /** Replaces the icon that comes with the color. `null` removes it. */
  leadingIcon?: ReactNode;
  /** Text of the action link. Needs `onAction`. */
  actionLabel?: string;
  onAction?: () => void;
  /** Adds a close button. */
  onDismiss?: () => void;
}

/** A status message inside the page. Use `role="alert"` for an error that appears after an action. */
export const Alert = forwardRef<HTMLDivElement, AlertProps>(
  ({ variant = 'subtle', color = 'primary', title, leadingIcon, actionLabel, onAction, onDismiss, role = 'status', className, children, ...rest }, ref) => (
    <div ref={ref} role={role} className={cx('tp-alert', color !== 'primary' && `tp-${color}`, variant !== 'subtle' && `tp-${variant}`, className)} {...rest}>
      <Slot>{leadingIcon === undefined ? statusIcon[color] : leadingIcon}</Slot>
      <div className="tp-alert-content">
        {title && <span className="tp-alert-title">{title}</span>}
        {children && <div>{children}</div>}
        {actionLabel && <button type="button" className="tp-alert-action" onClick={onAction}>{actionLabel}</button>}
      </div>
      {onDismiss && (
        <button type="button" className="tp-dismiss" aria-label="Dismiss" onClick={onDismiss}><CloseIcon /></button>
      )}
    </div>
  ),
);
Alert.displayName = 'Alert';

const tagSize = { small: 'tp-sm', medium: 'tp-md', large: 'tp-lg' } as const;

export interface TagProps extends Omit<HTMLAttributes<HTMLElement>, 'color'> {
  variant?: 'subtle' | 'outlined' | 'filled';
  /** Status colors carry meaning. The five hues are for categories: keep one category per hue. */
  color?: StatusColor | Hue;
  size?: Size;
  shape?: 'rounded' | 'pill';
  leadingIcon?: ReactNode;
  /** Adds a remove button. */
  onDismiss?: () => void;
  /** Name of the remove button. Defaults to "Remove" and the label. */
  dismissLabel?: string;
  /** Makes the tag a filter the person can switch on and off. */
  selected?: boolean;
}

/** Labels a status or a category in one to three words. */
export const Tag = forwardRef<HTMLElement, TagProps>(
  ({ variant = 'subtle', color = 'neutral', size = 'medium', shape = 'rounded', leadingIcon, onDismiss, dismissLabel, selected, className, children, ...rest }, ref) => {
    const classes = cx('tp-tag', `tp-${color}`, tagSize[size], variant !== 'subtle' && `tp-${variant}`, shape === 'pill' && 'tp-pill', selected && 'tp-selected', className);
    if (selected !== undefined) {
      return (
        <button ref={ref as never} type="button" aria-pressed={selected} className={classes} {...(rest as object)}>
          <Slot>{leadingIcon}</Slot>{children}
        </button>
      );
    }
    return (
      <span ref={ref as never} className={classes} {...rest}>
        <Slot>{leadingIcon}</Slot>
        {children}
        {onDismiss && (
          <button type="button" className="tp-clear" aria-label={dismissLabel ?? `Remove ${typeof children === 'string' ? children : ''}`.trim()} onClick={onDismiss}>
            <CloseIcon />
          </button>
        )}
      </span>
    );
  },
);
Tag.displayName = 'Tag';

export interface ProgressProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color'> {
  /** Required: what is being measured. */
  'aria-label': string;
  /** 0 to `max`. */
  value: number;
  max?: number;
  color?: 'primary' | 'success' | 'warning' | 'danger';
}

/** Shows how much of something is done or used. Put the number or a word next to it. */
export const Progress = forwardRef<HTMLDivElement, ProgressProps>(({ value, max = 100, color = 'primary', className, style, ...rest }, ref) => {
  const share = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div
      ref={ref}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      className={cx('tp-progress', color !== 'primary' && `tp-${color}`, className)}
      style={{ ...style, ['--value' as string]: share }}
      {...rest}
    >
      <span />
    </div>
  );
});
Progress.displayName = 'Progress';
