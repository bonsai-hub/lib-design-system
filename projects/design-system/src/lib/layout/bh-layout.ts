import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { filter } from 'rxjs';

/**
 * Coquille d'application : menu latéral, barre du haut, contenu et pied de page.
 * Sous 900 px, le menu devient un tiroir ouvert par le bouton ☰ ; il se referme à chaque changement de page.
 *
 * Emplacements projetés :
 * - `[bhLayoutBrand]` : marque, en haut du menu
 * - `[bhLayoutNav]` : liens du menu
 * - `[bhLayoutTitle]` : texte de la barre du haut
 * - `[bhLayoutControls]` : commandes de la barre du haut (mode, palette, langue…)
 * - `[bhLayoutFooter]` : éléments du pied de page (un par élément)
 * - contenu par défaut : page affichée
 */
@Component({
  selector: 'bh-layout',
  imports: [TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="bh-layout">
      <aside
        class="bh-layout__sidebar"
        id="bh-layout-menu"
        [class.bh-layout__sidebar--open]="menuOpen()"
      >
        <div class="bh-layout__brand"><ng-content select="[bhLayoutBrand]" /></div>
        <div class="bh-layout__nav">
          <ng-content select="[bhLayoutNav]" />
        </div>
      </aside>

      <div class="bh-layout__body">
        <header class="bh-layout__topbar">
          <button
            type="button"
            class="bh-layout__menu-btn"
            (click)="toggleMenu()"
            [attr.aria-expanded]="menuOpen()"
            aria-controls="bh-layout-menu"
            [attr.aria-label]="'BH.LAYOUT.MENU' | translate"
          >
            ☰
          </button>
          <div class="bh-layout__title"><ng-content select="[bhLayoutTitle]" /></div>
          <div class="bh-layout__controls"><ng-content select="[bhLayoutControls]" /></div>
        </header>

        <main class="bh-layout__main"><ng-content /></main>

        <footer class="bh-layout__footer"><ng-content select="[bhLayoutFooter]" /></footer>
      </div>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .bh-layout {
      display: grid;
      grid-template-columns: 15rem minmax(0, 1fr);
      min-height: 100vh;
      background: var(--bh-bg);
      color: var(--bh-text);
    }
    .bh-layout__sidebar {
      position: sticky;
      top: 0;
      height: 100vh;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: var(--bh-space-6);
      padding: var(--bh-space-6) var(--bh-space-4);
      border-right: 1px solid var(--bh-border);
      background: var(--bh-surface);
    }
    .bh-layout__nav {
      display: grid;
      gap: var(--bh-space-1);
    }
    .bh-layout__body {
      display: grid;
      grid-template-rows: auto 1fr auto;
      min-width: 0;
    }
    .bh-layout__topbar {
      position: sticky;
      top: 0;
      z-index: 2;
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: var(--bh-space-3);
      padding: var(--bh-space-3) var(--bh-space-8);
      border-bottom: 1px solid var(--bh-border);
      background: var(--bh-surface);
    }
    .bh-layout__controls {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--bh-space-3);
    }
    .bh-layout__main {
      display: grid;
      gap: var(--bh-space-8);
      align-content: start;
      min-width: 0;
      padding: var(--bh-space-8);
    }
    .bh-layout__footer {
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: var(--bh-space-2);
      padding: var(--bh-space-4) var(--bh-space-8);
      border-top: 1px solid var(--bh-border);
      color: var(--bh-text-muted);
      font-size: 0.85rem;
      background: var(--bh-surface);
    }
    .bh-layout__menu-btn {
      display: none;
      width: 2.5rem;
      height: 2.5rem;
      place-items: center;
      border-radius: var(--bh-radius-sm);
      border: 1px solid var(--bh-border);
      background: var(--bh-surface-raised);
      color: var(--bh-text);
      font-size: 1.2rem;
      cursor: pointer;
    }
    .bh-layout__menu-btn:focus-visible {
      outline: var(--bh-focus-ring);
    }
    @media (max-width: 900px) {
      .bh-layout {
        grid-template-columns: 1fr;
      }
      .bh-layout__menu-btn {
        display: inline-grid;
      }
      .bh-layout__sidebar {
        position: fixed;
        top: 0;
        left: 0;
        bottom: 0;
        width: min(17rem, 85vw);
        z-index: 20;
        transform: translateX(-105%);
        transition: transform 0.2s ease;
        box-shadow: var(--bh-shadow);
      }
      .bh-layout__sidebar--open {
        transform: none;
      }
      .bh-layout__topbar {
        gap: var(--bh-space-2);
      }
      .bh-layout__main,
      .bh-layout__topbar,
      .bh-layout__footer {
        padding-left: var(--bh-space-4);
        padding-right: var(--bh-space-4);
      }
    }
  `,
})
export class BhLayout {
  /** Tiroir de menu ouvert (petit écran). */
  protected readonly menuOpen = signal(false);

  constructor() {
    inject(Router)
      .events.pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.menuOpen.set(false));
  }

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }
}
