import { forwardRef, useId, type AnchorHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react';
import { cx, moveFocus, Slot, useControlled } from '../utils';

export interface TopBarProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title?: ReactNode;
  /** Usually a back IconButton. */
  leading?: ReactNode;
  /** One or two IconButtons, an Avatar, or a search field. */
  trailing?: ReactNode;
  /** `flat` is for root screens: bigger title, no divider. */
  variant?: 'default' | 'flat';
}

/** The bar at the top of a screen: where you are, a way back, and one or two actions. */
export const TopBar = forwardRef<HTMLElement, TopBarProps>(({ title, leading, trailing, variant = 'default', className, children, ...rest }, ref) => (
  <header ref={ref} className={cx('tp-topbar', variant === 'flat' && 'tp-flat', className)} {...rest}>
    {leading}
    {title && <h1 className={cx('tp-title', variant === 'flat' && 'tp-h1')}>{title}</h1>}
    {children}
    {trailing}
  </header>
));
TopBar.displayName = 'TopBar';

export interface NavItem {
  value: string;
  label: string;
  icon: ReactNode;
  /** Renders a link. Without it, the item is a button. */
  href?: string;
  /** A count that needs action. */
  badge?: ReactNode;
}

export interface TabBarProps extends Omit<HTMLAttributes<HTMLElement>, 'onChange'> {
  /** 3 to 5 areas, each with an icon and a label. */
  items: NavItem[];
  /** `value` of the current area. */
  value: string;
  onValueChange?: (value: string) => void;
}

/** Switches between the main areas of a phone app. Sits at the bottom. */
export const TabBar = forwardRef<HTMLElement, TabBarProps>(({ items, value, onValueChange, className, ...rest }, ref) => (
  <nav ref={ref} aria-label="Main" className={cx('tp-tabbar', className)} {...rest}>
    {items.map((item) => {
      const Tag = item.href ? 'a' : 'button';
      return (
        <Tag
          key={item.value}
          {...(item.href ? { href: item.href } : { type: 'button' as const })}
          className="tp-tab-item"
          aria-current={item.value === value ? 'page' : undefined}
          onClick={() => onValueChange?.(item.value)}
        >
          <Slot className="tp-icon-24">{item.icon}</Slot>
          {item.label}
        </Tag>
      );
    })}
  </nav>
));
TabBar.displayName = 'TabBar';

export interface TabItem {
  value: string;
  label: ReactNode;
  /** The view for this tab. Leave it out to render the view yourself. */
  content?: ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  /** Required: what the tabs switch between. */
  'aria-label': string;
  /** 2 to 5 sibling views. */
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  className?: string;
}

/** Switches between sibling views of one area. Arrow keys move between tabs. */
export function Tabs({ items, value, defaultValue, onValueChange, className, ...rest }: TabsProps) {
  const id = useId();
  const [current, setCurrent] = useControlled(value, defaultValue ?? items[0]?.value ?? '', onValueChange);
  const panel = items.find((i) => i.value === current);
  return (
    <div className={className}>
      <div role="tablist" aria-label={rest['aria-label']} className="tp-tabs" onKeyDown={(e) => moveFocus(e, '[role=tab]', true)}>
        {items.map((item) => (
          <button
            key={item.value}
            id={`${id}-${item.value}`}
            type="button"
            role="tab"
            aria-selected={item.value === current}
            aria-controls={item.content !== undefined && item.value === current ? `${id}-panel` : undefined}
            tabIndex={item.value === current ? 0 : -1}
            disabled={item.disabled}
            className="tp-tab"
            onClick={() => setCurrent(item.value)}
          >
            {item.label}
          </button>
        ))}
      </div>
      {panel?.content !== undefined && (
        <div id={`${id}-panel`} role="tabpanel" tabIndex={0} aria-labelledby={`${id}-${current}`} className="tp-tab-panel">{panel.content}</div>
      )}
    </div>
  );
}

export interface SegmentedControlProps {
  /** Required: the question the options answer. */
  'aria-label': string;
  /** 2 to 4 short options. */
  items: { value: string; label: ReactNode }[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  className?: string;
}

/** Changes one value in a form or filter. For views of the same area, use Tabs. */
export function SegmentedControl({ items, value, defaultValue, onValueChange, className, ...rest }: SegmentedControlProps) {
  const [current, setCurrent] = useControlled(value, defaultValue ?? items[0]?.value ?? '', onValueChange);
  return (
    <div role="radiogroup" aria-label={rest['aria-label']} className={cx('tp-segmented', className)} onKeyDown={(e) => moveFocus(e, '[role=radio]', true)}>
      {items.map((item) => (
        <button key={item.value} type="button" role="radio" aria-checked={item.value === current} tabIndex={item.value === current ? 0 : -1} onClick={() => setCurrent(item.value)}>
          {item.label}
        </button>
      ))}
    </div>
  );
}

export interface BreadcrumbProps extends HTMLAttributes<HTMLElement> {
  /** From the top level to the current page. The last one is plain text. */
  items: { label: string; href?: string; onClick?: AnchorHTMLAttributes<HTMLAnchorElement>['onClick'] }[];
}

/** The path back to the parent list on desktop pages. */
export const Breadcrumb = forwardRef<HTMLElement, BreadcrumbProps>(({ items, ...rest }, ref) => (
  <nav ref={ref} aria-label="Breadcrumb" {...rest}>
    <ol className="tp-breadcrumb">
      {items.map((item, i) => (
        <li key={item.label} aria-current={i === items.length - 1 ? 'page' : undefined}>
          {i < items.length - 1 ? <a href={item.href ?? '#'} onClick={item.onClick}>{item.label}</a> : item.label}
        </li>
      ))}
    </ol>
  </nav>
));
Breadcrumb.displayName = 'Breadcrumb';

export interface SidebarProps extends HTMLAttributes<HTMLElement> {
  /** Product name and mark. */
  brand?: ReactNode;
  brandMark?: ReactNode;
  /** Groups of links. The label is optional. */
  groups: { label?: string; items: NavItem[] }[];
  value: string;
  onValueChange?: (value: string) => void;
  /** Pinned under the links. */
  footer?: ReactNode;
}

/** The main navigation of a desktop app, 240px wide. */
export const Sidebar = forwardRef<HTMLElement, SidebarProps>(({ brand, brandMark, groups, value, onValueChange, footer, className, ...rest }, ref) => (
  <aside ref={ref} className={cx('tp-sidebar', className)} {...rest}>
    {brand && (
      <div className="tp-brand">
        {brandMark && <span className="tp-brand-mark">{brandMark}</span>}
        {brand}
      </div>
    )}
    <nav aria-label="Main" style={{ display: 'contents' }}>
      {groups.map((group, g) => (
        <div key={group.label ?? g} role="group" aria-label={group.label} className="tp-nav">
          {group.label && <span className="tp-nav-label" aria-hidden="true">{group.label}</span>}
          {group.items.map((item) => (
            <a
              key={item.value}
              href={item.href ?? `#${item.value}`}
              className="tp-nav-item"
              aria-current={item.value === value ? 'page' : undefined}
              onClick={(e) => {
                if (!item.href) e.preventDefault();
                onValueChange?.(item.value);
              }}
            >
              <Slot>{item.icon}</Slot>
              {item.label}
              {item.badge !== undefined && <span className="tp-nav-badge">{item.badge}</span>}
            </a>
          ))}
        </div>
      ))}
    </nav>
    {footer && <div style={{ marginTop: 'auto' }}>{footer}</div>}
  </aside>
));
Sidebar.displayName = 'Sidebar';

export interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title: ReactNode;
  /** What belongs here and how to start. */
  message?: ReactNode;
  /** One Button. */
  action?: ReactNode;
}

/** Fills an area that has no content yet and gives one next step. */
export const EmptyState = forwardRef<HTMLDivElement, EmptyStateProps>(({ title, message, action, className, ...rest }, ref) => (
  <div ref={ref} className={cx('tp-empty', className)} {...rest}>
    <h2 className="tp-display">{title}</h2>
    {message && <p>{message}</p>}
    {action}
  </div>
));
EmptyState.displayName = 'EmptyState';
