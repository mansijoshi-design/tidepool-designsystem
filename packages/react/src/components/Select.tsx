import { forwardRef, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { CheckIcon, CloseIcon, ExpandMoreIcon, SearchIcon } from '../icons';
import { cx, mergeRefs, sizeClass, Slot, useControlled } from '../utils';
import { usePopup } from '../usePopup';
import type { Size } from './Button';
import { fieldAria, FieldFrame, useFieldId, type FieldProps } from './Field';

export interface Option {
  value: string;
  label: string;
  disabled?: boolean;
  /** Icon before the label in the list. */
  icon?: ReactNode;
}

interface PickerProps extends FieldProps {
  options: Option[];
  /** The chosen option's `value`. Use `''` for nothing chosen. */
  value?: string;
  defaultValue?: string;
  /** Called with the chosen option's `value`. */
  onValueChange?: (value: string) => void;
  placeholder?: string;
  size?: Size;
  disabled?: boolean;
  /** Adds a hidden input, so the value is sent with a normal form. */
  name?: string;
  id?: string;
  className?: string;
}

const step = (options: Option[], from: number, by: number) => {
  for (let i = 1; i <= options.length; i++) {
    const at = (from + by * i + options.length * i) % options.length;
    if (!options[at]?.disabled) return at;
  }
  return -1;
};

function Highlight({ text, query }: { text: string; query: string }) {
  const at = query ? text.toLowerCase().indexOf(query.toLowerCase()) : -1;
  if (at < 0) return <>{text}</>;
  return <>{text.slice(0, at)}<mark>{text.slice(at, at + query.length)}</mark>{text.slice(at + query.length)}</>;
}

interface ListboxProps {
  id: string;
  options: Option[];
  active: number;
  selected?: string;
  query?: string;
  onActive: (index: number) => void;
  onPick: (option: Option) => void;
}

function Listbox({ id, options, active, selected, query = '', onActive, onPick }: ListboxProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.querySelector('.tp-active')?.scrollIntoView?.({ block: 'nearest' });
  }, [active]);
  return (
    <div ref={ref} id={id} role="listbox" aria-labelledby={id.replace(/-list$/, '-label')} className="tp-menu">
      {options.map((o, i) => (
        <div
          key={o.value}
          id={`${id}-${i}`}
          role="option"
          aria-selected={o.value === selected}
          aria-disabled={o.disabled || undefined}
          className={cx('tp-menu-item', i === active && 'tp-active')}
          onPointerMove={() => !o.disabled && i !== active && onActive(i)}
          // keep focus on the control
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => !o.disabled && onPick(o)}
        >
          <Slot>{o.icon}</Slot>
          <span className="tp-menu-label"><Highlight text={o.label} query={query} /></span>
          {o.value === selected && <Slot><CheckIcon /></Slot>}
        </div>
      ))}
    </div>
  );
}

export interface SelectProps extends PickerProps {
  variant?: 'outlined' | 'filled';
  leadingIcon?: ReactNode;
}

/** Chooses one option from a short list of 4 to 12. Fewer: use Radio. More: use Combobox. */
export const Select = forwardRef<HTMLButtonElement, SelectProps>(
  ({ options, value, defaultValue = '', onValueChange, placeholder = 'Choose an option', size = 'medium', variant = 'outlined', leadingIcon, disabled, name, id: idProp, className, ...field }, ref) => {
    const id = useFieldId(idProp);
    const [current, setCurrent] = useControlled(value, defaultValue, onValueChange);
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState(-1);
    const button = useRef<HTMLButtonElement>(null);
    const popup = useRef<HTMLDivElement>(null);
    const typed = useRef({ text: '', at: 0 });
    const chosen = options.find((o) => o.value === current);
    usePopup({ open, anchor: button, popup, matchWidth: true });

    const show = () => {
      const at = options.findIndex((o) => o.value === current);
      setActive(at >= 0 ? at : step(options, -1, 1));
      setOpen(true);
    };
    const pick = (o?: Option) => {
      if (o && !o.disabled) setCurrent(o.value);
      setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab') return open ? pick(options[active]) : undefined;
      if (e.key === 'Escape' && open) {
        e.preventDefault();
        e.stopPropagation();
        return setOpen(false);
      }
      const letter = e.key.length === 1 && e.key !== ' ' && !e.ctrlKey && !e.metaKey && !e.altKey;
      if (!letter && !['ArrowDown', 'ArrowUp', 'Home', 'End', 'Enter', ' '].includes(e.key)) return;
      e.preventDefault();
      if (letter) {
        const t = typed.current;
        t.text = (Date.now() - t.at > 600 ? '' : t.text) + e.key.toLowerCase();
        t.at = Date.now();
        const at = options.findIndex((o) => !o.disabled && o.label.toLowerCase().startsWith(t.text));
        if (!open) show();
        if (at >= 0) setActive(at);
        return;
      }
      if (!open) return show();
      if (e.key === 'Enter' || e.key === ' ') return pick(options[active]);
      setActive((a) => (e.key === 'Home' ? step(options, -1, 1) : e.key === 'End' ? step(options, options.length, -1) : step(options, a, e.key === 'ArrowDown' ? 1 : -1)));
    };

    return (
      <FieldFrame id={id} {...field} disabled={disabled} className={className}>
        <button
          ref={mergeRefs(button, ref)}
          id={id}
          type="button"
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-activedescendant={open && active >= 0 ? `${id}-list-${active}` : undefined}
          aria-labelledby={`${id}-label ${id}`}
          disabled={disabled}
          className={cx('tp-control', sizeClass[size], variant === 'filled' && 'tp-filled')}
          onClick={() => (open ? setOpen(false) : show())}
          onKeyDown={onKeyDown}
          onBlur={() => setOpen(false)}
          {...fieldAria(id, field)}
        >
          <Slot>{leadingIcon}</Slot>
          <span className={cx('tp-select-value', !chosen && 'tp-placeholder')}>{chosen?.label ?? placeholder}</span>
          <Slot className="tp-chevron"><ExpandMoreIcon /></Slot>
        </button>
        {name && <input type="hidden" name={name} value={current} disabled={disabled} />}
        {open && (
          <div ref={popup} className="tp-popup">
            <Listbox id={`${id}-list`} options={options} active={active} selected={current} onActive={setActive} onPick={pick} />
          </div>
        )}
      </FieldFrame>
    );
  },
);
Select.displayName = 'Select';

export interface ComboboxProps extends PickerProps {
  /** Shown when nothing matches. */
  emptyText?: string;
}

/** Type to filter a long list, then choose one. Use it for 12 or more options. */
export const Combobox = forwardRef<HTMLInputElement, ComboboxProps>(
  ({ options, value, defaultValue = '', onValueChange, placeholder = 'Search', emptyText = 'No results', size = 'medium', disabled, name, id: idProp, className, ...field }, ref) => {
    const id = useFieldId(idProp);
    const [current, setCurrent] = useControlled(value, defaultValue, onValueChange);
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState(-1);
    /** null while the person is not filtering: the input then shows the chosen label. */
    const [query, setQuery] = useState<string | null>(null);
    const control = useRef<HTMLDivElement>(null);
    const input = useRef<HTMLInputElement>(null);
    const popup = useRef<HTMLDivElement>(null);
    const chosen = options.find((o) => o.value === current);
    const text = query ?? chosen?.label ?? '';
    const matches = query ? options.filter((o) => o.label.toLowerCase().includes(query.trim().toLowerCase())) : options;
    usePopup({ open, anchor: control, popup, matchWidth: true });

    const show = () => {
      setActive(chosen ? options.indexOf(chosen) : -1);
      setOpen(true);
    };
    const close = () => {
      setOpen(false);
      setQuery(null);
    };
    const pick = (o: Option) => {
      setCurrent(o.value);
      close();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!open) return show();
        const by = e.key === 'ArrowDown' ? 1 : -1;
        setActive((a) => step(matches, a < 0 && by < 0 ? matches.length : a, by));
      } else if (e.key === 'Enter' && open) {
        e.preventDefault();
        const o = matches[active];
        if (o && !o.disabled) pick(o);
      } else if (e.key === 'Escape' && open) {
        e.preventDefault();
        e.stopPropagation();
        close();
      }
    };

    return (
      <FieldFrame id={id} {...field} disabled={disabled} className={className}>
        <div ref={control} className={cx('tp-control', sizeClass[size])} onClick={() => !disabled && input.current?.focus()}>
          <Slot><SearchIcon /></Slot>
          <input
            ref={mergeRefs(input, ref)}
            id={id}
            type="text"
            role="combobox"
            autoComplete="off"
            aria-autocomplete="list"
            aria-expanded={open}
            aria-controls={`${id}-list`}
            aria-activedescendant={open && active >= 0 ? `${id}-list-${active}` : undefined}
            placeholder={placeholder}
            disabled={disabled}
            value={text}
            onChange={(e) => {
              const next = e.target.value;
              setQuery(next);
              setOpen(true);
              setActive(next ? options.filter((o) => o.label.toLowerCase().includes(next.trim().toLowerCase())).findIndex((o) => !o.disabled) : -1);
              if (!next) setCurrent('');
            }}
            onClick={() => !open && show()}
            onKeyDown={onKeyDown}
            onBlur={close}
            {...fieldAria(id, field)}
          />
          {text && !disabled && (
            <button
              type="button"
              className="tp-clear"
              aria-label="Clear"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                setCurrent('');
                setQuery(null);
                setActive(-1);
                input.current?.focus();
              }}
            >
              <CloseIcon />
            </button>
          )}
          <Slot className={cx('tp-chevron', open && 'tp-open')}><ExpandMoreIcon /></Slot>
        </div>
        {name && <input type="hidden" name={name} value={current} disabled={disabled} />}
        {open && (
          <div ref={popup} className="tp-popup">
            {matches.length ? (
              <Listbox id={`${id}-list`} options={matches} active={active} selected={current} query={query ?? ''} onActive={setActive} onPick={pick} />
            ) : (
              <div className="tp-menu"><div className="tp-menu-empty" role="status">{emptyText}</div></div>
            )}
          </div>
        )}
      </FieldFrame>
    );
  },
);
Combobox.displayName = 'Combobox';
