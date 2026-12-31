import {
  ENVIRONMENT_INITIALIZER,
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
} from '@angular/core';
import { BhThemeService } from './theme.service';

/** À appeler une fois, dans le shell. Démarre le service de thème avant le premier rendu. */
export function provideBonsaiTheme(): EnvironmentProviders {
  return makeEnvironmentProviders([
    {
      provide: ENVIRONMENT_INITIALIZER,
      multi: true,
      useValue: () => inject(BhThemeService),
    },
  ]);
}
