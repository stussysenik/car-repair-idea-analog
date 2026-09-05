// Magazine cover — the top-ranked car as a full-bleap editorial spread.
// Port of SolidStart Cover in src/components/MagazineView.tsx.
import { Component, computed, input, signal } from '@angular/core';
import { getDealRating, marketBadge, nextUrgency, resolveCarImageUrl } from '~/core';
import { fmt } from '~/core/format';
import type { Car } from '~/core/types';
import { ScoreRingComponent } from './score-ring.component';

@Component({
  selector: 'app-cover',
  imports: [ScoreRingComponent],
  template: `
    <a class="magazine__cover" [href]="'/cars/' + car().id">
      <div class="magazine__cover-media">
        @if (src(); as s) {
          @if (!imgError()) {
            <img [alt]="car().make + ' ' + car().model" (error)="imgError.set(true)" [src]="s" />
          } @else {
            <div class="listing-card__placeholder"><span>{{ placeholder() }}</span></div>
          }
        } @else {
          <div class="listing-card__placeholder"><span>{{ placeholder() }}</span></div>
        }
        <div class="magazine__cover-gradient"></div>
        <span class="magazine__cover-rank">★ Cover · #1</span>
        <div class="magazine__cover-body">
          <span class="magazine__cover-kicker">{{ car().make }} · {{ car().year }}</span>
          <h2 class="magazine__cover-title">{{ car().make }} {{ car().model }} {{ car().trim ?? '' }}</h2>
          <p class="magazine__cover-pullquote">{{ pullquote() }}</p>
          <div class="magazine__cover-meta">
            <span class="magazine__cover-price">{{ fmt(car().price_czk) }} Kč</span>
            <span>{{ fmt(car().mileage_km) }} km</span>
            <span>{{ car().fuel }}</span>
            <span>{{ car().transmission }}</span>
            @if (car().location_name) {
              <span>· {{ car().location_name }}</span>
            }
          </div>
          <div class="magazine__cover-tags">
            <span [class]="'tag ' + deal().badge_class">{{ deal().label }}</span>
            <span [class]="'badge ' + badge().cls">{{ badge().label }}</span>
            @if (urgency(); as u) {
              <span [class]="'tag ' + u.cls">Next: {{ u.part }}</span>
            }
            @if (car().timeless) {
              <span class="tag tag--timeless">★ TIMELESS</span>
            }
          </div>
        </div>
      </div>
      <div class="magazine__cover-foot">
        <app-score-ring [score]="car().longevity_score" size="lg" />
        <span class="listing-card__tco">~{{ fmt(car().price_czk + car().avg_annual_repair_czk * 5) }} TCO to 200k</span>
      </div>
    </a>
  `,
})
export class MagazineCoverComponent {
  readonly car = input.required<Car>();
  protected readonly fmt = fmt;
  protected readonly imgError = signal(false);
  protected readonly deal = computed(() => getDealRating(this.car()));
  protected readonly badge = computed(() => marketBadge(this.car().market?.price_vs_market_pct ?? 0));
  protected readonly urgency = computed(() => nextUrgency(this.car().mileage_km, this.car().common_failures ?? []));
  protected readonly pullquote = computed(() => this.car().timeless_note ?? this.deal().summary);
  protected readonly src = computed(() => resolveCarImageUrl(this.car()));
  protected readonly placeholder = computed(() => this.car().make[0] + (this.car().model.split(' ')[0]?.[0] ?? ''));
}
