import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export interface BhPieSlice {
  label: string;
  value: number;
  percent: number;
  color: string;
  path: string;
}

const SERIES = [
  '--bh-series-1',
  '--bh-series-2',
  '--bh-series-3',
  '--bh-series-4',
  '--bh-series-5',
];
const CX = 50;
const CY = 50;
const R = 48;

/** Camembert ou anneau (donut=true), en SVG. Les couleurs viennent des tokens de série. */
@Component({
  selector: 'bh-pie-chart',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DecimalPipe],
  template: `
    <div class="bh-pie">
      <svg
        class="bh-pie__svg"
        viewBox="0 0 100 100"
        fill-rule="evenodd"
        role="img"
        [attr.aria-label]="ariaLabel()"
      >
        @for (s of slices(); track s.label) {
          <path [attr.d]="s.path" [attr.fill]="s.color" class="bh-pie__slice">
            <title>{{ s.label }} : {{ s.percent | number: '1.0-0' }} %</title>
          </path>
        }
      </svg>
      <ul class="bh-pie__legend">
        @for (s of slices(); track s.label) {
          <li>
            <span class="bh-pie__dot" [style.background]="s.color"></span>{{ s.label }}
            <span class="bh-pie__pct">{{ s.percent | number: '1.0-0' }} %</span>
          </li>
        }
      </ul>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .bh-pie {
      display: grid;
      grid-template-columns: 160px minmax(0, 1fr);
      align-items: center;
      gap: var(--bh-space-5);
    }
    .bh-pie__svg {
      width: 160px;
      height: 160px;
    }
    .bh-pie__slice {
      stroke: var(--bh-surface);
      stroke-width: 0.6;
    }
    .bh-pie__slice:hover {
      opacity: 0.85;
    }
    .bh-pie__legend {
      list-style: none;
      margin: 0;
      padding: 0;
      display: grid;
      gap: var(--bh-space-2);
      color: var(--bh-text);
    }
    .bh-pie__legend li {
      display: flex;
      align-items: center;
      gap: var(--bh-space-2);
    }
    .bh-pie__dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      flex-shrink: 0;
    }
    .bh-pie__pct {
      margin-left: auto;
      color: var(--bh-text-muted);
      padding-left: var(--bh-space-3);
    }
  `,
})
export class BhPieChart {
  readonly values = input.required<number[]>();
  readonly labels = input<string[]>([]);
  readonly donut = input(false);
  readonly ariaLabel = input<string>('Répartition');

  protected readonly slices = computed<BhPieSlice[]>(() => {
    const values = this.values();
    const total = values.reduce((a, b) => a + b, 0) || 1;
    const ri = this.donut() ? R * 0.6 : 0;
    let angle = -Math.PI / 2;
    return values.map((value, i) => {
      const share = value / total;
      const sweep = share * 2 * Math.PI;
      const start = angle;
      const end = angle + sweep;
      angle = end;
      return {
        label: this.labels()[i] ?? `Part ${i + 1}`,
        value,
        percent: share * 100,
        color: `var(${SERIES[i % SERIES.length]})`,
        path: share >= 1 ? this.fullRing(ri) : this.slice(start, end, sweep > Math.PI, ri),
      };
    });
  });

  private slice(start: number, end: number, large: boolean, ri: number): string {
    const p = (r: number, a: number) =>
      `${(CX + r * Math.cos(a)).toFixed(2)} ${(CY + r * Math.sin(a)).toFixed(2)}`;
    const flag = large ? 1 : 0;
    if (ri === 0) {
      return `M ${CX} ${CY} L ${p(R, start)} A ${R} ${R} 0 ${flag} 1 ${p(R, end)} Z`;
    }
    return `M ${p(R, start)} A ${R} ${R} 0 ${flag} 1 ${p(R, end)} L ${p(ri, end)} A ${ri} ${ri} 0 ${flag} 0 ${p(ri, start)} Z`;
  }

  private fullRing(ri: number): string {
    const circle = (r: number) =>
      `M ${CX} ${CY - r} A ${r} ${r} 0 1 1 ${CX} ${CY + r} A ${r} ${r} 0 1 1 ${CX} ${CY - r} Z`;
    return ri === 0 ? circle(R) : `${circle(R)} ${circle(ri)}`;
  }
}
