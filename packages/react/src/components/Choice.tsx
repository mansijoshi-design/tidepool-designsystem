import { createContext, forwardRef, useContext, useEffect, useId, useRef, type ChangeEvent, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx, mergeRefs, useControlled } from '../utils';

type NativeProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type' | 'children'>;

interface ChoiceProps extends NativeProps {
  /** Text beside the control. Without it, set `aria-label`. */
  label?: ReactNode;
  /** 16px or 20px. */
  size?: 'small' | 'medium';
}

export interface CheckboxProps extends ChoiceProps {
  /** Shows a dash: some, but not all, of the items below are chosen. */
  indeterminate?: boolean;
}

/** Turns one option on or off, or picks several from a list. */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(({ label, size = 'medium', indeterminate = false, className, style, ...rest }, ref) => {
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (input.current) input.current.indeterminate = indeterminate;
  }, [indeterminate, rest.checked]);
  return (
    <label className={cx('tp-choice', className)} style={style}>
      <input ref={mergeRefs(input, ref)} type="checkbox" className={cx('tp-check', size === 'small' && 'tp-sm')} {...rest} />
      {label}
    </label>
  );
});
Checkbox.displayName = 'Checkbox';

export interface SwitchProps extends ChoiceProps {}

/** Turns a setting on or off right away. If there is a Save button, use a Checkbox. */
export const Switch = forwardRef<HTMLInputElement, SwitchProps>(({ label, size = 'medium', className, style, ...rest }, ref) => (
  <label className={cx('tp-choice', className)} style={style}>
    <input ref={ref} type="checkbox" role="switch" className={cx('tp-switch', size === 'small' && 'tp-sm')} {...rest} />
    {label}
  </label>
));
Switch.displayName = 'Switch';

const RadioContext = createContext<{ name: string; value: string; disabled?: boolean; choose: (value: string) => void } | null>(null);

export interface RadioProps extends Omit<ChoiceProps, 'value'> {
  value: string;
}

/** One option in a RadioGroup. */
export const Radio = forwardRef<HTMLInputElement, RadioProps>(({ label, size = 'medium', value, className, style, onChange, ...rest }, ref) => {
  const group = useContext(RadioContext);
  const fromGroup = group
    ? { name: group.name, checked: group.value === value, disabled: rest.disabled ?? group.disabled }
    : {};
  const change = (e: ChangeEvent<HTMLInputElement>) => {
    group?.choose(value);
    onChange?.(e);
  };
  return (
    <label className={cx('tp-choice', className)} style={style}>
      <input ref={ref} type="radio" value={value} className={cx('tp-radio', size === 'small' && 'tp-sm')} {...rest} {...fromGroup} onChange={change} />
      {label}
    </label>
  );
});
Radio.displayName = 'Radio';

export interface RadioGroupProps {
  /** The question the options answer. */
  label: ReactNode;
  hideLabel?: boolean;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  name?: string;
  orientation?: 'vertical' | 'horizontal';
  disabled?: boolean;
  className?: string;
  /** Radio items, or Cards with `selectable` that hold them. */
  children: ReactNode;
}

/** Chooses exactly one of 2 to 5 visible options. */
export function RadioGroup({ label, hideLabel, value, defaultValue = '', onValueChange, name, orientation = 'vertical', disabled, className, children }: RadioGroupProps) {
  const auto = useId();
  const [current, choose] = useControlled(value, defaultValue, onValueChange);
  return (
    <fieldset className={cx('tp-group', orientation === 'horizontal' && 'tp-row', className)}>
      <legend className={cx('tp-label', hideLabel && 'tp-visually-hidden')}>{label}</legend>
      <RadioContext.Provider value={{ name: name ?? auto, value: current, disabled, choose }}>{children}</RadioContext.Provider>
    </fieldset>
  );
}
