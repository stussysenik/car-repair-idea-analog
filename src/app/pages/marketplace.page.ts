// Marketplace — hot deals (best deal_score within radius), a full ranked list,
// and nearby shops/dealers with currency + location controls.
// Port of SolidStart src/routes/marketplace.tsx.
import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { injectLoad } from '@analogjs/router';
import type { load } from './marketplace.server';
import type { MarketplaceData } from './marketplace.server';
import { dealScore, getDealRating } from '~/core';
import { convertAndFormat, type Currency } from '~/core/currency';
import { fmt } from '~/core/format';
import { haversineKm } from '~/core/filter';
import type { Car, Shop } from '~/core/types';
import { LocationService } from '~/app/services/location.service';
import { CurrencyService } from '~/app/services/currency.service';
import { ScoreRingComponent } from '~/app/components/score-ring.component';

interface Scored {
  car: Car;
  dist: number | null;
  score: number;
}

const CURRENCIES: Currency[] = ['CZK', 'EUR', 'USD', 'GBP'];
const RADIUS_OPTIONS = [25, 50, 100, 200];
const SHOP_TYPES = ['all', 'dealer', 'repair', 'parts'] as const;
type ShopTypeFilter = (typeof SHOP_TYPES)[number];

const SHOP_TYPE_LABEL: Record<ShopTypeFilter, string> = {
  all: 'All',
  dealer: 'Dealers',
  repair: 'Mechanics',
  parts: 'Parts',
};

@Component({
  selector: 'app-marketplace',
  imports: [FormsModule, NgClass, ScoreRingComponent],
  template: `
    <section class="marketplace">
      <header class="marketplace__hero">
        <div class="marketplace__hero-text">
          <h1 class="marketplace__title">The Marketplace<span class="marketplace__title-dot">.</span></h1>
          <p class="marketplace__lead">
            Buy scientifically. Every listing ranked by mechanical optimization × distance × value.
            Real shops nearby. Real prices in your currency.
          </p>
        </div>
        <div class="marketplace__hero-actions">
          <div class="marketplace__location-panel">
            <div class="marketplace__location-row">
              <button class="filter-chip" [class.filter-chip--active]="location.isEnabled()"
                      (click)="location.toggle()" type="button">
                ◎ {{ location.isEnabled() ? 'Location on' : 'Set location' }}
              </button>
              @if (!location.isEnabled()) {
                <div class="marketplace__manual-loc">
                  <input class="marketplace__loc-input" placeholder="lat" type="text"
                         [ngModel]="manualLat()" (ngModelChange)="manualLat.set($event)" />
                  <input class="marketplace__loc-input" placeholder="lng" type="text"
                         [ngModel]="manualLng()" (ngModelChange)="manualLng.set($event)" />
                  <button class="btn-apply btn-apply--sm" (click)="applyManualLocation()" type="button">Set</button>
                </div>
              }
            </div>
            <div class="marketplace__controls-row">
              <div class="marketplace__radius">
                <span class="marketplace__control-label">Radius</span>
                @for (km of RADIUS_OPTIONS; track km) {
                  <button class="filter-chip filter-chip--sm"
                          [class.filter-chip--active]="location.getRadiusKm() === km"
                          (click)="location.setRadius(km)" type="button">{{ km }} km</button>
                }
              </div>
              <div class="marketplace__currency">
                <span class="marketplace__control-label">Currency</span>
                @for (cur of CURRENCIES; track cur) {
                  <button class="filter-chip filter-chip--sm"
                          [class.filter-chip--active]="currency.getCurrency() === cur"
                          (click)="currency.setCurrency(cur)" type="button">{{ cur }}</button>
                }
              </div>
            </div>
          </div>
        </div>
      </header>

      <div class="marketplace__section">
        <h2 class="marketplace__section-title">
          🔥 Hot Deals Near You
          <span class="marketplace__section-sub">Best mechanical value within {{ location.getRadiusKm() }} km</span>
        </h2>
        @if (!location.isEnabled() || hotDeals().length === 0) {
          <div class="empty-state">
            <div class="empty-state__icon">◎</div>
            <p>Set your location to see nearby deals.</p>
            <p class="empty-state__hint">Use the location button above or enter coordinates manually (lat/lng).</p>
          </div>
        } @else {
          <div class="marketplace__deal-grid">
            @for (item of hotDeals(); track item.car.id) {
              <a class="marketplace__deal-card" [href]="'/cars/' + item.car.id">
                <div class="marketplace__deal-badge-row">
                  <span class="tag" [ngClass]="dealBadge(item.car)">{{ dealLabel(item.car) }}</span>
                  <span class="marketplace__deal-dist">{{ item.dist }} km away</span>
                </div>
                <div class="marketplace__deal-name">
                  {{ item.car.make }} {{ item.car.model }}{{ item.car.trim ? ' ' + item.car.trim : '' }}
                </div>
                <div class="marketplace__deal-specs">
                  {{ item.car.year }} · {{ fmt(item.car.mileage_km) }} km · {{ item.car.fuel }} · {{ item.car.transmission }}
                </div>
                <div class="marketplace__deal-price-row">
                  <span class="marketplace__deal-price">{{ priceDisplay(item.car.price_czk) }}</span>
                  <app-score-ring [score]="item.car.longevity_score" size="sm" />
                </div>
                <div class="marketplace__deal-tco">
                  ~{{ fmt(item.car.avg_annual_repair_czk) }} Kč/yr upkeep
                  @if (item.car.market && item.car.market.price_vs_market_pct < 0) {
                    · {{ Math.abs(item.car.market.price_vs_market_pct) }}% under market
                  }
                </div>
                @if (item.car.source_url) {
                  <span class="marketplace__deal-buy">View source ↗</span>
                }
              </a>
            }
          </div>
        }
      </div>

      <div class="marketplace__section">
        <h2 class="marketplace__section-title">
          All Rankings
          <span class="marketplace__section-sub">Sorted by deal score (price vs market + longevity + repair cost + distance)</span>
        </h2>
        <div class="marketplace__rank-list">
          @for (item of rankedCars(); track item.car.id; let i = $index) {
            <a class="marketplace__rank-row" [href]="'/cars/' + item.car.id">
              <span class="marketplace__rank-num">#{{ i + 1 }}</span>
              <div class="marketplace__rank-main">
                <div class="marketplace__rank-name">
                  {{ item.car.make }} {{ item.car.model }}{{ item.car.trim ? ' ' + item.car.trim : '' }}
                </div>
                <div class="marketplace__rank-specs">
                  {{ item.car.year }} · {{ fmt(item.car.mileage_km) }} km · {{ item.car.fuel }}
                  @if (item.dist !== null) {
                    <span class="marketplace__rank-dist">· {{ item.dist }} km</span>
                  }
                </div>
              </div>
              <div class="marketplace__rank-metrics">
                <span class="tag tag--sm" [ngClass]="dealBadge(item.car)">{{ dealLabel(item.car) }}</span>
                <app-score-ring [score]="item.car.longevity_score" size="sm" />
              </div>
              <div class="marketplace__rank-price">
                <span class="marketplace__rank-amount">{{ priceDisplay(item.car.price_czk) }}</span>
                @if (item.car.market; as m) {
                  <span class="marketplace__rank-market"
                        [class.marketplace__rank-market--good]="m.price_vs_market_pct < 0"
                        [class.marketplace__rank-market--bad]="m.price_vs_market_pct > 5">
                    {{ m.price_vs_market_pct > 0 ? '+' : '' }}{{ m.price_vs_market_pct }}%
                  </span>
                }
              </div>
            </a>
          }
        </div>
      </div>

      <div class="marketplace__section">
        <h2 class="marketplace__section-title">
          📍 Nearby Shops & Dealers
          <span class="marketplace__section-sub">Google Places intelligence</span>
        </h2>
        <div class="marketplace__shop-filters">
          @for (t of SHOP_TYPES; track t) {
            <button class="filter-chip" [class.filter-chip--active]="shopTypeFilter() === t"
                    (click)="shopTypeFilter.set(t)" type="button">{{ SHOP_TYPE_LABEL[t] }}</button>
          }
        </div>
        @if (!location.isEnabled() || filteredShops().length === 0) {
          <div class="empty-state"><p>Set your location to find nearby shops.</p></div>
        } @else {
          <div class="marketplace__shop-grid">
            @for (s of filteredShops(); track s.id) {
              <article class="marketplace__shop-card">
                <div class="marketplace__shop-media">
                  <img [alt]="s.name" loading="lazy" [src]="shopPhoto(s)" />
                  <span class="marketplace__shop-type tag tag--sm tag--neutral">
                    {{ s.type === 'dealer' ? 'Dealer' : s.type === 'parts' ? 'Parts' : 'Repair' }}
                  </span>
                </div>
                <div class="marketplace__shop-body">
                  <h4 class="marketplace__shop-name">{{ s.name }}</h4>
                  <div class="marketplace__shop-meta">
                    @if (s.rating != null) {
                      <span class="marketplace__shop-rating">★ {{ s.rating.toFixed(1) }}
                        @if (s.rating_count) { ({{ s.rating_count }}) }</span>
                    }
                    @if (s._distance_km < posInf) {
                      <span class="marketplace__shop-dist">{{ s._distance_km.toFixed(1) }} km</span>
                    }
                    @if (s.open_now === true) {
                      <span class="tag tag--sm tag--success">● Open</span>
                    }
                    @if (s.open_now === false) {
                      <span class="tag tag--sm tag--neutral">Closed</span>
                    }
                  </div>
                  @if (s.address) {
                    <div class="marketplace__shop-address">📍 {{ s.address }}</div>
                  }
                  @if (s.brand_specialties?.length) {
                    <div class="marketplace__shop-brands">
                      @for (b of s.brand_specialties!.slice(0, 4); track b) {
                        <span class="tag tag--sm tag--neutral">{{ b }}</span>
                      }
                    </div>
                  }
                  <div class="marketplace__shop-actions">
                    @if (s.phone) {
                      <a class="btn-shop btn-shop--sm" [href]="phoneHref(s.phone)">📞 Call</a>
                    }
                    @if (s.directions_url || s.maps_url) {
                      <a class="btn-shop btn-shop--sm btn-shop--primary"
                         [href]="s.directions_url || s.maps_url || '#'"
                         target="_blank" rel="noreferrer">Directions ↗</a>
                    }
                  </div>
                </div>
              </article>
            }
          </div>
        }
      </div>
    </section>
  `,
})
export default class MarketplaceComponent {
  protected readonly location = inject(LocationService);
  protected readonly currency = inject(CurrencyService);
  private readonly loadResult = toSignal(injectLoad<typeof load>());

  protected readonly fmt = fmt;
  protected readonly Math = Math;
  protected readonly CURRENCIES = CURRENCIES;
  protected readonly RADIUS_OPTIONS = RADIUS_OPTIONS;
  protected readonly SHOP_TYPES = SHOP_TYPES;
  protected readonly SHOP_TYPE_LABEL = SHOP_TYPE_LABEL;

  protected readonly manualLat = signal('50.0875');
  protected readonly manualLng = signal('14.4214');
  protected readonly shopTypeFilter = signal<ShopTypeFilter>('all');

  private readonly cars = computed<Car[]>(() => this.loadResult()?.cars ?? []);
  private readonly shops = computed<Shop[]>(() => this.loadResult()?.shops ?? []);

  private readonly scored = computed<Scored[]>(() => {
    const coords = this.location.getCoords();
    return this.cars().map((car) => {
      let dist: number | null = null;
      if (coords && car.lat != null && car.lng != null) {
        dist = Math.round(haversineKm(coords.lat, coords.lng, car.lat, car.lng) * 10) / 10;
      }
      return {
        car,
        dist,
        score: dealScore({ ...car, _distance_km: dist ?? undefined }),
      };
    });
  });

  protected readonly hotDeals = computed(() =>
    this.scored()
      .filter((x) => x.dist !== null && x.dist! <= this.location.getRadiusKm())
      .sort((a, b) => a.score - b.score)
      .slice(0, 12),
  );

  protected readonly rankedCars = computed(() => [...this.scored()].sort((a, b) => a.score - b.score).slice(0, 30));

  protected readonly filteredShops = computed(() => {
    const type = this.shopTypeFilter();
    const all = this.shops();
    if (type === 'all') return all;
    return all.filter((s) => s.type === type);
  });

  protected applyManualLocation(): void {
    const lat = Number(this.manualLat());
    const lng = Number(this.manualLng());
    if (Number.isFinite(lat) && Number.isFinite(lng)) this.location.setManual(lat, lng);
  }

  protected priceDisplay(czk: number): string {
    const cur = this.currency.getCurrency();
    return cur === 'CZK' ? `${fmt(czk)} Kč` : convertAndFormat(czk, cur);
  }

  protected dealLabel(car: Car): string {
    return getDealRating(car).label;
  }

  protected dealBadge(car: Car): string {
    return getDealRating(car).badge_class;
  }

  /** `Infinity` is not a template-global in Angular — expose it for comparisons. */
  protected readonly posInf = Infinity;

  /** Build a `tel:` href with whitespace stripped (regex literals break the template parser). */
  protected phoneHref(phone: string): string {
    return 'tel:' + phone.replace(/\s+/g, '');
  }

  protected shopPhoto(s: Shop): string {
    const ref = s.photo_ref ? encodeURIComponent(s.photo_ref) : 'fallback';
    return `/api/shops/photo?ref=${ref}&name=${encodeURIComponent(s.name)}&type=${s.type}`;
  }
}
