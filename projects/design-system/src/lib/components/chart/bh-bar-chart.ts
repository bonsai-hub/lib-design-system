import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/** Histogramme en SVG, sans dépendance. Les couleurs viennent des tokens (accent, texte). */
@Component({
  selector: 'bh-bar-chart',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg
      class="bh-bars"
      [attr.viewBox]="'0 0 ' + width() + ' ' + height()"
      role="img"
      [attr.aria-label]="ariaLabel()"
    >
      @for (bar of bars(); track bar.index) {
        <rect
          [attr.x]="bar.x"
          [attr.y]="bar.y"
          [attr.width]="bar.w"
          [attr.height]="bar.h"
          rx="6"
          class="bh-bars__bar"
        />
        <text [attr.x]="bar.x + bar.w / 2" [attr.y]="height() - 6" class="bh-bars__label">
          {{ bar.label }}
        </text>
      }
    </svg>
  `,
  styles: `
    :host {
      display: block;
    }
    .bh-bars {
      display: block;
      width: 100%;
      max-height: 160px;
      height: 160px;
      overflow: visible;
    }
    .bh-bars__bar {
      fill: var(--bh-accent);
      opacity: 0.85;
    }
    .bh-bars__bar:hover {
      opacity: 1;
    }
    .bh-bars__label {
      fill: var(--bh-text-muted);
      font-size: 11px;
      text-anchor: middle;
    }
  `,
})
export class BhBarChart {
  readonly values = input.required<number[]>();
  readonly labels = input<string[]>([]);
  readonly ariaLabel = input<string>('Graphique');
  readonly width = input(640);
  readonly height = input(200);

  private readonly chartHeight = computed(() => this.height() - 24);

  protected readonly bars = computed(() => {
    const values = this.values();
    const max = Math.max(1, ...values);
    const slot = this.width() / Math.max(1, values.length);
    const w = slot * 0.6;
    return values.map((v, i) => {
      const h = (v / max) * this.chartHeight();
      return {
        index: i,
        x: i * slot + (slot - w) / 2,
        y: this.chartHeight() - h,
        w,
        h,
        label: this.labels()[i] ?? '',
      };
    });
  });
}
