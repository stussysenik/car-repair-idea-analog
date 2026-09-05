// User location for the "Near me" distribution filter. localStorage-backed,
// per-device. Lets the feed distinguish the national catalog (the database)
// from what's actually distributable nearby. Same idiom as garage.service.
// Port of SolidStart src/store/location.ts — SolidJS signals → Angular signals.
import { Injectable, signal } from '@angular/core';

const STORAGE_KEY = 'timeless-location';
const DEFAULT_RADIUS_KM = 50;

export interface Coords {
  lat: number;
  lng: number;
}

interface Persisted {
  lat: number;
  lng: number;
  enabled: boolean;
  radiusKm: number;
}

function load(): Persisted | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const p = JSON.parse(raw) as Persisted;
    if (typeof p.lat === 'number' && typeof p.lng === 'number') return p;
    return null;
  } catch {
    return null;
  }
}

function persist(p: Persisted): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
  } catch {
    /* ignore */
  }
}

@Injectable({ providedIn: 'root' })
export class LocationService {
  private readonly coords = signal<Coords | null>(null);
  private readonly enabled = signal<boolean>(false);
  private readonly radiusKm = signal<number>(DEFAULT_RADIUS_KM);

  constructor() {
    const initial = load();
    if (initial) {
      this.coords.set({ lat: initial.lat, lng: initial.lng });
      this.enabled.set(initial.enabled);
      this.radiusKm.set(initial.radiusKm);
    }
  }

  /** Current coords, or null if unset. */
  getCoords(): Coords | null {
    return this.coords();
  }

  /** Whether the geo filter is active. */
  isEnabled(): boolean {
    return this.enabled();
  }

  /** Current radius in km. */
  getRadiusKm(): number {
    return this.radiusKm();
  }

  private save(next: Partial<Persisted>): void {
    const c = this.coords();
    persist({
      lat: c?.lat ?? 0,
      lng: c?.lng ?? 0,
      enabled: next.enabled ?? this.enabled(),
      radiusKm: next.radiusKm ?? this.radiusKm(),
    });
  }

  /** Turn on geolocation. If we already have coords, just flip enabled; else ask
   *  the browser for a one-time position fix. */
  enable(): void {
    if (this.coords()) {
      this.enabled.set(true);
      this.save({ enabled: true });
      return;
    }
    if (typeof navigator !== 'undefined' && 'geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const c = { lat: pos.coords.latitude, lng: pos.coords.longitude };
          this.coords.set(c);
          this.enabled.set(true);
          this.save({ ...c, enabled: true });
        },
        () => {
          /* denial / error: leave disabled, manual entry remains available */
        },
        { enableHighAccuracy: false, maximumAge: 600000, timeout: 8000 },
      );
    }
  }

  disable(): void {
    this.enabled.set(false);
    this.save({ enabled: false });
  }

  toggle(): void {
    if (this.enabled()) this.disable();
    else this.enable();
  }

  setRadius(km: number): void {
    this.radiusKm.set(km);
    this.save({ radiusKm: km });
  }

  /** Manual fallback so the filter is exercisable without a geolocation prompt
   *  (SSG, headless, denied permission). */
  setManual(lat: number, lng: number): void {
    const c = { lat, lng };
    this.coords.set(c);
    this.enabled.set(true);
    this.save({ ...c, enabled: true, radiusKm: this.radiusKm() });
  }
}
