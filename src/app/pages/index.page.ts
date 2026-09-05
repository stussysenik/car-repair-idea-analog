// Home feed (/). Renders the full car catalog with search (presets + free-text
// combobox), sort, grid/magazine toggle, "Near me" geo filter, pagination, and
// keyboard shortcuts (/ search, s sort, c clear). Consumes the page server
// endpoint via injectLoad(); mirrors SolidStart src/routes/index.tsx.
import { Component, computed, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { injectLoad } from '@analogjs/router';
import type { load } from './index.server';
import type { HomeData } from './index.server';
import type { Car, FilterParams } from '~/core/types';
import { dealScore, filterCars, sortCars } from '~/core';
import type { SortKey } from '~/app/data/feed.presets';
import { ListingCardComponent } from '~/app/components/listing-card.component';
import { MagazineViewComponent } from '~/app/components/magazine-view.component';
import { PaginationComponent } from '~/app/components/pagination.component';
import { DropdownComponent, type DropdownItem } from '~/app/components/dropdown.component';
import { GarageService } from '~/app/services/garage.service';
import { LocationService } from '~/app/services/location.service';
import { ViewService } from '~/app/services/view.service';
import { PRESETS } from '~/app/data/feed.presets';

const SORT_OPTIONS: DropdownItem<SortKey>[] = [
  { value: 'deal', label: 'Deal score' },
  { value: 'longevity', label: 'Longevity' },
  { value: 'price', label: 'Price' },
  { value: 'value', label: 'Value' },
  { value: 'mileage', label: 'Mileage' },
  { value: 'year', label: 'Year' },
  { value: 'repair', label: 'Repair cost' },
];

const RADIUS_OPTIONS = [25, 50, 100];

@Component({
  selector: 'app-home',
  imports: [
    FormsModule,
    ListingCardComponent,
    MagazineViewComponent,
    PaginationComponent,
    DropdownComponent,
  ],
  template: `
    @if (data(); as home) {
      <section class="feed">
        <header class="feed__header">
          <div class="feed__title-block">
            <h1 class="feed__title">Timeless</h1>
            <p class="feed__lead">
              Local used cars you can reach and buy — ranked by what they'll cost to
              keep alive to 200,000 km.
            </p>
          </div>

          <div class="feed__controls">
            <!-- Search / preset combobox -->
            <div class="combobox">
              <label class="sr-only" for="feed-search">Search</label>
              <div class="combobox__control">
                <input
                  id="feed-search"
                  class="combobox__input"
                  [ngModel]="query()"
                  (ngModelChange)="onQueryInput($event)"
                  (focus)="comboboxOpen.set(true)"
                  placeholder="Search make, model, or pick a preset…"
                  type="text"
                />
                @if (query() || preset()) {
                  <button class="combobox__clear" (click)="clearSearch()" type="button">×</button>
                }
                <button class="combobox__trigger" (click)="toggleCombobox()" type="button">▾</button>
              </div>

              @if (comboboxOpen()) {
                <div class="combobox__positioner">
                  <div class="combobox__content">
                    @if (presetMatches().length === 0 && !query()) {
                      <div class="combobox__empty">Start typing or pick a preset</div>
                    }
                    @for (p of presetMatches(); track p.id) {
                      <button
                        class="combobox__item"
                        [class.combobox__item--active]="preset() === p.id"
                        (click)="selectPreset(p.id)"
                        type="button"
                      >
                        <span class="combobox__item-label">
                          <span class="combobox__item-icon">{{ p.icon }}</span>
                          {{ p.label }}
                        </span>
                      </button>
                    }
                  </div>
                </div>
              }
            </div>

            <!-- Sort -->
            <div class="feed__sort">
              <app-dropdown
                class="select"
                [items]="sortOptions"
                [value]="sortKey()"
                ariaLabel="Sort by"
                (valueChange)="sortKey.set($event)"
              />
              <button class="feed__dir" (click)="toggleSortDir()" type="button">
                {{ sortDir() === 'asc' ? '↑ asc' : '↓ desc' }}
              </button>
            </div>

            <!-- View toggle -->
            <div class="feed__view-toggle">
              <button
                class="filter-chip"
                [class.filter-chip--active]="view.getMode() === 'grid'"
                data-cy="view-grid"
                (click)="view.setMode('grid')"
                type="button"
              >
                ▦ Grid
              </button>
              <button
                class="filter-chip"
                [class.filter-chip--active]="view.getMode() === 'magazine'"
                data-cy="view-magazine"
                (click)="view.setMode('magazine')"
                type="button"
              >
                ▤ Magazine
              </button>
            </div>

            <!-- Geo filter -->
            <div class="feed__near">
              <button
                class="filter-chip"
                [class.filter-chip--active]="location.isEnabled()"
                (click)="location.toggle()"
                type="button"
              >
                ◎ Near me @if (location.isEnabled()) { · {{ location.getRadiusKm() }} km }
              </button>
              @if (location.isEnabled()) {
                <div class="feed__radius">
                  @for (km of radiusOptions; track km) {
                    <button
                      class="filter-chip"
                      [class.filter-chip--active]="location.getRadiusKm() === km"
                      (click)="location.setRadius(km)"
                      type="button"
                    >
                      {{ km }}
                    </button>
                  }
                </div>
              }
              @if (!location.isEnabled()) {
                <div class="feed__location-manual">
                  <input
                    class="feed__location-input"
                    [ngModel]="manualLat()"
                    (ngModelChange)="manualLat.set($event)"
                    placeholder="lat"
                    type="text"
                  />
                  <input
                    class="feed__location-input"
                    [ngModel]="manualLng()"
                    (ngModelChange)="manualLng.set($event)"
                    placeholder="lng"
                    type="text"
                  />
                  <button class="btn-apply btn-apply--sm" (click)="applyManualLocation()" type="button">Set</button>
                </div>
              }
            </div>
          </div>

          <div class="feed__count">
            {{ sorted().length }} result{{ sorted().length === 1 ? '' : 's' }}
          </div>
        </header>

        @if (sorted().length === 0) {
          <div class="empty-state">
            <div class="empty-state__icon">∅</div>
            <p>No cars match these criteria.</p>
          </div>
        } @else {
          @if (view.getMode() === 'magazine') {
            <app-magazine-view [cars]="paginatedCars()" />
          } @else {
            <div class="feed__grid">
              @for (car of paginatedCars(); track car.id; let i = $index) {
                <app-listing-card
                  [car]="car"
                  [rank]="(page() - 1) * pageSize() + i + 1"
                  [saved]="garage.has(car.id)"
                  [toggle]="garageToggle(car.id)"
                />
              }
            </div>
          }

          <app-pagination
            [total]="sorted().length"
            [page]="page()"
            [pageSize]="pageSize()"
            (pageChange)="page.set($event)"
            (pageSizeChange)="onPageSizeChange($event)"
          />
        }

        <p class="feed__shortcuts">
          <kbd>/</kbd> search · <kbd>s</kbd> sort · <kbd>c</kbd> clear
        </p>
      </section>
    } @else {
      <section class="feed">
        <p class="feed__count">Loading inventory…</p>
      </section>
    }
  `,
})
export default class Home {
  protected readonly garage = inject(GarageService);
  protected readonly location = inject(LocationService);
  protected readonly view = inject(ViewService);

  // Server-loaded data.
  private readonly loadResult = toSignal(injectLoad<typeof load>());
  protected readonly data = computed<HomeData | null>(() => this.loadResult() ?? null);

  // UI state.
  protected readonly query = signal('');
  protected readonly preset = signal('');
  protected readonly comboboxOpen = signal(false);
  protected readonly sortKey = signal<SortKey>('deal');
  protected readonly sortDir = signal<'asc' | 'desc'>('asc');
  protected readonly page = signal(1);
  protected readonly pageSize = signal(24);
  protected readonly manualLat = signal('50.0875');
  protected readonly manualLng = signal('14.4214');

  protected readonly sortOptions = SORT_OPTIONS;
  protected readonly radiusOptions = RADIUS_OPTIONS;

  /** Presets filtered by the current query (for the combobox dropdown). */
  protected readonly presetMatches = computed(() => {
    const q = this.query().trim().toLowerCase();
    if (!q) return PRESETS;
    return PRESETS.filter((p) => p.label.toLowerCase().includes(q) || p.id.toLowerCase().includes(q));
  });

  /** The filter params derived from UI state. */
  private readonly filter = computed<FilterParams>(() => {
    const coords = this.location.isEnabled() ? this.location.getCoords() : null;
    return {
      q: this.query(),
      preset: this.preset(),
      ...(coords ? { lat: coords.lat, lng: coords.lng, max_dist_km: this.location.getRadiusKm() } : {}),
    };
  });

  /** Filtered + sorted car list. */
  protected readonly filtered = computed(() => {
    const cars = this.data()?.cars ?? [];
    const f = { ...this.filter() };
    if (f.preset === 'saved') f.saved_ids = [...this.garage.ids()];
    return filterCars(cars, f);
  });

  protected readonly sorted = computed(() => sortCars(this.filtered(), this.sortKey(), this.sortDir()));

  /** Paginated slice of the sorted list. */
  protected readonly paginatedCars = computed(() => {
    const start = (this.page() - 1) * this.pageSize();
    return this.sorted().slice(start, start + this.pageSize());
  });

  /** Top deals (used by nothing yet in the grid, kept for parity with feed.ts). */
  protected readonly topDeals = computed(() => {
    const cars = this.data()?.cars ?? [];
    const f = { ...this.filter() };
    if (f.preset === 'saved') f.saved_ids = [...this.garage.ids()];
    const base = filterCars(cars, f);
    return [...base].sort((a, b) => dealScore(a) - dealScore(b)).slice(0, 12);
  });

  constructor() {
    // Keyboard shortcuts: / focuses search, s toggles sort dir, c clears.
    if (typeof window !== 'undefined') {
      window.addEventListener('keydown', this.onKeydown);
    }
    // Reset to page 1 whenever the result count changes (filter/sort change).
    let lastCount = 0;
    effect(() => {
      const count = this.sorted().length;
      if (count !== lastCount) {
        lastCount = count;
        this.page.set(1);
      }
    });
  }

  protected toggleCombobox(): void {
    this.comboboxOpen.update((open) => !open);
  }

  protected onQueryInput(value: string): void {
    this.query.set(value);
    this.preset.set('');
    this.comboboxOpen.set(true);
  }

  protected selectPreset(id: string): void {
    this.preset.set(id);
    this.query.set('');
    this.comboboxOpen.set(false);
  }

  protected clearSearch(): void {
    this.query.set('');
    this.preset.set('');
  }

  protected toggleSortDir(): void {
    this.sortDir.update((d) => (d === 'asc' ? 'desc' : 'asc'));
  }

  protected onPageSizeChange(size: number): void {
    this.pageSize.set(size);
    this.page.set(1);
  }

  protected applyManualLocation(): void {
    const lat = Number(this.manualLat());
    const lng = Number(this.manualLng());
    if (Number.isFinite(lat) && Number.isFinite(lng)) {
      this.location.setManual(lat, lng);
    }
  }

  protected garageToggle(id: string): () => void {
    return () => this.garage.toggle(id);
  }

  private readonly onKeydown = (e: KeyboardEvent): void => {
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
    if (e.key === '/' && !(e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      document.getElementById('feed-search')?.focus();
    } else if (e.key === 's') {
      this.toggleSortDir();
    } else if (e.key === 'c') {
      this.clearSearch();
    }
  };
}
