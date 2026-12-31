import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideBonsaiI18n, provideBonsaiTheme } from '@bonsai-hub/design-system';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideBonsaiTheme(),
    provideBonsaiI18n('fr'),
  ],
};
