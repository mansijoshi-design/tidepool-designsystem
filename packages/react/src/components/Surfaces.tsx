import { forwardRef, useEffect, useId, useRef, type HTMLAttributes, type LabelHTMLAttributes, type ReactNode } from 'react';
import { CloseIcon } from '../icons';
import { cx, mergeRefs } from '../utils';

export interface SurfaceProps extends HTMLAttributes<HTMLDivElement> {
  /** Depth. `sm`, `md` and `lg` float above the page with a shadow. */
  elevation?: 'recessed' | 'default' | 'subtle' | 'sm' | 'md' | 'lg';
}

const elevationClass = { recessed: 'tp-surface-recessed', default: '', subtle: 'tp-surface-subtle', sm: 'tp-shadow-sm', md: 'tp-shadow-md', lg: 'tp-shadow-lg' };

/** A plain area of depth. For content with a title, use Card. */
export const Surface = forwardRef<HTMLDivElement, SurfaceProps>(({ elevation = 'default', className, ...rest }, ref) => (
  <div ref={ref} className={cx('tp-surface', elevationClass[elevation], className)} {...rest} />
));
Surface.displayName = 'Surface';

export interface CardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** `outlined` for most cards, `raised` when it floats above the page, `subtle` for quiet content, `tinted` for a tip or a key idea, `hero` for the one emphasized card on a screen. */
  variant?: 'outlined' | 'raised' | 'subtle' | 'tinted' | 'hero';
  padding?: 'compact' | 'default' | 'comfortable';
  /** A result, such as a quiz answer. Use it on `outlined` cards only, and add a word and an icon as well. */
  status?: 'default' | 'success' | 'danger';
  /** For a card that holds one Radio or Checkbox: the whole card is clickable and shows the choice. */
  selectable?: boolean;
  /** Image or other media at the top, edge to edge. */
  media?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  /** Buttons at the bottom. */
  actions?: ReactNode;
}

/**
 * Groups one piece of content that can stand on its own, such as a summary, a plan or a tip. Pass `title` and `description`, your own children, or both.
 *
 * Use Surface for a plain area without a title, and Alert for a message about something that happened. Show one hero card per screen, and never put a raised card inside a raised card.
 */
export const Card = forwardRef<HTMLElement, CardProps>(
  ({ variant = 'outlined', padding = 'default', status = 'default', selectable, media, title, description, actions, className, children, ...rest }, ref) => {
    const classes = cx('tp-card', variant !== 'outlined' && `tp-${variant}`, padding !== 'default' && `tp-${padding}`, status !== 'default' && `tp-${status}`, selectable && 'tp-selectable', className);
    const body = (
      <>
        {media && <div className="tp-card-media">{media}</div>}
        {title && <h3 className="tp-card-title">{title}</h3>}
        {description && <p className="tp-card-text">{description}</p>}
        {children}
        {actions && <div className="tp-card-actions">{actions}</div>}
      </>
    );
    if (selectable) {
      // A click anywhere on the card reaches the Radio or Checkbox inside it.
      const choose = (e: React.MouseEvent<HTMLElement>) => {
        if (!(e.target as HTMLElement).closest('label,button,a,input,select,textarea')) e.currentTarget.querySelector<HTMLInputElement>('input')?.click();
      };
      return <div ref={ref as never} className={classes} onClick={choose} {...(rest as LabelHTMLAttributes<HTMLDivElement>)}>{body}</div>;
    }
    return <article ref={ref} className={classes} {...rest}>{body}</article>;
  },
);
Card.displayName = 'Card';

export interface DividerProps extends HTMLAttributes<HTMLHRElement> {
  orientation?: 'horizontal' | 'vertical';
}

/** A hairline between groups. */
export const Divider = forwardRef<HTMLHRElement, DividerProps>(({ orientation = 'horizontal', className, ...rest }, ref) => (
  <hr ref={ref} aria-orientation={orientation} className={cx('tp-divider', orientation === 'vertical' && 'tp-vertical', className)} {...rest} />
));
Divider.displayName = 'Divider';

export interface DialogProps {
  open: boolean;
  /** Called by the close button, Escape and a click outside. Set `open` to false here. */
  onClose: () => void;
  title: ReactNode;
  /** 400, 560 or 720px wide. */
  size?: 'small' | 'medium' | 'large';
  /** `danger` colors the title, for destructive confirmations. */
  status?: 'default' | 'danger';
  /** `bottom` is a sheet for phones. */
  placement?: 'center' | 'bottom';
  /** Buttons. Put the primary one last. */
  footer?: ReactNode;
  hideClose?: boolean;
  className?: string;
  children?: ReactNode;
}

/** Asks for a decision or a short task on top of the page. Traps focus and gives it back on close. */
export const Dialog = forwardRef<HTMLDialogElement, DialogProps>(
  ({ open, onClose, title, size = 'medium', status = 'default', placement = 'center', footer, hideClose, className, children }, ref) => {
    const dialog = useRef<HTMLDialogElement>(null);
    const id = useId();
    const downOnBackdrop = useRef(false);
    useEffect(() => {
      const el = dialog.current;
      if (!el) return;
      if (open && !el.open) el.showModal();
      if (!open && el.open) el.close();
    }, [open]);
    return (
      <dialog
        ref={mergeRefs(dialog, ref)}
        aria-labelledby={id}
        className={cx('tp-dialog', size !== 'medium' && `tp-${size}`, status === 'danger' && 'tp-danger', placement === 'bottom' && 'tp-sheet', className)}
        onCancel={(e) => {
          // Let the parent decide, so `open` stays the single source of truth.
          if (e.target !== dialog.current) return;
          e.preventDefault();
          onClose();
        }}
        onMouseDown={(e) => (downOnBackdrop.current = e.target === dialog.current)}
        onClick={(e) => {
          if (e.target !== dialog.current || !downOnBackdrop.current) return;
          const r = e.currentTarget.getBoundingClientRect();
          if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) onClose();
        }}
      >
        <header className="tp-dialog-head">
          <h2 id={id} className="tp-h2">{title}</h2>
          {!hideClose && <button type="button" className="tp-dismiss" aria-label="Close" onClick={onClose}><CloseIcon /></button>}
        </header>
        <div className="tp-dialog-body">{open && children}</div>
        {footer && <footer className="tp-dialog-foot">{footer}</footer>}
      </dialog>
    );
  },
);
Dialog.displayName = 'Dialog';
