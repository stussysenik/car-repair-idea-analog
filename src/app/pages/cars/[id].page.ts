// Car detail — hero gallery, atomic specs, cost projection (annual-km input),
// repair table, nearby shops, similar cars, prev/next nav, "Buy report" link.
// Port of SolidStart src/routes/cars/[id].tsx.
import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { injectLoad } from '@analogjs/router';
import type { load } from './[id].server';
import type { CarDetailData } from './[id].server';
import {
  getAtomicProperties,
  getDealRating,
  projectToTarget,
  resolveCarImageUrl,
  similarCars,
} from '~/core';
import { fmt, marketBadge, nextUrgency, scoreColor, timeAgo } from '~/core/format';
import type { Car, Shop } from '~/core/types';
import { GarageService } from '~/app/services/garage.service';
import { ScoreRingComponent } from '~/app/components/score-ring.component';

@Component({
  selector: 'app-car-detail',
  imports: [FormsModule, NgClass, ScoreRingComponent],
  template: `
    @if (car(); as c) {
      <div class="detail-breadcrumb">
        <a class="detail-breadcrumb__link" href="/">← Feed</a>
        <span>/</span>
        <span>{{ c.make }}</span>
        <span>/</span>
        <span class="detail-breadcrumb__current">{{ c.model }}</span>
      </div>

      <div class="detail-hero surface mb-6">
        <div class="detail-hero__media">
          @if (imgs().length > 0) {
            <img [alt]="c.make + ' ' + c.model" [src]="imgs()[activeImg()]" />
          } @else {
            <div class="detail-hero__placeholder">{{ c.make[0] }}{{ c.model[0] }}</div>
          }
          <span class="detail-hero__rank-badge">♥ {{ c.longevity_score }}</span>
        </div>
        @if (imgs().length > 1) {
          <div class="detail-media__rail">
            @for (src of imgs(); track src; let i = $index) {
              <button class="detail-media__thumb" [class.detail-media__thumb--active]="activeImg() === i"
                      (click)="activeImg.set(i)" type="button">
                <img alt="" [src]="src" />
              </button>
            }
          </div>
        }
      </div>

      <div class="detail-grid">
        <div class="detail-col detail-col--main">
          <div>
            <h1 class="detail__title">{{ c.make }} {{ c.model }} {{ c.trim ?? '' }}</h1>
            <p class="detail__specs">
              {{ c.year }} · {{ fmt(c.mileage_km) }} km · {{ c.fuel }} · {{ c.transmission }}
              @if (c.location_name) { · {{ c.location_name }} }
            </p>
            <div class="detail__badges">
              <span class="tag" [ngClass]="dealBadge()">{{ dealLabel() }}</span>
              <span class="badge" [ngClass]="marketBadgeCls()">{{ marketBadgeLabel() }}</span>
              @if (urgency(); as u) {
                <span class="tag" [ngClass]="u.cls">Next: {{ u.part }} @ {{ fmt(u.trigger_km) }}</span>
              }
              @if (c.timeless) {
                <span class="tag tag--timeless">★ TIMELESS</span>
              }
              @if (c.freshness_status === 'fresh') {
                <span class="tag tag--success">● fresh</span>
              }
            </div>
            <p class="detail__summary">{{ dealSummary() }}</p>
          </div>

          <div class="detail-stats">
            <div class="detail-stat">
              <div class="detail-stat__label">Price</div>
              <div class="detail-stat__value">{{ fmt(c.price_czk) }} Kč</div>
            </div>
            <div class="detail-stat">
              <div class="detail-stat__label">Longevity</div>
              <div class="detail-stat__value" [style.color]="scoreColor(c.longevity_score)">{{ c.longevity_score }}/100</div>
            </div>
            <div class="detail-stat">
              <div class="detail-stat__label">Repair/yr</div>
              <div class="detail-stat__value">{{ fmt(c.avg_annual_repair_czk) }} Kč</div>
            </div>
            <div class="detail-stat">
              <div class="detail-stat__label">TCO to 200k</div>
              <div class="detail-stat__value">{{ fmt(tco()) }} Kč</div>
            </div>
            <div class="detail-stat">
              <div class="detail-stat__label">Market avg</div>
              <div class="detail-stat__value">{{ c.market ? fmt(c.market.avg_price_czk) + ' Kč' : '—' }}</div>
            </div>
            <div class="detail-stat">
              <div class="detail-stat__label">Listings</div>
              <div class="detail-stat__value">{{ c.market ? c.market.total_listings : '—' }}</div>
            </div>
          </div>

          <div class="deal-action-panel">
            <div class="deal-action-panel__grid">
              <div class="deal-action-card">
                <div class="deal-action-card__title mb-2">Source</div>
                <p class="deal-action-card__text">{{ c.source_name ?? 'Curated listing' }}</p>
                <p class="deal-action-card__meta">Seen {{ timeAgo(c.last_seen_at) }}</p>
                @if (c.source_url) {
                  <a class="btn-source mt-3" [href]="c.source_url" target="_blank" rel="noreferrer">Open source ↗</a>
                }
              </div>
              <div class="deal-action-card deal-action-card--leverage">
                <div class="deal-action-card__title mb-2">Buyer leverage</div>
                <ul class="leverage-list">
                  @if (c.market; as m) {
                    <li>· {{ Math.abs(m.price_vs_market_pct) }}% {{ m.price_vs_market_pct < 0 ? 'below' : 'above' }} market</li>
                  } @else {
                    <li>· Market data unavailable</li>
                  }
                  <li>· {{ atomic().timing }} · {{ atomic().induction }}</li>
                  <li>· DIY accessibility {{ atomic().diy_score }}/10 · simplicity {{ atomic().simplicity_score }}/10</li>
                  <li>· {{ c.common_failures.length }} common failure{{ c.common_failures.length === 1 ? '' : 's' }} documented</li>
                </ul>
                <button class="btn-apply mt-3" (click)="garage.toggle(c.id)" type="button">
                  {{ isSaved() ? '★ Saved' : '☆ Save pick' }}
                </button>
                <a class="btn-buy mt-2" [href]="'/database?buy=' + c.id">Buy full report · 499 Kč</a>
              </div>
            </div>
          </div>
        </div>

        <div class="detail-col detail-col--side">
          <div class="surface p-5">
            <h3 class="chapter__title">Atomic specs</h3>
            <div class="atomic-grid mt-4">
              <div class="atomic-item"><span class="atomic-item__label">Engine</span><span class="atomic-item__value">{{ atomic().engine }}</span></div>
              <div class="atomic-item"><span class="atomic-item__label">Valvetrain</span><span class="atomic-item__value">{{ atomic().timing }}</span></div>
              <div class="atomic-item"><span class="atomic-item__label">Induction</span><span class="atomic-item__value">{{ atomic().induction }}</span></div>
              <div class="atomic-item"><span class="atomic-item__label">Drivetrain</span><span class="atomic-item__value">{{ atomic().drivetrain }}</span></div>
              <div class="atomic-item"><span class="atomic-item__label">Transmission</span><span class="atomic-item__value">{{ atomic().transmission }}</span></div>
              <div class="atomic-item"><span class="atomic-item__label">DIY score</span><span class="atomic-item__value">{{ atomic().diy_score }}/10</span></div>
              <div class="atomic-item"><span class="atomic-item__label">Simplicity</span><span class="atomic-item__value">{{ atomic().simplicity_score }}/10</span></div>
              <div class="atomic-item"><span class="atomic-item__label">Fewest parts</span><span class="atomic-item__value">{{ atomic().is_fewest_parts ? 'Yes' : 'No' }}</span></div>
            </div>
          </div>

          <div class="surface p-5">
            <h3 class="chapter__title">Cost projection to 200,000 km</h3>
            <div class="projection-controls">
              <label class="projection-controls__label" for="annual-km">Annual km</label>
              <input class="annual-km-input" id="annual-km" type="number" step="1000"
                     [ngModel]="annualKm()" (ngModelChange)="onAnnualKm($event)" />
              @if (proj(); as p) {
                <span class="projection-controls__summary">
                  {{ fmt(p.total_remaining_czk) }} Kč remaining · {{ p.years_to_target }} yrs
                </span>
              }
            </div>
            @if (proj(); as p) {
              <div class="timeline">
                @for (yr of p.by_year; track yr.year) {
                  <div class="timeline__item" [ngClass]="yearClass(yr.year_total_czk)">
                    <div class="timeline__year">Year {{ yr.year }} · {{ fmt(yr.year_total_czk) }} Kč</div>
                    <ul class="timeline__list">
                      @for (it of yr.items; track it.part + it.year) {
                        <li class="timeline__list-item">
                          <span class="timeline__list-item-part">{{ it.part }}</span>
                          <span class="timeline__list-item-cost">{{ fmt(it.cost_czk) }} Kč</span>
                        </li>
                      }
                    </ul>
                  </div>
                }
              </div>
            }
          </div>
        </div>
      </div>

      <section class="chapter">
        <h3 class="chapter__title">Common failures</h3>
        <div class="db-table-container">
          <table class="repair-table">
            <thead>
              <tr>
                <th>Part</th><th>Category</th><th>Trigger</th><th>Cost</th><th>Labor</th><th>Difficulty</th><th>Trend</th>
              </tr>
            </thead>
            <tbody>
              @for (f of c.common_failures; track f.part) {
                <tr>
                  <td class="repair-table__part">{{ f.part }}</td>
                  <td class="repair-table__muted">{{ f.category }}</td>
                  <td class="repair-table__trigger">{{ fmt(f.trigger_km) }} km</td>
                  <td class="repair-table__cost">{{ fmt(f.cost_czk) }} Kč</td>
                  <td class="repair-table__labor">{{ f.labor_hours ?? '—' }} h</td>
                  <td><span class="tag tag--neutral">{{ f.difficulty ?? 'shop' }}</span></td>
                  <td class="repair-table__muted">{{ f.cost_trend ?? '—' }}</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </section>

      @if (c.lat != null && c.lng != null) {
        <section class="chapter">
          <h3 class="chapter__title">Nearby Repair & Dealer Intelligence</h3>
          <p class="chapter__desc">Google Places network within 30 km with verified reviews, live hours, and 1-click navigation.</p>
          <div class="shop-filter-bar">
            <button class="filter-chip" [class.filter-chip--active]="shopType() === 'all' && !brandOnly()"
                    (click)="setShopType('all'); brandOnly.set(false)" type="button">All ({{ shops().length }})</button>
            <button class="filter-chip" [class.filter-chip--active]="brandOnly()"
                    (click)="toggleBrandOnly()" type="button">★ {{ c.make }} Specialists</button>
            <button class="filter-chip" [class.filter-chip--active]="shopType() === 'repair'"
                    (click)="setShopType('repair'); brandOnly.set(false)" type="button">Mechanics & Diagnostics</button>
            <button class="filter-chip" [class.filter-chip--active]="shopType() === 'dealer'"
                    (click)="setShopType('dealer'); brandOnly.set(false)" type="button">Certified Dealers</button>
            <button class="filter-chip" [class.filter-chip--active]="shopType() === 'parts'"
                    (click)="setShopType('parts'); brandOnly.set(false)" type="button">Auto Parts & Supplies</button>
          </div>
          @if (filteredShops().length === 0) {
            <div class="empty-state">
              <p>No shops found matching the selected filter.</p>
              <p class="empty-state__hint">Try selecting "All" or toggling off the make specialist filter.</p>
            </div>
          } @else {
            <div class="shop-grid">
              @for (s of filteredShops(); track s.id) {
                <article class="shop-card">
                  <div class="shop-card__media">
                    <img [alt]="s.name" loading="lazy" [src]="shopPhoto(s)" />
                    <div class="shop-card__badge-bar">
                      <span class="tag tag--neutral">{{ shopTypeLabel(s.type) }}</span>
                      @if (isBrandSpecialist(s)) {
                        <span class="tag tag--specialist">★ {{ c.make }} Specialist</span>
                      }
                    </div>
                  </div>
                  <div class="shop-card__body">
                    <div class="shop-card__title-row">
                      <h4 class="shop-card__name">{{ s.name }}</h4>
                      @if (s.rating != null) {
                        <span class="shop-card__rating">
                          ★ {{ s.rating.toFixed(1) }}
                          @if (s.rating_count) {
                            <span class="shop-card__rating-count">({{ s.rating_count }})</span>
                          }
                        </span>
                      }
                    </div>
                    <div class="shop-card__meta">
                      @if (s.open_now === true) {
                        <span class="tag tag--success">● Open now</span>
                      }
                      @if (s.open_now === false) {
                        <span class="tag tag--neutral">Closed</span>
                      }
                      @if (s._distance_km < posInf) {
                        <span>· {{ s._distance_km.toFixed(1) }} km away</span>
                      }
                    </div>
                    @if (s.address) {
                      <div class="shop-card__address"><span>📍 {{ s.address }}</span></div>
                    }
                    @if (s.reviews?.length) {
                      <div class="shop-card__review">
                        "{{ s.reviews![0]!.text.slice(0, 140) }}{{ s.reviews![0]!.text.length > 140 ? '…' : '' }}"
                        <span class="shop-card__review-author">— {{ s.reviews![0]!.author_name }} ({{ s.reviews![0]!.relative_time_description }})</span>
                      </div>
                    }
                    @if (s.services?.length) {
                      <div class="shop-card__services">
                        @for (srv of s.services!.slice(0, 3); track srv) {
                          <span class="tag tag--sm tag--neutral">{{ srv }}</span>
                        }
                      </div>
                    }
                    <div class="shop-card__actions">
                      @if (s.phone) {
                        <a class="btn-shop" [href]="phoneHref(s.phone)">📞 Call</a>
                      }
                      @if (s.website) {
                        <a class="btn-shop" [href]="s.website" target="_blank" rel="noreferrer">Website ↗</a>
                      }
                      <a class="btn-shop btn-shop--primary"
                         [href]="s.directions_url || s.maps_url || '#'"
                         target="_blank" rel="noreferrer">Directions ↗</a>
                    </div>
                  </div>
                </article>
              }
            </div>
          }
        </section>
      }

      <section class="chapter">
        <h3 class="chapter__title">Similar cars</h3>
        <div class="feed-grid">
          @for (s of similar(); track s.car.id) {
            <a class="feed-card" [href]="'/cars/' + s.car.id">
              <div class="feed-card__image">
                @if (sImg(s.car); as src) {
                  <img alt="" loading="lazy" [src]="src" />
                } @else {
                  <div class="feed-card__img-placeholder">{{ s.car.make[0] }}{{ s.car.model[0] }}</div>
                }
                <span class="feed-card__score-ring">
                  <app-score-ring [score]="s.car.longevity_score" size="sm" />
                </span>
              </div>
              <div class="feed-card__body">
                <div class="similar-card__title">{{ s.car.make }} {{ s.car.model }}</div>
                <div class="feed-card__meta">{{ s.car.year }} · {{ fmt(s.car.mileage_km) }} km · {{ s.match_pct }}% match</div>
                <div class="feed-card__tags mt-1">
                  <span class="tag" [ngClass]="similarBadge(s.car)">{{ similarLabel(s.car) }}</span>
                  <span class="tag tag--sm tag--neutral">{{ s.price_diff > 0 ? '+' : '' }}{{ fmt(s.price_diff) }}</span>
                </div>
              </div>
            </a>
          }
        </div>
      </section>

      <section class="detail-browse-nav">
        <h3 class="chapter__title mb-3">Keep browsing</h3>
        <div class="browse-jump-grid">
          @if (related().prev; as prev) {
            <a class="btn-browse-nav" [href]="'/cars/' + prev.id">
              <span class="btn-browse-nav__arrow">←</span>
              <span class="btn-browse-nav__label">{{ prev.make }} {{ prev.model }}</span>
            </a>
          }
          @if (related().next; as next) {
            <a class="btn-browse-nav" [href]="'/cars/' + next.id">
              <span class="btn-browse-nav__label">{{ next.make }} {{ next.model }}</span>
              <span class="btn-browse-nav__arrow">→</span>
            </a>
          }
        </div>
      </section>
    } @else {
      <div class="empty-state">
        <div class="empty-state__icon">∅</div>
        <p>Car not found.</p>
        <a class="btn-apply" href="/">Back to feed</a>
      </div>
    }
  `,
})
export default class CarDetailComponent {
  protected readonly garage = inject(GarageService);
  private readonly loadResult = toSignal(injectLoad<typeof load>());

  protected readonly fmt = fmt;
  protected readonly Math = Math;
  protected readonly scoreColor = scoreColor;
  protected readonly timeAgo = timeAgo;

  protected readonly annualKm = signal(15000);
  protected readonly activeImg = signal(0);
  protected readonly shopType = signal<string>('all');
  protected readonly brandOnly = signal(false);

  private readonly data = computed<CarDetailData | null>(() => this.loadResult() ?? null);

  protected readonly car = computed<Car | undefined>(() => this.data()?.car);

  // The page server returns the matched car plus the full catalog (for
  // prev/next + similar) and the geo-filtered nearby shops.
  private readonly catalog = computed<Car[]>(() => this.data()?.catalog ?? []);
  protected readonly shops = computed<Shop[]>(() => this.data()?.shops ?? []);

  protected readonly imgs = computed<string[]>(() => {
    const c = this.car();
    if (!c) return [];
    const list: string[] = [];
    if (c.media?.length) {
      for (const m of c.media) {
        if (m.status === 'blocked') continue;
        list.push(m.media_url.startsWith('/assets/cars/') && m.media_url.endsWith('.jpg')
          ? m.media_url.replace(/\.jpg$/, '.svg') : m.media_url);
      }
    }
    if (list.length === 0) {
      const fallback = resolveCarImageUrl(c);
      if (fallback) list.push(fallback);
    }
    return list;
  });

  protected readonly proj = computed(() => {
    const c = this.car();
    if (!c) return null;
    return projectToTarget(c, this.annualKm(), 200000);
  });

  protected readonly tco = computed(() => {
    const c = this.car();
    if (!c) return 0;
    return c.price_czk + (this.proj()?.total_remaining_czk ?? 0);
  });

  protected readonly similar = computed(() => {
    const c = this.car();
    if (!c) return [];
    return similarCars(this.catalog(), c.id, 4);
  });

  protected readonly related = computed(() => {
    const all = this.catalog();
    const c = this.car();
    if (!c) return { prev: null as Car | null, next: null as Car | null };
    const idx = all.findIndex((x) => x.id === c.id);
    if (idx < 0) return { prev: null, next: null };
    return { prev: all[idx - 1] ?? null, next: all[idx + 1] ?? null };
  });

  protected readonly atomic = computed(() => getAtomicProperties(this.car()!));

  protected readonly urgency = computed(() => {
    const c = this.car();
    if (!c) return null;
    return nextUrgency(c.mileage_km, c.common_failures);
  });

  protected readonly filteredShops = computed(() => {
    const type = this.shopType();
    const brand = this.brandOnly();
    const c = this.car();
    let list = this.shops();
    if (type !== 'all') list = list.filter((s) => s.type === type);
    if (brand && c) list = list.filter((s) => s.brand_specialties?.some((b) => b.toLowerCase() === c.make.toLowerCase()));
    return list;
  });

  protected isSaved(): boolean {
    const c = this.car();
    return !!c && this.garage.has(c.id);
  }

  protected onAnnualKm(value: number | string): void {
    const n = Number(value);
    this.annualKm.set(Number.isFinite(n) && n > 0 ? n : 15000);
  }

  protected setShopType(t: string): void {
    this.shopType.set(t);
  }

  /** Arrow functions break the Angular template parser — extract to a method. */
  protected toggleBrandOnly(): void {
    this.brandOnly.update((b) => !b);
  }

  protected yearClass(total: number): string {
    if (total > 30000) return 'timeline__item--danger';
    if (total > 15000) return 'timeline__item--warning';
    return 'timeline__item--success';
  }

  protected dealLabel(): string {
    return getDealRating(this.car()!).label;
  }
  protected dealBadge(): string {
    return getDealRating(this.car()!).badge_class;
  }
  protected dealSummary(): string {
    return getDealRating(this.car()!).summary;
  }
  protected marketBadgeCls(): string {
    return marketBadge(this.car()!.market?.price_vs_market_pct ?? 0).cls;
  }
  protected marketBadgeLabel(): string {
    return marketBadge(this.car()!.market?.price_vs_market_pct ?? 0).label;
  }

  protected similarLabel(car: Car): string {
    return getDealRating(car).label;
  }
  protected similarBadge(car: Car): string {
    return getDealRating(car).badge_class;
  }

  protected sImg(car: Car): string | null {
    return resolveCarImageUrl(car);
  }

  protected shopTypeLabel(type: string): string {
    return type === 'dealer' ? 'Dealer' : type === 'parts' ? 'Parts' : 'Repair';
  }

  protected isBrandSpecialist(s: Shop): boolean {
    const c = this.car();
    if (!c) return false;
    return !!s.brand_specialties?.some((b) => b.toLowerCase() === c.make.toLowerCase());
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
