import { TestBed } from '@angular/core/testing';
import { BhCalendar } from './bh-calendar';

describe('BhCalendar', () => {
  it('affiche une grille de 42 cases commençant le lundi', () => {
    const fixture = TestBed.createComponent(BhCalendar);
    fixture.componentRef.setInput('today', new Date(2026, 11, 31));
    fixture.detectChanges();

    const cells = fixture.nativeElement.querySelectorAll('.bh-cal__day');
    expect(cells.length).toBe(42);

    const first = fixture.componentInstance['days']()[0];
    expect(first.date.getDay()).toBe(1);
  });

  it('change de mois avec les boutons', () => {
    const fixture = TestBed.createComponent(BhCalendar);
    fixture.componentRef.setInput('today', new Date(2026, 11, 31));
    fixture.detectChanges();

    const before = fixture.componentInstance['title']();
    fixture.componentInstance['shift'](1);
    fixture.detectChanges();

    expect(fixture.componentInstance['title']()).not.toBe(before);
  });
});
