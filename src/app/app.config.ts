import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideHttpClient } from '@angular/common/http';

import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';
import { definePreset } from '@primeuix/themes';

import { routes } from './app.routes';

const PortfolioPreset = definePreset(Aura, {
  semantic: {
    primary: {
      50: '#fff4eb',
      100: '#ffe6d1',
      200: '#ffc99f',
      300: '#ffa466',
      400: '#ff7f2e',
      500: '#ff6c00',
      600: '#e65d00',
      700: '#bf4900',
      800: '#993b07',
      900: '#7c330b',
      950: '#431704',
    },
  },
});

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    provideAnimationsAsync(),
    providePrimeNG({
      ripple: true,
      theme: {
        preset: PortfolioPreset,
        options: {
          darkModeSelector: false,
        },
      },
    }),
  ],
};