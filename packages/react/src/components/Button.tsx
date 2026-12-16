import { forwardRef, type ButtonHTMLAttributes, type AnchorHTMLAttributes, type ReactNode, type Ref } from 'react';
import { cx, sizeClass, Slot } from '../utils';

export type ButtonVariant = 'contained' | 'outlined' | 'text';
export type ButtonColor = 'primary' | 'neutral' | 'danger';
export type Size = 'small' | 'medium' | 'large';

const look = (variant: ButtonVariant, color: ButtonColor, size: Size) =>
  cx('tp-btn', `tp-${color}`, variant !== 'contained' && `tp-${variant}`, sizeClass[size]);

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'color'> {
  /** Emphasis. Use one `contained` primary per view. */
  variant?: ButtonVariant;
  /** `danger` is only for the final confirming step of a destructive action. */
  color?: ButtonColor;
  /** 28, 36 or 44px tall. Use `large` on touch screens. */
  size?: Size;
  /** Icon before the label. */
  leadingIcon?: ReactNode;
  /** Icon after the label. */
  trailingIcon?: ReactNode;
  /** Shows a spinner and blocks clicks while work is in progress. */
  loading?: boolean;
  /** Fills the width of its container. */
  fullWidth?: boolean;
  /** Renders a link that looks like a button. */
  href?: string;
}

/** Triggers an action. Start the label with a verb. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'contained', color = 'primary', size = 'medium', leadingIcon, trailingIcon, loading, fullWidth, href, type = 'button', className, children, onClick, ...rest }, ref) => {
    const classes = cx(look(variant, color, size), fullWidth && 'tp-block', loading && 'tp-loading', className);
    const content = (
      <>
        <Slot>{leadingIcon}</Slot>
        <span>{children}</span>
        <Slot>{trailingIcon}</Slot>
        {loading && <span className="tp-spinner" aria-hidden="true" />}
      </>
    );
    if (href !== undefined && !rest.disabled) {
      return (
        <a ref={ref as unknown as Ref<HTMLAnchorElement>} href={href} className={classes} onClick={onClick as never} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
          {content}
        </a>
      );
    }
    return (
      <button
        ref={ref}
        type={type}
        className={classes}
        aria-busy={loading || undefined}
        aria-disabled={loading || undefined}
        onClick={loading ? (e) => e.preventDefault() : onClick}
        {...rest}
      >
        {content}
      </button>
    );
  },
);
Button.displayName = 'Button';

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'color' | 'children'> {
  /** The icon to show. */
  icon: ReactNode;
  /** Required: the name screen readers announce, such as "Delete note". */
  'aria-label': string;
  variant?: ButtonVariant;
  color?: ButtonColor;
  /** 28, 36 or 44px square. Use `large` on touch screens. */
  size?: Size;
}

/** One action shown as a well-known icon. Add a Tooltip when the icon is not obvious. */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ icon, variant = 'text', color = 'neutral', size = 'medium', type = 'button', className, ...rest }, ref) => (
    <button ref={ref} type={type} className={cx(look(variant, color, size), 'tp-icon-btn', className)} {...rest}>
      <Slot>{icon}</Slot>
    </button>
  ),
);
IconButton.displayName = 'IconButton';
