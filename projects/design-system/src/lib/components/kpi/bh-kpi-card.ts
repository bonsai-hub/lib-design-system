import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type BhTone = 'accent' | 'success' | 'warning' | 'danger';

/** Indicateur clé : libellé, valeur, variation facultative, icône projetée. */
@Component({
  selector: 'bh-kpi-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div [class]="'bh-kpi bh-kpi--' + tone()">
      <div class="bh-kpi__header">
        <span class="bh-kpi__icon" aria-hidden="true"><ng-content /></span>
        <p class="bh-kpi__label">{{ label() }}</p>
      </div>
      <p class="bh-kpi__value">{{ value() }}</p>
      @if (hint()) {
        <p class="bh-kpi__hint">{{ hint() }}</p>
      }
    </div>
  `,
  styles: `
    :host {
      display: block;
      min-width: 0;
    }
    .bh-kpi {
      --bh-kpi-color: var(--bh-accent-text);
      display: flex;
      flex-direction: column;
      gap: var(--bh-space-2);
      height: 100%;
      padding: var(--bh-space-4);
      border: 1px solid var(--bh-border);
      border-radius: var(--bh-radius);
      background: var(--bh-surface);
      box-shadow: var(--bh-shadow);
    }
    .bh-kpi--success {
      --bh-kpi-color: var(--bh-success);
    }
    .bh-kpi--warning {
      --bh-kpi-color: var(--bh-warning);
    }
    .bh-kpi--danger {
      --bh-kpi-color: var(--bh-danger);
    }
    .bh-kpi__header {
      display: flex;
      align-items: center;
      gap: var(--bh-space-2);
    }
    .bh-kpi__icon {
      display: grid;
      place-items: center;
      flex-shrink: 0;
      width: 2.5rem;
      height: 2.5rem;
      border-radius: 50%;
      color: var(--bh-kpi-color);
      background: color-mix(in srgb, var(--bh-kpi-color) 18%, transparent);
    }
    .bh-kpi__label {
      margin: 0;
      color: var(--bh-text-muted);
      font-size: 0.875rem;
      font-weight: 500;
    }
    .bh-kpi__value {
      margin: 0;
      font-size: 1.75rem;
      font-weight: 700;
      color: var(--bh-text);
    }
    .bh-kpi__hint {
      margin: 0;
      font-size: 0.8rem;
      color: var(--bh-text-muted);
    }
  `,
})
export class BhKpiCard {
  readonly label = input.required<string>();
  readonly value = input.required<string>();
  readonly hint = input<string>();
  readonly tone = input<BhTone>('accent');
}
