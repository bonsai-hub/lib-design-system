import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/** Courbe avec aire, en SVG. Les libellés sont en HTML pour rester lisibles au redimensionnement. */
@Component({
  selector: 'bh-line-chart',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="bh-line">
      <svg
        class="bh-line__svg"
        viewBox="0 0 640 160"
        preserveAspectRatio="none"
        role="img"
        [attr.aria-label]="ariaLabel()"
      >
        <path class="bh-line__area" [attr.d]="area()" />
        <path class="bh-line__stroke" [attr.d]="line()" />
      </svg>
      <div class="bh-line__labels">
        @for (l of labels(); track $index) {
          <span>{{ l }}</span>
        }
      </div>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .bh-line__svg {
      display: block;
      width: 100%;
      height: 160px;
    }
    .bh-line__area {
      fill: var(--bh-series-1);
      opacity: 0.18;
    }
    .bh-line__stroke {
      fill: none;
      stroke: var(--bh-series-1);
      stroke-width: 3;
      stroke-linejoin: round;
      stroke-linecap: round;
      vector-effect: non-scaling-stroke;
    }
    .bh-line__labels {
      display: flex;
      justify-content: space-between;
      margin-top: var(--bh-space-2);
      font-size: 11px;
      color: var(--bh-text-muted);
    }
  `,
})
export class BhLineChart {
  readonly values = input.required<number[]>();
  readonly labels = input<string[]>([]);
  readonly ariaLabel = input<string>('Courbe');

  private readonly points = computed(() => {
    const values = this.values();
    const max = Math.max(1, ...values);
    const step = values.length > 1 ? 640 / (values.length - 1) : 0;
    return values.map((v, i) => ({ x: i * step, y: 150 - (v / max) * 140 }));
  });

  protected readonly line = computed(() =>
    this.points()
      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(' '),
  );

  protected readonly area = computed(() => {
    const pts = this.points();
    if (!pts.length) return '';
    const last = pts[pts.length - 1];
    return `${this.line()} L ${last.x.toFixed(1)} 160 L 0 160 Z`;
  });
}
