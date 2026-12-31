import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';

export interface BhCalendarDay {
  date: Date;
  inMonth: boolean;
  isToday: boolean;
  isSelected: boolean;
  hasEvent: boolean;
  key: string;
}

const sameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

/** Calendrier mensuel, semaine du lundi. Libellés localisés via Intl (locale par défaut : fr-FR). */
@Component({
  selector: 'bh-calendar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="bh-cal">
      <div class="bh-cal__nav">
        <button type="button" class="bh-cal__btn" (click)="shift(-1)" aria-label="Mois précédent">
          ‹
        </button>
        <p class="bh-cal__title" aria-live="polite">{{ title() }}</p>
        <button type="button" class="bh-cal__btn" (click)="shift(1)" aria-label="Mois suivant">
          ›
        </button>
      </div>
      <div class="bh-cal__grid" role="grid" [attr.aria-label]="title()">
        @for (w of weekdays(); track $index) {
          <span class="bh-cal__weekday" role="columnheader">{{ w }}</span>
        }
        @for (d of days(); track d.key) {
          <button
            type="button"
            class="bh-cal__day"
            role="gridcell"
            [class.bh-cal__day--muted]="!d.inMonth"
            [class.bh-cal__day--today]="d.isToday"
            [class.bh-cal__day--selected]="d.isSelected"
            [attr.aria-selected]="d.isSelected"
            [attr.aria-label]="
              d.date.toLocaleDateString(locale(), {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
              })
            "
            (click)="pick(d.date)"
          >
            {{ d.date.getDate() }}
            @if (d.hasEvent) {
              <span class="bh-cal__dot" aria-hidden="true"></span>
            }
          </button>
        }
      </div>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .bh-cal {
      display: grid;
      gap: var(--bh-space-4);
      color: var(--bh-text);
    }
    .bh-cal__nav {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--bh-space-3);
    }
    .bh-cal__title {
      margin: 0;
      font-weight: 600;
      text-transform: capitalize;
    }
    .bh-cal__btn {
      width: 2.25rem;
      height: 2.25rem;
      border-radius: var(--bh-radius-sm);
      cursor: pointer;
      border: 1px solid var(--bh-border);
      background: var(--bh-surface-raised);
      color: var(--bh-text);
      font-size: 1.1rem;
      line-height: 1;
    }
    .bh-cal__btn:hover {
      border-color: var(--bh-accent);
      color: var(--bh-accent-text);
    }
    .bh-cal__btn:focus-visible,
    .bh-cal__day:focus-visible {
      outline: var(--bh-focus-ring);
    }
    .bh-cal__grid {
      display: grid;
      grid-template-columns: repeat(7, minmax(0, 1fr));
      gap: var(--bh-space-1);
    }
    .bh-cal__weekday {
      text-align: center;
      font-size: 0.75rem;
      color: var(--bh-text-muted);
      padding: var(--bh-space-1) 0;
      text-transform: capitalize;
    }
    .bh-cal__day {
      position: relative;
      height: clamp(3rem, 8vh, 6.5rem);
      align-items: flex-start;
      padding-top: var(--bh-space-2);
      border: 0;
      border-radius: var(--bh-radius-sm);
      background: transparent;
      color: var(--bh-text);
      cursor: pointer;
      font: inherit;
      font-size: 0.9rem;
    }
    .bh-cal__day:hover {
      background: color-mix(in srgb, var(--bh-accent) 14%, transparent);
    }
    .bh-cal__day--muted {
      color: var(--bh-text-muted);
      opacity: 0.5;
    }
    .bh-cal__day--today {
      box-shadow: inset 0 0 0 1px var(--bh-accent);
      font-weight: 700;
    }
    .bh-cal__day--selected,
    .bh-cal__day--selected:hover {
      background: var(--bh-accent);
      color: #ffffff;
    }
    .bh-cal__dot {
      position: absolute;
      left: 50%;
      bottom: 4px;
      transform: translateX(-50%);
      width: 5px;
      height: 5px;
      border-radius: 50%;
      background: var(--bh-series-2);
    }
    .bh-cal__day--selected .bh-cal__dot {
      background: #ffffff;
    }
  `,
})
export class BhCalendar {
  /** Date sélectionnée (facultative). */
  readonly selected = input<Date | null>(null);
  /** Jours qui ont un événement (point sous le numéro). */
  readonly events = input<Date[]>([]);
  readonly locale = input<string>('fr-FR');
  readonly today = input<Date>(new Date());
  readonly dateSelected = output<Date>();

  protected readonly viewed = signal(this.startOfMonth(new Date()));

  protected readonly title = computed(() =>
    this.viewed().toLocaleDateString(this.locale(), { month: 'long', year: 'numeric' }),
  );

  /** Lundi à dimanche, dans la locale demandée. */
  protected readonly weekdays = computed(() => {
    const monday = new Date(2024, 0, 1); // 1er janvier 2024 : un lundi
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(monday);
      d.setDate(monday.getDate() + i);
      return d.toLocaleDateString(this.locale(), { weekday: 'short' }).replace('.', '');
    });
  });

  protected readonly days = computed<BhCalendarDay[]>(() => {
    const first = this.viewed();
    const offset = (first.getDay() + 6) % 7; // lundi = 0
    const start = new Date(first);
    start.setDate(first.getDate() - offset);
    const selected = this.selected();
    const events = this.events();
    const today = this.today();
    return Array.from({ length: 42 }, (_, i) => {
      const date = new Date(start);
      date.setDate(start.getDate() + i);
      return {
        date,
        inMonth: date.getMonth() === first.getMonth(),
        isToday: sameDay(date, today),
        isSelected: !!selected && sameDay(date, selected),
        hasEvent: events.some((e) => sameDay(e, date)),
        key: `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`,
      };
    });
  });

  protected shift(months: number): void {
    const v = this.viewed();
    this.viewed.set(new Date(v.getFullYear(), v.getMonth() + months, 1));
  }

  protected pick(date: Date): void {
    this.dateSelected.emit(date);
  }

  private startOfMonth(d: Date): Date {
    return new Date(d.getFullYear(), d.getMonth(), 1);
  }
}
