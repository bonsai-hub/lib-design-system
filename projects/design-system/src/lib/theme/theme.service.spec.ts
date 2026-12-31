import { TestBed } from '@angular/core/testing';
import { BhThemeService } from './theme.service';

describe('BhThemeService', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-mode');
    document.documentElement.removeAttribute('data-palette');
  });

  it('applique le mode et la palette sur <html>', () => {
    const service = TestBed.inject(BhThemeService);
    service.setMode('dark');
    service.setPalette('violet');

    expect(document.documentElement.dataset['mode']).toBe('dark');
    expect(document.documentElement.dataset['palette']).toBe('violet');
  });

  it('garde le choix dans localStorage', () => {
    const service = TestBed.inject(BhThemeService);
    service.setMode('light');
    service.setPalette('green');

    expect(JSON.parse(localStorage.getItem('bh-theme') ?? '{}')).toEqual({
      mode: 'light',
      palette: 'green',
    });
  });
});
