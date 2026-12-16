import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../utils';
import { cssVars } from './Data';
import type { Hue } from './Feedback';

interface ChartProps extends HTMLAttributes<HTMLDivElement> {
  /** Required: the takeaway in one sentence, for people who cannot see the chart. */
  'aria-label': string;
}

export interface BarChartProps extends ChartProps {
  data: { label: string; value: number; /** Text above the bar, such as "SAR 620". */ display?: string }[];
  /** `label` of the bar to emphasize. It also shows its value. */
  selected?: string;
}

/** Compares a handful of values. One bar can be emphasized. */
export const BarChart = forwardRef<HTMLDivElement, BarChartProps>(({ data, selected, className, ...rest }, ref) => {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div ref={ref} role="img" className={cx('tp-bars', className)} {...rest}>
      {data.map((d) => (
        <div key={d.label} className={cx('tp-bar', d.label === selected && 'tp-selected')} style={cssVars({ '--value': (d.value / max) * 100 })}>
          <span className="tp-bar-value">{d.display ?? d.value}</span>
          <span className="tp-bar-fill" />
          <span className="tp-bar-label">{d.label}</span>
        </div>
      ))}
    </div>
  );
});
BarChart.displayName = 'BarChart';

export interface DonutChartProps extends ChartProps {
  data: { label: string; value: number; color: Hue | 'primary' }[];
  size?: 'small' | 'default';
  /** Text in the middle, usually the total. */
  center?: ReactNode;
}

/** Parts of a whole, up to five. List the names and values next to it, with ChartLegend or a List. */
export const DonutChart = forwardRef<HTMLDivElement, DonutChartProps>(({ data, size = 'default', center, className, 'aria-label': label, ...rest }, ref) => {
  const total = data.reduce((sum, d) => sum + d.value, 0) || 1;
  let offset = 0;
  return (
    <div ref={ref} className={cx('tp-donut', size === 'small' && 'tp-sm', className)} {...rest}>
      <svg viewBox="0 0 36 36" role="img" aria-label={label}>
        <circle className="tp-donut-track" cx="18" cy="18" r="15.9155" />
        {data.map((d) => {
          const len = (d.value / total) * 100;
          const off = offset;
          offset += len;
          return <circle key={d.label} className={cx('tp-donut-seg', `tp-${d.color}`)} cx="18" cy="18" r="15.9155" pathLength={100} style={cssVars({ '--len': len, '--off': off })} />;
        })}
      </svg>
      {center && <div className="tp-donut-center">{center}</div>}
    </div>
  );
});
DonutChart.displayName = 'DonutChart';

const points = (values: number[], lo: number, hi: number, height: number, pad: number) =>
  values.map((v, i) => [(i / Math.max(values.length - 1, 1)) * 100, height - pad - ((v - lo) / (hi - lo || 1)) * (height - pad * 2)] as const);
const path = (p: (readonly [number, number])[]) => p.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(2)} ${y.toFixed(2)}`).join(' ');

export interface LineChartProps extends ChartProps {
  /** One label per point. */
  labels: string[];
  /** The main series. */
  values: number[];
  /** A second series, drawn dashed so it never relies on color alone. */
  compare?: { values: number[]; color?: 'cobalt' | 'coral' | 'olive' };
  /** Lowest value on the scale. */
  min?: number;
}

/** A change over time, with one optional comparison. */
export const LineChart = forwardRef<HTMLDivElement, LineChartProps>(({ labels, values, compare, min = 0, className, 'aria-label': label, ...rest }, ref) => {
  const hi = Math.max(...values, ...(compare?.values ?? []));
  const line = path(points(values, min, hi, 40, 2));
  return (
    <div ref={ref} className={cx('tp-linechart', className)} {...rest}>
      <svg viewBox="0 0 100 40" preserveAspectRatio="none" role="img" aria-label={label}>
        {[2, 14, 26, 38].map((y) => <line key={y} className="tp-chart-grid" x1="0" x2="100" y1={y} y2={y} />)}
        <path className="tp-chart-area" d={`${line} L100 38 L0 38 Z`} />
        {compare && <path className={cx('tp-chart-line tp-dashed', `tp-${compare.color ?? 'cobalt'}`)} d={path(points(compare.values, min, hi, 40, 2))} />}
        <path className="tp-chart-line tp-primary" pathLength={1} d={line} />
      </svg>
      <div className="tp-chart-axis" aria-hidden="true">{labels.map((l) => <span key={l}>{l}</span>)}</div>
    </div>
  );
});
LineChart.displayName = 'LineChart';

export interface SparklineProps extends Omit<HTMLAttributes<SVGSVGElement>, 'values'> {
  /** Required: the trend in words. */
  'aria-label': string;
  values: number[];
}

/** A tiny trend line for a table cell or a Stat. */
export const Sparkline = forwardRef<SVGSVGElement, SparklineProps>(({ values, className, ...rest }, ref) => (
  <svg ref={ref} role="img" viewBox="0 0 100 32" preserveAspectRatio="none" className={cx('tp-spark', className)} {...rest}>
    <path pathLength={1} d={path(points(values, Math.min(...values), Math.max(...values), 32, 3))} />
  </svg>
));
Sparkline.displayName = 'Sparkline';

export interface HeatMapProps extends ChartProps {
  /** One row per day, with 24 hourly values. */
  rows: { label: string; values: number[] }[];
}

/** Shows busy and quiet hours across a week. */
export const HeatMap = forwardRef<HTMLDivElement, HeatMapProps>(({ rows, className, ...rest }, ref) => {
  const max = Math.max(...rows.flatMap((r) => r.values), 1);
  return (
    <div ref={ref} role="img" className={cx('tp-heat', className)} {...rest}>
      {rows.flatMap((r) => [
        <span key={r.label} className="tp-heat-label">{r.label}</span>,
        ...Array.from({ length: 24 }, (_, i) => <span key={`${r.label}${i}`} className="tp-heat-cell" style={cssVars({ '--level': Math.round(((r.values[i] ?? 0) / max) * 4) })} />),
      ])}
    </div>
  );
});
HeatMap.displayName = 'HeatMap';

export interface ChartLegendProps extends HTMLAttributes<HTMLDivElement> {
  items: { label: ReactNode; color?: Hue | 'primary' }[];
}

/** Names the series of a chart. */
export const ChartLegend = forwardRef<HTMLDivElement, ChartLegendProps>(({ items, className, ...rest }, ref) => (
  <div ref={ref} className={cx('tp-legend', className)} {...rest}>
    {items.map(({ label, color = 'primary' }, i) => (
      <span key={i} className="tp-legend-item"><span className={cx('tp-legend-dot', color !== 'primary' && `tp-${color}`)} />{label}</span>
    ))}
  </div>
));
ChartLegend.displayName = 'ChartLegend';
