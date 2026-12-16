import { forwardRef, type ElementType, type HTMLAttributes } from 'react';
import { cx } from '../utils';

const styles = {
  'display-xl': ['tp-display-xl', 'h1'],
  'display-lg': ['tp-display', 'h1'],
  'heading-lg': ['tp-h1', 'h1'],
  'heading-md': ['tp-h2', 'h2'],
  'body-lg': ['tp-body-lg', 'p'],
  body: ['tp-body', 'p'],
  label: ['tp-strong', 'span'],
  caption: ['tp-caption', 'span'],
  code: ['tp-code', 'code'],
  stat: ['tp-stat-text', 'span'],
  'stat-sm': ['tp-stat-text-sm', 'span'],
} as const;

export interface TextProps extends HTMLAttributes<HTMLElement> {
  /** A Tidepool text style. Same names as in Figma. */
  variant?: keyof typeof styles;
  /** `subtle` is for secondary text. */
  color?: 'default' | 'subtle';
  /** Change the HTML tag without changing the look, for a correct heading order. */
  as?: ElementType;
}

/** Text in one of the Tidepool text styles. */
export const Text = forwardRef<HTMLElement, TextProps>(({ variant = 'body', color = 'default', as, className, ...rest }, ref) => {
  const [style, tag] = styles[variant];
  const Tag: ElementType = as ?? tag;
  return <Tag ref={ref} className={cx(style, color === 'subtle' && 'tp-muted', className)} {...rest} />;
});
Text.displayName = 'Text';
