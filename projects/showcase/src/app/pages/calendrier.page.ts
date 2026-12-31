import { Component, computed, signal } from '@angular/core';
import { BhCalendar } from '@bonsai-hub/design-system';
import { NzCardModule } from 'ng-zorro-antd/card';

const today = new Date();
const EVENTS = [3, 7, 12, 18, 25].map((d) => new Date(today.getFullYear(), today.getMonth(), d));

@Component({
  selector: 'bhs-calendrier',
  imports: [BhCalendar, NzCardModule],
  template: `
    <header class="sh__header">
      <div>
        <h1 class="sh__title">Calendrier</h1>
        <p class="sh__sub">Navigation par mois, jour sélectionné, jours avec événement.</p>
      </div>
    </header>
    <div class="sh__row">
      <nz-card nzTitle="Mois">
        <bh-calendar
          [selected]="selected()"
          [events]="events"
          (dateSelected)="selected.set($event)"
        />
      </nz-card>
      <nz-card nzTitle="Jour sélectionné">
        @if (selectedLabel(); as label) {
          <p class="sh__sub">{{ label }}</p>
        } @else {
          <p class="sh__sub">Choisissez un jour dans le calendrier.</p>
        }
      </nz-card>
    </div>
  `,
})
export class CalendrierPage {
  protected readonly events = EVENTS;
  protected readonly selected = signal<Date | null>(new Date());
  protected readonly selectedLabel = computed(
    () =>
      this.selected()?.toLocaleDateString('fr-FR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }) ?? null,
  );
}
