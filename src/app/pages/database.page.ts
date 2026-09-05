// Database — the encyclopedia browser + 3-tier purchase flow
// (browse → tier → checkout → confirmation). Hot deals from active listings.
// Port of SolidStart src/routes/database.tsx. Implemented as a single component
// with inline step views — the purchase flow is local UI state, and splitting it
// into sub-components forces a circular component dependency in Angular.
import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { injectLoad } from '@analogjs/router';
import type { load } from './database.server';
import type { DatabaseData } from './database.server';
import type { DatabaseSummary } from '~/data/database';
import { fmt } from '~/core/format';
import type { Model, EngineSpec } from '~/data/models';
import type { Car } from '~/core/types';
import { GarageService } from '~/app/services/garage.service';
import { ScoreRingComponent } from '~/app/components/score-ring.component';

interface Tier {
  id: string;
  name: string;
  price: string;
  priceNote: string;
  features: string[];
  cta: string;
  highlight?: boolean;
}

const TIERS: Tier[] = [
  {
    id: 'report',
    name: 'Single Report',
    price: '499',
    priceNote: 'per car',
    features: [
      'Full failure timeline to 200k km',
      'Year-by-year cost projection',
      'Atomic mechanical specs',
      'Market price vs. benchmark',
      'Deal rating & buyer leverage',
    ],
    cta: 'Buy report',
  },
  {
    id: 'benchmark',
    name: 'Benchmark',
    price: '2,490',
    priceNote: 'per comparison',
    features: [
      'Everything in Single Report',
      'Side-by-side comparison (up to 5 cars)',
      'Market positioning analysis',
      'TCO scenarios (annual km, fuel price)',
      'Longevity per Kč spent ranking',
      'Exportable PDF summary',
    ],
    cta: 'Buy benchmark',
    highlight: true,
  },
  {
    id: 'full',
    name: 'Full Access',
    price: '9,990',
    priceNote: 'one-time · all cars',
    features: [
      'Unlimited single reports',
      'Unlimited benchmarks',
      'Full catalog: every car we track',
      'New additions included',
      'Priority support',
      'API access (coming soon)',
    ],
    cta: 'Buy full access',
  },
];

type PurchaseStep = 'browse' | 'tier' | 'checkout' | 'confirmation';
type PaymentMethod = 'card' | 'bizum' | 'bank';

function engineLabel(e: EngineSpec): string {
  return `${e.code} ${e.fuel}`;
}

const PAYMENT_METHODS: Array<{ id: PaymentMethod; label: string }> = [
  { id: 'card', label: '💳 Card' },
  { id: 'bizum', label: '📱 Bizum' },
  { id: 'bank', label: '🏦 Bank transfer' },
];

@Component({
  selector: 'app-database',
  imports: [FormsModule, ScoreRingComponent],
  template: `
    @switch (step()) {
      @case ('tier') {
        <div class="tier-select">
          <button class="tier-select__back" (click)="resetFlow()" type="button">← Back to database</button>
          <div class="tier-select__header">
            <h2 class="tier-select__title">
              Choose your intel package
              @if (selectedModel(); as m) {
                <span class="tier-select__car"> — {{ m.make }} {{ m.model }} {{ m.generation ?? '' }}</span>
              }
            </h2>
            <p class="tier-select__desc">
              Every car in our encyclopedia is backed by deterministic mechanical science. Pick the depth you need.
            </p>
          </div>
          <div class="tier-select__grid">
            @for (tier of TIERS; track tier.id) {
              <div class="tier-card" [class.tier-card--highlight]="tier.highlight">
                @if (tier.highlight) {
                  <span class="tier-card__badge">Most popular</span>
                }
                <h3 class="tier-card__name">{{ tier.name }}</h3>
                <div class="tier-card__price">
                  <span class="tier-card__amount">{{ tier.price }}</span>
                  <span class="tier-card__currency">Kč</span>
                  <span class="tier-card__note">{{ tier.priceNote }}</span>
                </div>
                <ul class="tier-card__features">
                  @for (f of tier.features; track f) {
                    <li class="tier-card__feature">✓ {{ f }}</li>
                  }
                </ul>
                <button class="tier-card__cta" [class.tier-card__cta--primary]="tier.highlight"
                        (click)="selectTier(tier)" type="button">{{ tier.cta }}</button>
              </div>
            }
          </div>
          <div class="tier-select__guarantee">
            <span class="tier-select__guarantee-icon">🛡️</span>
            <div>
              <strong>Satisfaction guaranteed</strong>
              <p>If the report doesn't help you make a better decision, we'll refund you within 7 days. No questions asked.</p>
            </div>
          </div>
        </div>
      }

      @case ('checkout') {
        <div class="checkout">
          <button class="checkout__back" (click)="step.set('tier')" type="button">← Back</button>
          <div class="checkout__grid">
            <div class="checkout__form">
              <h2 class="checkout__title">Checkout</h2>
              <div class="checkout__product">
                <div class="checkout__product-name">
                  {{ selTierName() }} — {{ selMake() }} {{ selName() }} {{ selGen() }}
                </div>
                <div class="checkout__product-price">{{ selTierPrice() }} Kč</div>
              </div>
              <div class="checkout__field">
                <label class="checkout__label">Email</label>
                <input class="checkout__input" placeholder="you@example.com" type="email"
                       [ngModel]="email()" (ngModelChange)="email.set($event)" />
              </div>
              <div class="checkout__field">
                <label class="checkout__label">Payment method</label>
                <div class="checkout__methods">
                  @for (m of PAYMENT_METHODS; track m.id) {
                    <button class="checkout__method" [class.checkout__method--active]="paymentMethod() === m.id"
                            (click)="paymentMethod.set(m.id)" type="button">{{ m.label }}</button>
                  }
                </div>
              </div>
              @if (paymentMethod() === 'card') {
                <div class="checkout__field">
                  <label class="checkout__label">Card number</label>
                  <input class="checkout__input" placeholder="4242 4242 4242 4242" type="text" />
                </div>
                <div class="checkout__row">
                  <div class="checkout__field">
                    <label class="checkout__label">Expiry</label>
                    <input class="checkout__input" placeholder="MM/YY" type="text" />
                  </div>
                  <div class="checkout__field">
                    <label class="checkout__label">CVC</label>
                    <input class="checkout__input" placeholder="123" type="text" />
                  </div>
                </div>
              }
              <button class="checkout__submit" (click)="submitOrder()" type="button">Pay {{ selTierPrice() }} Kč</button>
              <p class="checkout__secure">🔒 Demo only — no real charge</p>
            </div>
            <div class="checkout__summary">
              <h3 class="checkout__summary-title">Order summary</h3>
              <div class="checkout__summary-product">
                <div class="checkout__summary-name">{{ selTierName() }}</div>
                <div class="checkout__summary-desc">{{ selMake() }} {{ selName() }} {{ selGen() }} ({{ selYears() }})</div>
              </div>
              <div class="checkout__summary-features">
                @for (f of selTierFeatures(); track f) {
                  <div class="checkout__summary-feature"><span class="checkout__summary-check">✓</span>{{ f }}</div>
                }
              </div>
              <div class="checkout__summary-total">
                <span>Total</span>
                <span class="checkout__summary-amount">{{ selTierPrice() }} Kč</span>
              </div>
            </div>
          </div>
        </div>
      }

      @case ('confirmation') {
        <div class="purchase-confirmation">
          <div class="purchase-confirmation__icon">✓</div>
          <h2 class="purchase-confirmation__title">Order received</h2>
          <p class="purchase-confirmation__desc">
            Your {{ selTierNameLower() }} for
            <strong>{{ selMake() }} {{ selName() }} {{ selGen() }}</strong>
            is being prepared.
          </p>
          <div class="purchase-confirmation__details">
            <div class="purchase-confirmation__row"><span>Product</span><span>{{ selTierName() }}</span></div>
            <div class="purchase-confirmation__row">
              <span>Vehicle</span>
              <span>{{ selMake() }} {{ selName() }} {{ selGen() }} ({{ selYears() }})</span>
            </div>
            <div class="purchase-confirmation__row"><span>Amount</span><span>{{ selTierPrice() }} Kč</span></div>
            <div class="purchase-confirmation__row"><span>Email</span><span>{{ email() || 'you@example.com' }}</span></div>
          </div>
          <p class="purchase-confirmation__note">
            This is a demo. In production, you'll receive the report via email within minutes of payment confirmation.
          </p>
          <button class="btn-apply" (click)="resetFlow()" type="button">Back to database</button>
        </div>
      }

      @default {
        <section class="database">
          <header class="database__hero">
            <div class="database__hero-text">
              <h1 class="database__title">The Database<span class="database__title-dot">.</span></h1>
              <p class="database__lead">
                The complete knowledge encyclopedia of known cars — every failure, every cost, every
                engineering truth. Buy a single report, run a benchmark comparison, or unlock the entire catalog.
              </p>
            </div>
            <div class="database__hero-stats">
              <div class="database__stat">
                <span class="database__stat-value">{{ modelCount() }}</span>
                <span class="database__stat-label">Models indexed</span>
              </div>
              <div class="database__stat">
                <span class="database__stat-value">{{ makes().length }}</span>
                <span class="database__stat-label">Makes</span>
              </div>
              <div class="database__stat">
                <span class="database__stat-value">{{ allCars().length }}</span>
                <span class="database__stat-label">Active listings</span>
              </div>
            </div>
          </header>

          <div class="database__section">
            <h2 class="database__section-title">Pricing</h2>
            <p class="database__section-desc">
              Three tiers of intelligence. All include our deterministic scoring — no black boxes, no ML drift.
            </p>
            <div class="pricing-grid">
              @for (tier of TIERS; track tier.id) {
                <div class="pricing-card" [class.pricing-card--highlight]="tier.highlight">
                  @if (tier.highlight) {
                    <span class="pricing-card__badge">Most popular</span>
                  }
                  <h3 class="pricing-card__name">{{ tier.name }}</h3>
                  <div class="pricing-card__price">
                    <span class="pricing-card__amount">{{ tier.price }}</span>
                    <span class="pricing-card__currency">Kč</span>
                    <span class="pricing-card__note">{{ tier.priceNote }}</span>
                  </div>
                  <ul class="pricing-card__features">
                    @for (f of tier.features; track f) {
                      <li class="pricing-card__feature">✓ {{ f }}</li>
                    }
                  </ul>
                  <button class="pricing-card__cta" [class.pricing-card__cta--primary]="tier.highlight"
                          (click)="buyWithoutModel(tier)" type="button">{{ tier.cta }}</button>
                </div>
              }
            </div>
          </div>

          <div class="database__section">
            <h2 class="database__section-title">Browse the encyclopedia</h2>
            <p class="database__section-desc">
              {{ filteredModels().length }} model{{ filteredModels().length === 1 ? '' : 's' }} documented —
              click any to buy its report or run a benchmark.
            </p>
            <div class="db-filters">
              <input class="db-filters__search" placeholder="Search make or model…" type="text"
                     [ngModel]="query()" (ngModelChange)="query.set($event)" />
              <div class="db-filters__makes">
                <button class="filter-chip" [class.filter-chip--active]="makeFilter() === null"
                        (click)="makeFilter.set(null)" type="button">All</button>
                @for (mk of makes(); track mk) {
                  <button class="filter-chip" [class.filter-chip--active]="makeFilter() === mk"
                          (click)="makeFilter.set(mk)" type="button">{{ mk }}</button>
                }
              </div>
            </div>

            <div class="db-catalog-grid">
              @for (model of filteredModels(); track model.id) {
                <article class="db-catalog-card">
                  @if (model.image_url) {
                    <div class="db-catalog-card__image">
                      <img [alt]="model.make + ' ' + model.model" loading="lazy" [src]="model.image_url!" />
                    </div>
                  }
                  <div class="db-catalog-card__main">
                    <div class="db-catalog-card__name">{{ model.make }} {{ model.model }} {{ model.generation ?? '' }}</div>
                    <div class="db-catalog-card__specs">
                      {{ model.year_start }}–{{ model.year_end ?? 'present' }} · {{ model.body_type ?? '' }} · {{ model.country_of_origin ?? '' }}
                    </div>
                    <div class="db-catalog-card__meta">
                      <span class="tag tag--neutral">{{ model.timing_system }} timing</span>
                      <span class="tag tag--neutral">{{ model.drivetrain }}</span>
                      <span class="tag tag--neutral">{{ model.induction_type }}</span>
                      @if (model.data_confidence === 'high') {
                        <span class="tag tag--success">✓ Verified</span>
                      }
                    </div>
                    <div class="db-catalog-card__specs db-catalog-card__specs--atomic">
                      {{ model.engines.map(fmtEngine).join(' · ') }}
                    </div>
                    <div class="db-catalog-card__issues">
                      @for (issue of model.known_issues.slice(0, 3); track issue.part) {
                        <span class="db-catalog-card__issue-tag" [title]="issue.trigger_km + ' km · ' + issue.cost_czk + ' Kč'">
                          ⚠ {{ issue.part }}
                        </span>
                      }
                      @if (model.known_issues.length > 3) {
                        <span class="db-catalog-card__issue-more">+{{ model.known_issues.length - 3 }} more</span>
                      }
                    </div>
                  </div>
                  <div class="db-catalog-card__side">
                    @if (model.longevity_baseline != null) {
                      <div class="db-catalog-card__price">
                        <app-score-ring [score]="model.longevity_baseline!" size="md" />
                      </div>
                      <div class="db-catalog-card__longevity-label">Longevity baseline</div>
                    }
                    <div class="db-catalog-card__actions">
                      <button class="btn-buy btn-buy--sm" (click)="startPurchase(model, 'report')" type="button">
                        Buy report · 499 Kč
                      </button>
                      <button class="btn-buy btn-buy--sm btn-buy--secondary" (click)="startPurchase(model, 'benchmark')" type="button">
                        Benchmark · 2,490 Kč
                      </button>
                    </div>
                  </div>
                </article>
              }
            </div>
          </div>

          @if (summary(); as s) {
            <div class="database__section">
              <h2 class="database__section-title">Hot Deals — Active Listings</h2>
              <p class="database__section-desc">
                The best bang-for-buck cars currently for sale: under market, high longevity, low upkeep.
              </p>
              <div class="database__deal-grid">
                @for (deal of s.hot_deals; track deal.id) {
                  <a class="database__deal-card" [href]="'/cars/' + deal.id">
                    <div class="database__deal-header">
                      <span class="database__deal-title">{{ deal.make }} {{ deal.model }}</span>
                      <span class="tag tag--snipe">🔥 {{ deal.deal_type.toUpperCase() }}</span>
                    </div>
                    <div class="database__deal-meta">
                      {{ deal.year }} ·
                      <app-score-ring [score]="deal.longevity_score" size="sm" />
                      <span class="database__deal-longevity">{{ deal.longevity_score }}/100</span>
                    </div>
                    <div class="database__deal-price">
                      <span class="database__deal-amount">{{ fmt(deal.price_czk) }} Kč</span>
                      @if (deal.market_pct < 0) {
                        <span class="database__deal-discount">{{ deal.market_pct }}%</span>
                      }
                    </div>
                  </a>
                }
              </div>
            </div>
          }
        </section>
      }
    }
  `,
})
export default class DatabaseComponent {
  protected readonly garage = inject(GarageService);
  private readonly loadResult = toSignal(injectLoad<typeof load>());

  protected readonly fmt = fmt;
  protected readonly fmtEngine = engineLabel;
  protected readonly TIERS = TIERS;
  protected readonly PAYMENT_METHODS = PAYMENT_METHODS;

  // Purchase flow state
  protected readonly step = signal<PurchaseStep>('browse');
  protected readonly selectedModel = signal<Model | null>(null);
  protected readonly selectedTier = signal<Tier | null>(null);
  protected readonly email = signal('');
  protected readonly paymentMethod = signal<PaymentMethod>('card');

  // Browse filters
  protected readonly query = signal('');
  protected readonly makeFilter = signal<string | null>(null);

  protected readonly summary = computed<DatabaseSummary | null>(() => this.loadResult()?.summary ?? null);
  private readonly models = computed<Model[]>(() => this.loadResult()?.models ?? []);
  private readonly modelMakes = computed<string[]>(() => this.loadResult()?.modelMakes ?? []);
  protected readonly modelCount = computed(() => this.loadResult()?.modelCount ?? this.models().length);

  protected readonly allCars = computed<Car[]>(() => this.loadResult()?.cars ?? []);

  protected readonly makes = computed<string[]>(() => {
    const fromModels = this.modelMakes();
    if (fromModels.length > 0) return fromModels;
    return Array.from(new Set(this.allCars().map((c) => c.make))).sort();
  });

  protected readonly filteredModels = computed(() => {
    let list = this.models();
    const make = this.makeFilter();
    if (make) list = list.filter((m) => m.make === make);
    const q = this.query().trim().toLowerCase();
    if (q) {
      list = list.filter(
        (m) => m.make.toLowerCase().includes(q) || m.model.toLowerCase().includes(q) ||
               `${m.make} ${m.model}`.toLowerCase().includes(q),
      );
    }
    return list;
  });

  // ── Derived selected values ──
  protected readonly selMake = computed(() => this.selectedModel()?.make ?? '');
  protected readonly selName = computed(() => this.selectedModel()?.model ?? '');
  protected readonly selGen = computed(() => this.selectedModel()?.generation ?? '');
  protected readonly selYears = computed(() => {
    const m = this.selectedModel();
    if (!m) return '';
    return m.year_end ? `${m.year_start}–${m.year_end}` : `${m.year_start}–present`;
  });
  protected readonly selTierName = computed(() => this.selectedTier()?.name ?? '');
  protected readonly selTierNameLower = computed(() => this.selectedTier()?.name.toLowerCase() ?? '');
  protected readonly selTierPrice = computed(() => this.selectedTier()?.price ?? '');
  protected readonly selTierFeatures = computed(() => this.selectedTier()?.features ?? []);

  protected startPurchase(model: Model, tierId?: string): void {
    this.selectedModel.set(model);
    if (tierId) {
      const tier = TIERS.find((t) => t.id === tierId);
      if (tier) this.selectedTier.set(tier);
    }
    this.step.set('tier');
  }

  protected selectTier(tier: Tier): void {
    this.selectedTier.set(tier);
    this.step.set('checkout');
  }

  protected submitOrder(): void {
    this.step.set('confirmation');
  }

  protected resetFlow(): void {
    this.selectedModel.set(null);
    this.selectedTier.set(null);
    this.step.set('browse');
    this.email.set('');
    this.paymentMethod.set('card');
  }

  protected buyWithoutModel(tier: Tier): void {
    this.selectedModel.set(null);
    this.selectedTier.set(tier);
    this.step.set('checkout');
  }
}
