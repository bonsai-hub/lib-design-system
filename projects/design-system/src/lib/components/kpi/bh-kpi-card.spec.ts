import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { BhKpiCard } from './bh-kpi-card';

@Component({
  imports: [BhKpiCard],
  template: `<bh-kpi-card label="Ventes" value="42" hint="ce mois" tone="success" />`,
})
class HostComponent {}

describe('BhKpiCard', () => {
  it('affiche le libellé, la valeur et applique la tonalité', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const kpi: HTMLElement = fixture.nativeElement.querySelector('.bh-kpi');

    expect(kpi.classList).toContain('bh-kpi--success');
    expect(kpi.textContent).toContain('Ventes');
    expect(kpi.textContent).toContain('42');
    expect(kpi.textContent).toContain('ce mois');
  });
});
