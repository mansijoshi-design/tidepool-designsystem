import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../utils';

type Div = HTMLAttributes<HTMLDivElement>;

export interface AppShellProps extends Div {
  sidebar: ReactNode;
  topBar?: ReactNode;
}

/** Desktop frame: Sidebar on the left, TopBar and scrolling content on the right. Use inside `<TidepoolProvider layout="desktop">`. */
export const AppShell = forwardRef<HTMLDivElement, AppShellProps>(({ sidebar, topBar, className, children, ...rest }, ref) => (
  <div ref={ref} className={cx('tp-shell', className)} {...rest}>
    {sidebar}
    <div className="tp-main">
      {topBar}
      <main className="tp-content">{children}</main>
    </div>
  </div>
));
AppShell.displayName = 'AppShell';

export interface PageHeadProps extends Omit<Div, 'title'> {
  title: ReactNode;
  description?: ReactNode;
  /** One primary Button. */
  actions?: ReactNode;
}

/** Title, a line of context and the main action of a desktop page. */
export const PageHead = forwardRef<HTMLDivElement, PageHeadProps>(({ title, description, actions, className, ...rest }, ref) => (
  <div ref={ref} className={cx('tp-pagehead', className)} {...rest}>
    <div>
      <h1 className="tp-h1">{title}</h1>
      {description && <span className="tp-muted">{description}</span>}
    </div>
    {actions}
  </div>
));
PageHead.displayName = 'PageHead';

export interface PageProps extends HTMLAttributes<HTMLElement> {}

/** The scrolling area of a phone screen, between TopBar and ActionBar. */
export const Page = forwardRef<HTMLElement, PageProps>(({ className, ...rest }, ref) => <main ref={ref} className={cx('tp-page', className)} {...rest} />);
Page.displayName = 'Page';

export interface SectionProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title?: ReactNode;
  /** A text Button such as "See all". */
  action?: ReactNode;
}

/** One group of content with an optional heading row. */
export const Section = forwardRef<HTMLElement, SectionProps>(({ title, action, className, children, ...rest }, ref) => (
  <section ref={ref} className={cx('tp-section', className)} {...rest}>
    {(title || action) && (
      <div className="tp-section-head">
        <h2 className="tp-h2">{title}</h2>
        {action}
      </div>
    )}
    {children}
  </section>
));
Section.displayName = 'Section';

export interface ActionBarProps extends Div {}

/** The bottom of a phone screen: one primary Button and, if needed, one text Button. */
export const ActionBar = forwardRef<HTMLDivElement, ActionBarProps>(({ className, ...rest }, ref) => <div ref={ref} className={cx('tp-actionbar', className)} {...rest} />);
ActionBar.displayName = 'ActionBar';

export interface ToolbarProps extends Div {}

/** A row of search, filters and view toggles. Wraps when space runs out. */
export const Toolbar = forwardRef<HTMLDivElement, ToolbarProps>(({ className, ...rest }, ref) => <div ref={ref} className={cx('tp-toolbar', className)} {...rest} />);
Toolbar.displayName = 'Toolbar';

export interface GridProps extends Div {
  columns?: 2 | 3 | 4;
}

/** Equal columns with a 16px gap. */
export const Grid = forwardRef<HTMLDivElement, GridProps>(({ columns = 2, className, ...rest }, ref) => <div ref={ref} className={cx('tp-grid', `tp-cols-${columns}`, className)} {...rest} />);
Grid.displayName = 'Grid';
