import type { Key, ReactNode } from 'react';
import { ArrowDownwardIcon, ArrowUpwardIcon } from '../icons';
import { cx, Slot } from '../utils';
import { Button } from './Button';
import { Checkbox } from './Choice';

export interface Column<Row> {
  key: string;
  header: ReactNode;
  /** Cell content. Without it, the cell shows `row[key]`. */
  render?: (row: Row) => ReactNode;
  /** `end` for numbers. */
  align?: 'start' | 'end';
  /** Turns the header into a sort button. */
  sortable?: boolean;
  width?: number | string;
}

export interface Sort {
  key: string;
  direction: 'ascending' | 'descending';
}

export interface TableProps<Row> {
  /** Required: what the table lists, for screen readers. */
  'aria-label': string;
  columns: Column<Row>[];
  rows: Row[];
  getRowId: (row: Row) => string;
  /** Rows 36, 44 or 52px tall. */
  density?: 'compact' | 'default' | 'comfortable';
  /** Adds a checkbox column. */
  selectable?: boolean;
  selectedIds?: string[];
  onSelectionChange?: (ids: string[]) => void;
  /** Name of a row for its checkbox, such as the customer's name. */
  getRowLabel?: (row: Row) => string;
  /** The current sort. Sort `rows` yourself when `onSortChange` fires. */
  sort?: Sort;
  onSortChange?: (sort: Sort) => void;
  /** Usually a TableFooter. */
  footer?: ReactNode;
  /** Shown when there are no rows. */
  empty?: ReactNode;
  className?: string;
}

/** Compares records across columns, with optional sorting and selection. */
export function Table<Row>({ columns, rows, getRowId, density = 'default', selectable, selectedIds = [], onSelectionChange, getRowLabel, sort, onSortChange, footer, empty = 'Nothing to show yet', className, ...rest }: TableProps<Row>) {
  const ids = rows.map(getRowId);
  const chosen = ids.filter((id) => selectedIds.includes(id));
  const all = ids.length > 0 && chosen.length === ids.length;
  const toggle = (id: string) => onSelectionChange?.(selectedIds.includes(id) ? selectedIds.filter((s) => s !== id) : [...selectedIds, id]);
  const toggleAll = () => onSelectionChange?.(all ? selectedIds.filter((s) => !ids.includes(s)) : [...new Set([...selectedIds, ...ids])]);

  return (
    <div className={cx('tp-table-wrap', className)}>
      <div className="tp-table-scroll">
        <table aria-label={rest['aria-label']} className={cx('tp-table', density !== 'default' && `tp-${density}`)}>
          <thead>
            <tr>
              {selectable && (
                <th scope="col" className="tp-table-select">
                  <Checkbox aria-label="Select all rows" checked={all} indeterminate={chosen.length > 0 && !all} onChange={toggleAll} />
                </th>
              )}
              {columns.map((c) => {
                const dir = sort?.key === c.key ? sort.direction : undefined;
                return (
                  <th key={c.key} scope="col" className={cx(c.align === 'end' && 'tp-num') || undefined} style={{ width: c.width }} aria-sort={c.sortable ? dir ?? 'none' : undefined}>
                    {c.sortable ? (
                      <button type="button" className="tp-sort" onClick={() => onSortChange?.({ key: c.key, direction: dir === 'ascending' ? 'descending' : 'ascending' })}>
                        {c.header}
                        <Slot>{dir === 'descending' ? <ArrowDownwardIcon /> : <ArrowUpwardIcon />}</Slot>
                      </button>
                    ) : (
                      c.header
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => {
              const id = ids[i]!;
              const selected = selectable && selectedIds.includes(id);
              return (
                <tr key={id as Key} aria-selected={selectable ? selected : undefined}>
                  {selectable && (
                    <td className="tp-table-select">
                      <Checkbox aria-label={`Select ${getRowLabel?.(row) ?? `row ${i + 1}`}`} checked={selected} onChange={() => toggle(id)} />
                    </td>
                  )}
                  {columns.map((c) => (
                    <td key={c.key} className={cx(c.align === 'end' && 'tp-num', sort?.key === c.key && 'tp-sorted') || undefined}>
                      {c.render ? c.render(row) : ((row as Record<string, ReactNode>)[c.key] ?? null)}
                    </td>
                  ))}
                </tr>
              );
            })}
            {!rows.length && (
              <tr>
                <td className="tp-table-empty" colSpan={columns.length + (selectable ? 1 : 0)}>{empty}</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {footer}
    </div>
  );
}

export interface TableFooterProps {
  /** Such as "1 to 10 of 48". */
  summary?: ReactNode;
  /** Leave both out to hide the page buttons. `null` disables one at the first or last page. */
  onPrevious?: (() => void) | null;
  onNext?: (() => void) | null;
}

/** Row count and page buttons under a Table. */
export function TableFooter({ summary, onPrevious, onNext }: TableFooterProps) {
  return (
    <div className="tp-table-foot">
      {summary && <span>{summary}</span>}
      {(onPrevious !== undefined || onNext !== undefined) && (
        <div className="tp-table-pages">
          <Button variant="outlined" color="neutral" size="small" disabled={!onPrevious} onClick={onPrevious ?? undefined}>Previous</Button>
          <Button variant="outlined" color="neutral" size="small" disabled={!onNext} onClick={onNext ?? undefined}>Next</Button>
        </div>
      )}
    </div>
  );
}
