import { forwardRef, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react';
import { ArrowDownwardIcon, ArrowUpwardIcon, CheckIcon, ChevronRightIcon, LockIcon, StarIcon } from '../icons';
import { cx, Slot } from '../utils';
import type { Hue } from './Feedback';

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  /** 24, 40 or 56px. */
  size?: 'small' | 'default' | 'large';
  /** Keep one tone per person or category. */
  tone?: 'neutral' | Hue;
  /** One or two letters. */
  initials?: string;
  icon?: ReactNode;
  /** Photo address. */
  src?: string;
}

/** Stands for a person, an account or a category. Alone, without a name next to it, give it an `aria-label`. */
export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(({ size = 'default', tone = 'neutral', initials, icon, src, className, ...rest }, ref) => (
  <span
    ref={ref}
    className={cx('tp-avatar', size === 'small' && 'tp-sm', size === 'large' && 'tp-lg', tone !== 'neutral' && `tp-${tone}`, className)}
    {...(rest['aria-label'] ? { role: 'img' } : { 'aria-hidden': true })}
    {...rest}
  >
    {src ? <img src={src} alt="" /> : icon ? <Slot>{icon}</Slot> : initials}
  </span>
));
Avatar.displayName = 'Avatar';

export interface StatProps extends HTMLAttributes<HTMLDivElement> {
  label: ReactNode;
  value: ReactNode;
  /** Context, such as "12% less than September". */
  note?: ReactNode;
  noteStatus?: 'default' | 'success' | 'danger';
  size?: 'default' | 'small';
  /** Uses the display typeface, for the one big number on a screen. */
  display?: boolean;
}

/** One important number with its label. */
export const Stat = forwardRef<HTMLDivElement, StatProps>(({ label, value, note, noteStatus = 'default', size = 'default', display, className, ...rest }, ref) => (
  <div ref={ref} className={cx('tp-stat', size === 'small' && 'tp-sm', display && 'tp-display', className)} {...rest}>
    <span className="tp-stat-label">{label}</span>
    <span className="tp-stat-value">{value}</span>
    {note && <span className={cx('tp-stat-note', noteStatus !== 'default' && `tp-${noteStatus}`)}>{note}</span>}
  </div>
));
Stat.displayName = 'Stat';

export interface ListProps extends HTMLAttributes<HTMLUListElement> {
  /** Adds side padding when the list touches the page edge. */
  inset?: boolean;
}

/** Rows of related items. Put ListItem inside. */
export const List = forwardRef<HTMLUListElement, ListProps>(({ inset, className, ...rest }, ref) => <ul ref={ref} className={cx('tp-list', inset && 'tp-inset', className)} {...rest} />);
List.displayName = 'List';

export interface ListItemProps extends Omit<HTMLAttributes<HTMLLIElement>, 'title' | 'onClick'> {
  title: ReactNode;
  subtitle?: ReactNode;
  /** Usually an Avatar, a Checkbox or an icon. */
  leading?: ReactNode;
  /** A value, a Tag or an icon. Rows that open something show a chevron by default. */
  trailing?: ReactNode;
  /** Colors the trailing value. Keep a sign or a word in it as well. */
  trailingStatus?: 'default' | 'success' | 'danger';
  /** Makes the whole row a link. */
  href?: string;
  /** Makes the whole row a button. */
  onClick?: () => void;
}

/** One row in a List. With `href` or `onClick` the whole row is interactive. */
export const ListItem = forwardRef<HTMLLIElement, ListItemProps>(({ title, subtitle, leading, trailing, trailingStatus = 'default', href, onClick, className, ...rest }, ref) => {
  const interactive = href !== undefined || onClick !== undefined;
  const end = trailing === undefined && interactive ? <Slot><ChevronRightIcon /></Slot> : trailing;
  const body = (
    <>
      {leading}
      <span className="tp-list-text">
        <span className="tp-list-title">{title}</span>
        {subtitle && <span className="tp-list-sub">{subtitle}</span>}
      </span>
      {end !== undefined && end !== null && <span className={cx('tp-list-trailing', trailingStatus !== 'default' && `tp-${trailingStatus}`)}>{end}</span>}
    </>
  );
  if (!interactive) return <li ref={ref} className={cx('tp-list-item', className)} {...rest}>{body}</li>;
  return (
    <li ref={ref} className={cx('tp-list-row', className)} {...rest}>
      {href !== undefined ? (
        <a href={href} onClick={onClick} className="tp-list-item tp-interactive">{body}</a>
      ) : (
        <button type="button" onClick={onClick} className="tp-list-item tp-interactive">{body}</button>
      )}
    </li>
  );
});
ListItem.displayName = 'ListItem';

export interface TrendProps extends HTMLAttributes<HTMLSpanElement> {
  direction: 'up' | 'down';
  /** Is the change good news? Up is not always good. */
  good: boolean;
}

/** A change with an arrow for direction. Color says if it is good or bad. */
export const Trend = forwardRef<HTMLSpanElement, TrendProps>(({ direction, good, className, children, ...rest }, ref) => (
  <span ref={ref} className={cx('tp-trend', good ? 'tp-good' : 'tp-bad', className)} {...rest}>
    <Slot>{direction === 'up' ? <ArrowUpwardIcon /> : <ArrowDownwardIcon />}</Slot>
    <span className="tp-visually-hidden">{direction === 'up' ? 'Up' : 'Down'} </span>
    {children}
  </span>
));
Trend.displayName = 'Trend';

export interface RatingProps extends HTMLAttributes<HTMLSpanElement> {
  /** 0 to `max`. Stars round to the nearest whole one, the number stays exact. */
  value: number;
  max?: number;
}

/** A read-only score as stars plus the number. */
export const Rating = forwardRef<HTMLSpanElement, RatingProps>(({ value, max = 5, className, ...rest }, ref) => (
  <span ref={ref} role="img" aria-label={`${value} out of ${max}`} className={cx('tp-rating', className)} {...rest}>
    {Array.from({ length: max }, (_, i) => <StarIcon key={i} className={i < Math.round(value) ? undefined : 'tp-off'} />)}
    {value}
  </span>
));
Rating.displayName = 'Rating';

export interface DaysProps extends HTMLAttributes<HTMLDivElement> {
  /** Required: what is tracked. */
  'aria-label': string;
  /** Usually seven. Put a date number in `mark` for upcoming days if you like. */
  days: { label: string; state?: 'done' | 'today' | 'upcoming'; mark?: ReactNode }[];
}

/** A week at a glance, for streaks and habits. */
export const Days = forwardRef<HTMLDivElement, DaysProps>(({ days, className, ...rest }, ref) => (
  <div ref={ref} role="list" className={cx('tp-days', className)} {...rest}>
    {days.map(({ label, state = 'upcoming', mark }) => (
      <div key={label} role="listitem" className={cx('tp-day', state !== 'upcoming' && `tp-${state}`)}>
        <span className="tp-day-mark">{state === 'done' ? <CheckIcon title="Done" /> : mark}</span>
        <span className="tp-day-label">{label}</span>
      </div>
    ))}
  </div>
));
Days.displayName = 'Days';

export interface MessageProps extends HTMLAttributes<HTMLDivElement> {
  author: string;
  time: string;
  /** `in` from the customer, `out` from the team, `note` for an internal note. */
  kind?: 'in' | 'out' | 'note';
  avatar?: ReactNode;
}

/** One message in a conversation. */
export const Message = forwardRef<HTMLDivElement, MessageProps>(({ author, time, kind = 'in', avatar, className, children, ...rest }, ref) => (
  <div ref={ref} className={cx('tp-message', kind !== 'in' && `tp-${kind}`, className)} {...rest}>
    {avatar}
    <div className="tp-bubble">
      <div className="tp-message-meta">
        {kind === 'note' && <><Slot><LockIcon /></Slot>Internal note</>}
        <strong>{author}</strong> {time}
      </div>
      {children}
    </div>
  </div>
));
Message.displayName = 'Message';

/** Passes a data value to the stylesheet as a CSS variable. */
export const cssVars = (vars: Record<string, number>) => vars as CSSProperties;
