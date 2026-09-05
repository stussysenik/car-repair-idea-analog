// Image-forward listing card. The photograph is the product — everything else
// is restrained context layered over a bottom gradient. No chrome, no decoration:
// make/model, price, longevity, and the one fact that decides how a car ages.
// Port of SolidStart src/components/ListingCard.tsx.
import { Component, computed, inject, input, signal } from '@angular/core';
import { getAtomicProperties, getDealRating, resolveCarImageUrl } from '~/core';
import { fmt } from '~/core/format';
import type { Car } from '~/core/types';
import { LocationService } from '~/app/services/location.service';
import { ScoreRingComponent } from './score-ring.component';

@Component({
  selector: 'app-listing-card',
  imports: [ScoreRingComponent],
  template: `
    <div class="listing-card">
      <a class="listing-card__media" [href]="'/cars/' + car().id">
        @if (img(); as src) {
          @if (!imgError()) {
            <img [alt]="car().make + ' ' + car().model" loading="lazy" (error)="imgError.set(true)" [src]="src" />
          } @else {
            <div class="listing-card__placeholder"><span>{{ placeholder() }}</span></div>
          }
        } @else {
          <div class="listing-card__placeholder"><span>{{ placeholder() }}</span></div>
        }

        <div class="listing-card__badge-row">
          <span class="listing-card__rank">#{{ rank() }}</span>
          <span
            class="listing-card__availability"
            [class.listing-card__availability--available]="car().available_now"
            [class.listing-card__availability--catalog]="!car().available_now"
          >
            {{ car().available_now ? 'Available to buy' : 'Catalog' }}
          </span>
        </div>

        <button
          class="listing-card__pick"
          [class.listing-card__pick--active]="saved()"
          [attr.aria-label]="saved() ? 'Remove from garage' : 'Save to garage'"
          (click)="onToggle($event)"
          type="button"
        >
          {{ saved() ? '★' : '☆' }}
        </button>
      </a>

      <div class="listing-card__body">
        <div class="listing-card__top">
          <h2 class="listing-card__title">{{ car().make }} {{ car().model }}</h2>
          <span class="listing-card__specs">
            @if (car().trim) {
              {{ car().trim }} ·
            }
            {{ car().year }} · {{ fmt(car().mileage_km) }} km
          </span>
        </div>

        <div class="listing-card__price-row">
          <span class="listing-card__price">{{ fmt(car().price_czk) }} Kč</span>
          <span class="listing-card__repair">~{{ fmt(car().avg_annual_repair_czk) }} Kč/yr</span>
        </div>

        <p class="listing-card__summary">{{ car().timeless_note ?? deal().summary }}</p>

        <div class="listing-card__tags">
          <span [class]="'tag ' + deal().badge_class">{{ deal().label }}</span>
          @if (car().timeless) {
            <span class="tag tag--timeless">★ TIMELESS</span>
          }
          @if (locActive() && car()._distance_km !== undefined) {
            <span class="tag tag--neutral">{{ car()._distance_km }} km</span>
          }
        </div>
      </div>

      <div class="listing-card__foot">
        <app-score-ring [score]="car().longevity_score" size="md" />
        <span class="listing-card__tco">~{{ fmt(car().price_czk + car().avg_annual_repair_czk * 5) }} TCO to 200k</span>
      </div>

      <a class="listing-card__buy" [href]="'/database?buy=' + car().id">Buy report · 499 Kč</a>
    </div>
  `,
})
export class ListingCardComponent {
  private readonly location = inject(LocationService);

  readonly car = input.required<Car>();
  readonly rank = input.required<number>();
  readonly saved = input.required<boolean>();
  readonly toggle = input<(() => void) | null>(null);

  protected readonly fmt = fmt;
  protected readonly deal = computed(() => getDealRating(this.car()));
  protected readonly atomic = computed(() => getAtomicProperties(this.car()));
  protected readonly img = computed(() => resolveCarImageUrl(this.car()));
  protected readonly imgError = signal(false);
  protected readonly locActive = () => this.location.isEnabled();
  protected readonly placeholder = computed(() => this.car().make[0] + (this.car().model[0] ?? ''));

  protected onToggle(e: Event): void {
    e.preventDefault();
    e.stopPropagation();
    this.toggle?.();
  }
}
