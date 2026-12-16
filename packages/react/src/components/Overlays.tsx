import { cloneElement, createContext, forwardRef, useContext, useEffect, useId, useRef, useState, type ButtonHTMLAttributes, type KeyboardEvent, type ReactElement, type ReactNode, type Ref } from 'react';
import { cx, mergeRefs, moveFocus, Slot } from '../utils';
import { usePopup, type Placement } from '../usePopup';

const MenuContext = createContext<() => void>(() => {});

export interface MenuProps {
  /** The Button or IconButton that opens the menu. */
  trigger: ReactElement;
  /** MenuItem and Divider elements. */
  children: ReactNode;
  /** Which edge of the trigger the menu lines up with. */
  align?: 'start' | 'end';
}

/** A list of actions that opens from a button. To choose a value, use Select. */
export function Menu({ trigger, children, align = 'start' }: MenuProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const anchor = useRef<HTMLElement>(null);
  const popup = useRef<HTMLDivElement>(null);
  usePopup({ open, anchor, popup, align });

  const close = () => {
    setOpen(false);
    anchor.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    popup.current?.querySelector<HTMLElement>('[role=menuitem]:not([disabled])')?.focus();
    const outside = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!popup.current?.contains(t) && !anchor.current?.contains(t)) setOpen(false);
    };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);

  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      close();
    } else if (e.key === 'Tab') setOpen(false);
    else if (e.key.length === 1 && /\S/.test(e.key)) {
      const items = [...e.currentTarget.querySelectorAll<HTMLElement>('[role=menuitem]:not([disabled])')];
      const from = items.indexOf(document.activeElement as HTMLElement) + 1;
      [...items.slice(from), ...items.slice(0, from)].find((i) => i.textContent?.trim().toLowerCase().startsWith(e.key.toLowerCase()))?.focus();
    } else moveFocus(e, '[role=menuitem]');
  };

  return (
    <>
      {cloneElement(trigger, {
        ref: mergeRefs(anchor, (trigger as unknown as { ref?: Ref<HTMLElement> }).ref),
        id: trigger.props.id ?? `${id}-trigger`,
        'aria-haspopup': 'menu',
        'aria-expanded': open,
        onClick: (e: unknown) => {
          trigger.props.onClick?.(e);
          setOpen((o) => !o);
        },
        onKeyDown: (e: KeyboardEvent) => {
          trigger.props.onKeyDown?.(e);
          if (e.key === 'ArrowDown' && !open) {
            e.preventDefault();
            setOpen(true);
          }
        },
      })}
      {open && (
        <div ref={popup} className="tp-popup">
          <div role="menu" aria-labelledby={trigger.props.id ?? `${id}-trigger`} className="tp-menu" onKeyDown={onKeyDown}>
            <MenuContext.Provider value={close}>{children}</MenuContext.Provider>
          </div>
        </div>
      )}
    </>
  );
}

export interface MenuItemProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'color'> {
  /** `danger` is for destructive actions. Put it last, after a Divider. */
  color?: 'default' | 'danger';
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
}

/** One action in a Menu. Choosing it closes the menu. */
export const MenuItem = forwardRef<HTMLButtonElement, MenuItemProps>(({ color = 'default', leadingIcon, trailingIcon, className, children, onClick, ...rest }, ref) => {
  const close = useContext(MenuContext);
  return (
    <button
      ref={ref}
      type="button"
      role="menuitem"
      tabIndex={-1}
      className={cx('tp-menu-item', color === 'danger' && 'tp-danger', className)}
      onClick={(e) => {
        close();
        onClick?.(e);
      }}
      {...rest}
    >
      <Slot>{leadingIcon}</Slot>
      <span className="tp-menu-label">{children}</span>
      <Slot>{trailingIcon}</Slot>
    </button>
  );
});
MenuItem.displayName = 'MenuItem';

export interface TooltipProps {
  /** Short help. Never the only place for something people need. */
  text: ReactNode;
  title?: ReactNode;
  placement?: Placement;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  /** One focusable element, such as an IconButton. */
  children: ReactElement;
}

/** A short hint on hover and on keyboard focus. Escape hides it. */
export function Tooltip({ text, title, placement = 'top', leadingIcon, trailingIcon, children }: TooltipProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const anchor = useRef<HTMLElement>(null);
  const popup = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  usePopup({ open, anchor, popup, placement, align: 'center', gap: 8 });

  const hide = () => {
    clearTimeout(timer.current);
    setOpen(false);
  };
  useEffect(() => {
    if (!open) return;
    const onKey = (e: globalThis.KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const also = (name: string, run: () => void) => (e: unknown) => {
    children.props[name]?.(e);
    run();
  };
  return (
    <>
      {cloneElement(children, {
        ref: mergeRefs(anchor, (children as unknown as { ref?: Ref<HTMLElement> }).ref),
        'aria-describedby': cx(children.props['aria-describedby'], open && id) || undefined,
        onPointerEnter: also('onPointerEnter', () => (timer.current = setTimeout(() => setOpen(true), 300))),
        onPointerLeave: also('onPointerLeave', hide),
        onPointerDown: also('onPointerDown', hide),
        onFocus: also('onFocus', () => anchor.current?.matches(':focus-visible') && setOpen(true)),
        onBlur: also('onBlur', hide),
      })}
      {open && (
        <div ref={popup} className="tp-popup tp-tooltip-popup" data-placement={placement}>
          <div id={id} role="tooltip" className="tp-tooltip">
            <div className="tp-tooltip-row">
              <Slot>{leadingIcon}</Slot>
              <div>{title && <span className="tp-tooltip-title">{title}</span>}{text}</div>
              <Slot>{trailingIcon}</Slot>
            </div>
            <span className="tp-tooltip-arrow" />
          </div>
        </div>
      )}
    </>
  );
}
