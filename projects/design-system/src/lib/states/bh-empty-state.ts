import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

/** État « liste vide ». Les textes par défaut viennent des traductions BH.EMPTY. */
@Component({
  selector: 'bh-empty-state',
  imports: [TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="bh-empty">
      <div class="bh-empty__mark" aria-hidden="true">○</div>
      <p class="bh-empty__title">{{ title() || ('BH.EMPTY.TITLE' | translate) }}</p>
      <p class="bh-empty__desc">{{ description() || ('BH.EMPTY.DESCRIPTION' | translate) }}</p>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .bh-empty {
      display: grid;
      justify-items: center;
      gap: var(--bh-space-2);
      padding: var(--bh-space-8) var(--bh-space-4);
      border: 1px dashed var(--bh-border);
      border-radius: var(--bh-radius);
      background: var(--bh-surface);
      color: var(--bh-text);
      text-align: center;
    }
    .bh-empty__mark {
      width: 48px;
      height: 48px;
      display: grid;
      place-items: center;
      border-radius: 50%;
      background: color-mix(in srgb, var(--bh-accent) 14%, transparent);
      color: var(--bh-accent-text);
      font-size: 1.5rem;
    }
    .bh-empty__title {
      margin: 0;
      font-weight: 600;
    }
    .bh-empty__desc {
      margin: 0;
      color: var(--bh-text-muted);
    }
  `,
})
export class BhEmptyState {
  readonly title = input<string>();
  readonly description = input<string>();
}
