import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { provideBonsaiI18n } from '../i18n/provide-bonsai-i18n';
import { BhLayout } from './bh-layout';

@Component({
  imports: [BhLayout],
  template: `
    <bh-layout>
      <span bhLayoutBrand>Marque</span>
      <nav bhLayoutNav><a href="#" class="lien">Lien</a></nav>
      <span bhLayoutTitle>Titre</span>
      <span bhLayoutFooter>Pied</span>
      <p class="contenu">Contenu</p>
    </bh-layout>
  `,
})
class HostComponent {}

describe('BhLayout', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HostComponent],
      providers: [provideBonsaiI18n('fr'), provideRouter([{ path: '**', children: [] }])],
    });
  });

  function sidebar(root: HTMLElement): HTMLElement {
    return root.querySelector('.bh-layout__sidebar') as HTMLElement;
  }

  it('projette marque, liens, titre, pied et contenu à leurs emplacements', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const root: HTMLElement = fixture.nativeElement;

    expect(root.querySelector('.bh-layout__brand')?.textContent).toContain('Marque');
    expect(root.querySelector('.bh-layout__nav .lien')).not.toBeNull();
    expect(root.querySelector('.bh-layout__title')?.textContent).toContain('Titre');
    expect(root.querySelector('.bh-layout__footer')?.textContent).toContain('Pied');
    expect(root.querySelector('.bh-layout__main .contenu')).not.toBeNull();
  });

  it('ouvre le tiroir avec le bouton ☰ et le referme au changement de page', async () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const root: HTMLElement = fixture.nativeElement;
    const button = root.querySelector('.bh-layout__menu-btn') as HTMLButtonElement;

    expect(sidebar(root).classList).not.toContain('bh-layout__sidebar--open');
    button.click();
    fixture.detectChanges();
    expect(sidebar(root).classList).toContain('bh-layout__sidebar--open');
    expect(button.getAttribute('aria-expanded')).toBe('true');

    await TestBed.inject(Router).navigateByUrl('/page');
    fixture.detectChanges();
    expect(sidebar(root).classList).not.toContain('bh-layout__sidebar--open');
  });
});
