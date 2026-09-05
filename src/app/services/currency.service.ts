// Currency selection for the marketplace. localStorage-backed, per-device.
// The conversion math lives in the framework-agnostic core (core/currency.ts);
// this service persists the user's chosen display currency as an Angular signal.
import { Injectable, signal } from '@angular/core';
import { ALL_CURRENCIES, type Currency } from '~/core/currency';

const STORAGE_KEY = 'timeless-currency';

@Injectable({ providedIn: 'root' })
export class CurrencyService {
  private readonly currency = signal<Currency>('CZK');

  constructor() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && (ALL_CURRENCIES as string[]).includes(saved)) {
        this.currency.set(saved as Currency);
      }
    } catch {
      /* SSR / no localStorage */
    }
  }

  getCurrency(): Currency {
    return this.currency();
  }

  setCurrency(next: Currency): void {
    this.currency.set(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
  }
}
