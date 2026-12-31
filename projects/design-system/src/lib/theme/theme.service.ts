import { DOCUMENT } from '@angular/common';
import { inject, Injectable, signal } from '@angular/core';

export type BhMode = 'light' | 'dark' | 'system';
export type BhPalette = 'blue' | 'green' | 'violet';

export const BH_PALETTES: readonly BhPalette[] = ['blue', 'green', 'violet'];
export const BH_MODES: readonly BhMode[] = ['light', 'dark', 'system'];

const STORAGE_KEY = 'bh-theme';

interface StoredTheme {
  mode: BhMode;
  palette: BhPalette;
}

/**
 * Mode (clair, sombre, système) et palette, posés sur <html>.
 * Le choix est gardé dans le navigateur ; la préférence connectée viendra avec msrv-utilisateur (ADR 0022).
 */
@Injectable({ providedIn: 'root' })
export class BhThemeService {
  private readonly doc = inject(DOCUMENT);
  private readonly view = this.doc.defaultView;
  private readonly systemDark = this.view?.matchMedia?.('(prefers-color-scheme: dark)');

  readonly mode = signal<BhMode>('system');
  readonly palette = signal<BhPalette>('blue');
  readonly resolvedMode = signal<'light' | 'dark'>('light');

  constructor() {
    const stored = this.read();
    if (stored) {
      this.mode.set(stored.mode);
      this.palette.set(stored.palette);
    }
    this.systemDark?.addEventListener?.('change', () => this.apply());
    this.apply();
  }

  setMode(mode: BhMode): void {
    this.mode.set(mode);
    this.apply();
  }

  setPalette(palette: BhPalette): void {
    this.palette.set(palette);
    this.apply();
  }

  private apply(): void {
    const resolved: 'light' | 'dark' =
      this.mode() === 'system'
        ? this.systemDark?.matches
          ? 'dark'
          : 'light'
        : (this.mode() as 'light' | 'dark');
    const html = this.doc.documentElement;
    html.dataset['mode'] = resolved;
    html.dataset['palette'] = this.palette();
    this.resolvedMode.set(resolved);
    this.write({ mode: this.mode(), palette: this.palette() });
  }

  private read(): StoredTheme | null {
    try {
      const raw = this.view?.localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as StoredTheme) : null;
    } catch {
      return null;
    }
  }

  private write(value: StoredTheme): void {
    try {
      this.view?.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    } catch {
      /* stockage indisponible : le thème reste celui de la session */
    }
  }
}
