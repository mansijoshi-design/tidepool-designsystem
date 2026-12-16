import { forwardRef, useId, type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from 'react';
import { CheckCircleIcon, ErrorIcon } from '../icons';
import { cx, sizeClass, Slot } from '../utils';
import type { Size } from './Button';

export type FieldStatus = 'default' | 'danger' | 'success';

export interface FieldProps {
  /** Always visible above the control. */
  label: ReactNode;
  /** Hides the label visually and keeps it for screen readers. Use only when nearby text says the same. */
  hideLabel?: boolean;
  /** Help below the control. With a status, say what to fix. */
  helperText?: ReactNode;
  /** `danger` for an error, `success` for a confirmed value. */
  status?: FieldStatus;
  /** Adds "(optional)" after the label. */
  optional?: boolean;
}

interface FrameProps extends FieldProps {
  id: string;
  disabled?: boolean;
  labelFor?: boolean;
  className?: string;
  children: ReactNode;
}

/** Label, control and helper text. Shared by every form field. */
export function FieldFrame({ id, label, hideLabel, helperText, status = 'default', optional, disabled, labelFor = true, className, children }: FrameProps) {
  const LabelTag = labelFor ? 'label' : 'span';
  return (
    <div className={cx('tp-field', status !== 'default' && `tp-${status}`, className)} aria-disabled={disabled || undefined}>
      <LabelTag id={`${id}-label`} {...(labelFor ? { htmlFor: id } : {})} className={cx('tp-label', hideLabel && 'tp-visually-hidden')}>
        {label}
        {optional && <span className="tp-optional"> (optional)</span>}
      </LabelTag>
      {children}
      {helperText && (
        <span id={`${id}-help`} className="tp-help">
          {status !== 'default' && <Slot>{status === 'danger' ? <ErrorIcon /> : <CheckCircleIcon />}</Slot>}
          {helperText}
        </span>
      )}
    </div>
  );
}

export const useFieldId = (id?: string) => {
  const auto = useId();
  return id ?? auto;
};

export const fieldAria = (id: string, p: FieldProps, describedBy?: string) => ({
  'aria-describedby': cx(describedBy, p.helperText ? `${id}-help` : undefined) || undefined,
  'aria-invalid': p.status === 'danger' || undefined,
});

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'>, FieldProps {
  variant?: 'outlined' | 'filled';
  /** 28, 36 or 44px tall. Use `large` on touch screens. */
  size?: Size;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
}

/** Collects short text. `className` and `style` go on the whole field, everything else on the input. */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, hideLabel, helperText, status, optional, variant = 'outlined', size = 'medium', leadingIcon, trailingIcon, id: idProp, className, style, type = 'text', ...rest }, ref) => {
    const id = useFieldId(idProp);
    const field = { label, hideLabel, helperText, status, optional };
    return (
      <FieldFrame id={id} {...field} disabled={rest.disabled} className={className}>
        <div className={cx('tp-control', sizeClass[size], variant === 'filled' && 'tp-filled', rest.readOnly && 'tp-readonly')} style={style}>
          <Slot>{leadingIcon}</Slot>
          <input ref={ref} id={id} type={type} {...rest} {...fieldAria(id, field, rest['aria-describedby'])} />
          <Slot>{trailingIcon}</Slot>
        </div>
      </FieldFrame>
    );
  },
);
Input.displayName = 'Input';

export interface DateFieldProps extends Omit<InputProps, 'type' | 'leadingIcon' | 'trailingIcon' | 'value' | 'defaultValue' | 'min' | 'max'> {
  /** ISO date: `2026-12-16`. */
  value?: string;
  defaultValue?: string;
  /** Earliest date, as `YYYY-MM-DD`. */
  min?: string;
  /** Latest date, as `YYYY-MM-DD`. */
  max?: string;
}

/** Picks a date with the device's own date picker. */
export const DateField = forwardRef<HTMLInputElement, DateFieldProps>((props, ref) => <Input ref={ref} {...props} type="date" />);
DateField.displayName = 'DateField';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement>, FieldProps {}

/** Collects longer text. Grows when the person drags the corner. */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, hideLabel, helperText, status, optional, id: idProp, className, style, ...rest }, ref) => {
    const id = useFieldId(idProp);
    const field = { label, hideLabel, helperText, status, optional };
    return (
      <FieldFrame id={id} {...field} disabled={rest.disabled} className={className}>
        <div className={cx('tp-control tp-textarea', rest.readOnly && 'tp-readonly')} style={style}>
          <textarea ref={ref} id={id} {...rest} {...fieldAria(id, field, rest['aria-describedby'])} />
        </div>
      </FieldFrame>
    );
  },
);
Textarea.displayName = 'Textarea';
