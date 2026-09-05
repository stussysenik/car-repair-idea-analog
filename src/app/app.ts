import { isPlatformBrowser } from '@angular/common';
import {
  afterNextRender,
  Component,
  inject,
  PLATFORM_ID,
} from '@angular/core';
import { RouterOutlet } from '@angular/router';

type Theme = 'dark' | 'light';

function getInitialTheme(): Theme {
  try {
    const stored = localStorage.getItem('timeless-theme');
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {
    /* SSR / no localStorage */
  }
  return 'dark';
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrls: ['./app.component.css'],
})
export class App {
  private readonly platformId = inject(PLATFORM_ID);
  theme: Theme = 'dark';

  constructor() {
    this.theme = getInitialTheme();
    // Apply the theme to <html> after the first render so SSR and client
    // markup match (no hydration mismatch), then on every toggle.
    afterNextRender(() => {
      this.applyTheme(this.theme);
    });
  }

  toggleTheme(): void {
    this.theme = this.theme === 'dark' ? 'light' : 'dark';
    this.applyTheme(this.theme);
  }

  private applyTheme(next: Theme): void {
    if (isPlatformBrowser(this.platformId)) {
      document.documentElement.setAttribute('data-theme', next);
      document.documentElement.setAttribute('data-hydrated', 'true');
      try {
        localStorage.setItem('timeless-theme', next);
      } catch {
        /* ignore */
      }
    }
  }
}
