// View mode (grid / magazine) for the feed. localStorage-backed, per-device.
// Port of SolidStart src/store/view.ts — SolidJS signals → Angular signals.
import { Injectable, signal } from '@angular/core';

const STORAGE_KEY = 'timeless-view';

export type ViewMode = 'grid' | 'magazine';

function persist(mode: ViewMode): void {
  try {
    localStorage.setItem(STORAGE_KEY, mode);
  } catch {
    /* SSR / no localStorage */
  }
}

@Injectable({ providedIn: 'root' })
export class ViewService {
  private readonly mode = signal<ViewMode>('grid');

  constructor() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'magazine' || saved === 'grid') {
        this.mode.set(saved);
      }
    } catch {
      /* SSR / no localStorage */
    }
  }

  getMode(): ViewMode {
    return this.mode();
  }

  setMode(next: ViewMode): void {
    this.mode.set(next);
    persist(next);
  }

  toggle(): void {
    this.setMode(this.mode() === 'grid' ? 'magazine' : 'grid');
  }
}
