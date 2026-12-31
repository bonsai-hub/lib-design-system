import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import {
  BH_MODES,
  BH_PALETTES,
  BhMode,
  BhPalette,
  BhThemeService,
} from '@bonsai-hub/design-system';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { NzRadioModule } from 'ng-zorro-antd/radio';
import { NzSelectModule } from 'ng-zorro-antd/select';

interface NavItem {
  path: string;
  label: string;
}

@Component({
  selector: 'bhs-root',
  imports: [
    FormsModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    TranslatePipe,
    NzRadioModule,
    NzSelectModule,
  ],
  templateUrl: './app.html',
})
export class App {
  protected readonly theme = inject(BhThemeService);
  private readonly translate = inject(TranslateService);

  protected readonly modes = BH_MODES;
  protected readonly palettes = BH_PALETTES;
  protected readonly lang = signal<'fr' | 'en'>('fr');
  protected readonly menuOpen = signal(false);
  protected readonly year = new Date().getFullYear();

  protected readonly nav: NavItem[] = [
    { path: '', label: 'Accueil' },
    { path: 'boutons', label: 'Boutons' },
    { path: 'champs', label: 'Champs' },
    { path: 'cartes', label: 'Cartes' },
    { path: 'tableaux', label: 'Tableaux' },
    { path: 'indicateurs', label: 'Indicateurs' },
    { path: 'graphiques', label: 'Graphiques' },
    { path: 'retours', label: 'Notifications et états' },
    { path: 'calendrier', label: 'Calendrier' },
  ];

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  protected setMode(mode: BhMode): void {
    this.theme.setMode(mode);
  }

  protected setPalette(palette: BhPalette): void {
    this.theme.setPalette(palette);
  }

  protected setLang(lang: 'fr' | 'en'): void {
    this.lang.set(lang);
    this.translate.use(lang);
  }
}
