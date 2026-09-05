// Garage — the user's relationship to cars. localStorage-backed, per-device.
// This is the social layer's source of truth and the moat: owner-verified
// reality (what actually broke, what it actually cost) compounds the core
// repair-intelligence data. Statuses map to the ownership lifecycle:
//   wanted → eyeing it · owned · sold → past ownership, verdict still valuable.
// Port of SolidStart src/store/garage.ts — SolidJS signals → Angular signals.
import { computed, Injectable, signal } from '@angular/core';

const STORAGE_KEY = 'timeless-garage';

export type GarageStatus = 'wanted' | 'owned' | 'sold';

/**
 * The owner's ground-truth verdict on a car they've lived with. This is the
 * compounding data: each real-world confirmation (or correction) of the
 * deterministic projection makes the model more trustworthy for everyone.
 */
export interface OwnerVerdict {
  would_recommend: boolean;
  annual_cost_czk: number | null;
  note: string;
  logged_at: string;
}

export interface GarageEntry {
  car_id: string;
  status: GarageStatus;
  added_at: string;
  verdict: OwnerVerdict | null;
}

export type GarageMap = Record<string, GarageEntry>;

function load(): GarageMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? (parsed as GarageMap) : {};
  } catch {
    return {};
  }
}

function persist(map: GarageMap): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    /* ignore quota / privacy-mode errors */
  }
}

@Injectable({ providedIn: 'root' })
export class GarageService {
  private readonly state = signal<GarageMap>(load());

  /** All entries as a flat list. */
  readonly entries = computed(() => Object.values(this.state()));
  /** Number of cars in the garage. */
  readonly count = computed(() => this.entries().length);
  /** Set of saved car ids (for the "saved" preset + per-card bookmark state). */
  readonly ids = computed(() => new Set(Object.keys(this.state())));

  has(id: string): boolean {
    return Boolean(this.state()[id]);
  }

  add(id: string, status: GarageStatus = 'wanted'): void {
    this.state.update((prev) => {
      if (prev[id]) return prev;
      const entry: GarageEntry = { car_id: id, status, added_at: new Date().toISOString(), verdict: null };
      const next = { ...prev, [id]: entry };
      persist(next);
      return next;
    });
  }

  remove(id: string): void {
    this.state.update((prev) => {
      if (!prev[id]) return prev;
      const next = { ...prev };
      delete next[id];
      persist(next);
      return next;
    });
  }

  toggle(id: string): void {
    this.state.update((prev) => {
      if (prev[id]) {
        const next = { ...prev };
        delete next[id];
        persist(next);
        return next;
      }
      const entry: GarageEntry = {
        car_id: id,
        status: 'wanted',
        added_at: new Date().toISOString(),
        verdict: null,
      };
      const next = { ...prev, [id]: entry };
      persist(next);
      return next;
    });
  }

  setStatus(id: string, status: GarageStatus): void {
    this.state.update((prev) => {
      const existing = prev[id];
      if (!existing) return prev;
      const next = { ...prev, [id]: { ...existing, status } };
      persist(next);
      return next;
    });
  }

  setVerdict(id: string, verdict: Omit<OwnerVerdict, 'logged_at'>): void {
    this.state.update((prev) => {
      const existing = prev[id];
      if (!existing) return prev;
      const next = {
        ...prev,
        [id]: { ...existing, verdict: { ...verdict, logged_at: new Date().toISOString() } },
      };
      persist(next);
      return next;
    });
  }
}
