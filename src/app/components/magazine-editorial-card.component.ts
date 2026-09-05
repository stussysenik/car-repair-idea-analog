// 2-up editorial block in the magazine view. Port of SolidStart EditorialCard
// in src/components/MagazineView.tsx.
import { Component, computed, input, signal } from '@angular/core';
import { getDealRating, marketBadge, nextUrgency, resolveCarImageUrl } from '~/core';
import { fmt } from '~/core/format';
import type { Car } from '~/core/types';
import { ScoreRingComponent } from './score-ring.component';

@Component({
  selector: 'app-editorial-card',
  imports: [ScoreRingComponent],
  template: `
    <a class="magazine__card" [href]="'/cars/' + car().id">
      <div class="magazine__card-media">
        @if (src(); as s) {
          @if (!imgError()) {
            <img [alt]="car().make + ' ' + car().model" loading="lazy" (error)="imgError.set(true)" [src]="s" />
          } @else {
            <div class="listing-card__placeholder"><span>{{ placeholder() }}</span></div>
          }
        } @else {
          <div class="listing-card__placeholder"><span>{{ placeholder() }}</span></div>
        }
        <span class="magazine__card-rank">#{{ rank() }}</span>
      </div>
      <div class="magazine__card-body">
        <h3 class="magazine__card-title">{{ car().make }} {{ car().model }} {{ car().trim ?? '' }}</h3>
        <p class="magazine__card-pullquote">{{ pullquote() }}</p>
        <div class="magazine__card-specs">
          {{ car().year }} · {{ fmt(car().mileage_km) }} km · {{ car().fuel }} · {{ car().transmission }}
        </div>
        <div class="magazine__card-price-row">
          <span class="magazine__card-price">{{ fmt(car().price_czk) }} Kč</span>
          <span class="magazine__card-repair">{{ fmt(car().avg_annual_repair_czk) }} Kč/yr</span>
        </div>
        <div class="magazine__card-tags">
          <span [class]="'tag ' + deal().badge_class">{{ deal().label }}</span>
          <span [class]="'badge ' + badge().cls">{{ badge().label }}</span>
          @if (urgency(); as u) {
            <span [class]="'tag ' + u.cls">Next: {{ u.part }}</span>
          }
          <app-score-ring [score]="car().longevity_score" size="sm" />
        </div>
      </div>
    </a>
  `,
})
export class MagazineEditorialCardComponent {
  readonly car = input.required<Car>();
  readonly rank = input.required<number>();
  protected readonly fmt = fmt;
  protected readonly imgError = signal(false);
  protected readonly deal = computed(() => getDealRating(this.car()));
  protected readonly badge = computed(() => marketBadge(this.car().market?.price_vs_market_pct ?? 0));
  protected readonly urgency = computed(() => nextUrgency(this.car().mileage_km, this.car().common_failures ?? []));
  protected readonly pullquote = computed(() => this.car().timeless_note ?? this.deal().summary);
  protected readonly src = computed(() => resolveCarImageUrl(this.car()));
  protected readonly placeholder = computed(() => this.car().make[0] + (this.car().model.split(' ')[0]?.[0] ?? ''));
}
