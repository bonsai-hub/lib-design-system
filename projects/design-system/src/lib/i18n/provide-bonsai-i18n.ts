import {
  ENVIRONMENT_INITIALIZER,
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
} from '@angular/core';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { en_US, fr_FR, NzI18nService } from 'ng-zorro-antd/i18n';
import { BH_EN } from './en';
import { BH_FR } from './fr';

export type BhLang = 'fr' | 'en';

const NZ_LOCALES = { fr: fr_FR, en: en_US } as const;

/**
 * Langue par défaut : français. Fournit ngx-translate, les textes de la lib (préfixe BH.)
 * et la langue de ng-zorro. À appeler une fois, dans le shell.
 */
export function provideBonsaiI18n(lang: BhLang = 'fr'): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideTranslateService({ fallbackLang: 'fr' }),
    {
      provide: ENVIRONMENT_INITIALIZER,
      multi: true,
      useValue: () => {
        const translate = inject(TranslateService);
        const nz = inject(NzI18nService);
        translate.setTranslation('fr', BH_FR, true);
        translate.setTranslation('en', BH_EN, true);
        translate.use(lang);
        nz.setLocale(NZ_LOCALES[lang]);
      },
    },
  ]);
}
