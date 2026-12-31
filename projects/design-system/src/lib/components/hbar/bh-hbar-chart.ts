import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export interface BhHbarRow {
  label: string;
  value: number;
  percent: number;
}

/** Barres horizontales, en HTML et CSS : un libellé, une barre, une valeur par ligne. */
@Component({
  selector: 'bh-hbar-chart',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="bh-hbar" role="list" [attr.aria-label]="ariaLabel()">
      @for (r of rows(); track r.label) {
        <div class="bh-hbar__row" role="listitem">
          <span class="bh-hbar__label">{{ r.label }}</span>
          <div class="bh-hbar__track">
            <div class="bh-hbar__fill" [style.width.%]="r.percent"></div>
          </div>
          <span class="bh-hbar__value">{{ r.value }}</span>
        </div>
      }
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .bh-hbar {
      display: grid;
      gap: var(--bh-space-3);
    }
    .bh-hbar__row {
      display: grid;
      grid-template-columns: 7rem minmax(0, 1fr) 3rem;
      align-items: center;
      gap: var(--bh-space-3);
      color: var(--bh-text);
      font-size: 0.9rem;
    }
    .bh-hbar__track {
      height: 10px;
      border-radius: 999px;
      background: var(--bh-surface-raised);
      overflow: hidden;
    }
    .bh-hbar__fill {
      height: 100%;
      border-radius: 999px;
      background: var(--bh-series-1);
    }
    .bh-hbar__value {
      text-align: right;
      color: var(--bh-text-muted);
    }
  `,
})
export class BhHbarChart {
  readonly values = input.required<number[]>();
  readonly labels = input<string[]>([]);
  readonly ariaLabel = input<string>('Barres horizontales');

  protected readonly rows = computed<BhHbarRow[]>(() => {
    const values = this.values();
    const max = Math.max(1, ...values);
    return values.map((value, i) => ({
      label: this.labels()[i] ?? `Élément ${i + 1}`,
      value,
      percent: (value / max) * 100,
    }));
  });
}
