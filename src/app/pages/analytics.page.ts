// Analytics — overview, percentiles, longevity-by-make, distributions, fuel pivot.
// Port of SolidStart src/routes/analytics.tsx. Data is SQLite-backed (the
// reliable path); the DuckDB pivot is best-effort.
import { Component, computed } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { injectLoad } from '@analogjs/router';
import type { load } from './analytics.server';
import type { AnalyticsData } from './analytics.server';
import type { AnalyticsSummary } from '~/data/database';

@Component({
  selector: 'app-analytics',
  template: `
    <section class="analytics">
      <header class="analytics__header">
        <h1 class="analytics__title">
          Analytics<span class="database__title-dot">.</span>
        </h1>
        <p class="analytics__lead">
          Statistical analysis computed directly on the SQLite database — percentiles, distributions, and pivot tables.
        </p>
      </header>

      @if (summary(); as data) {
        <div class="analytics__section">
          <h2 class="analytics__section-title">Overview</h2>
          <div class="analytics__grid">
            <div class="analytics__stat">
              <span class="analytics__stat-value">{{ data.total_cars }}</span>
              <span class="analytics__stat-label">Total listings</span>
            </div>
            <div class="analytics__stat">
              <span class="analytics__stat-value">{{ data.total_models }}</span>
              <span class="analytics__stat-label">Models documented</span>
            </div>
            <div class="analytics__stat">
              <span class="analytics__stat-value">{{ data.avg_price_czk.toLocaleString() }} Kč</span>
              <span class="analytics__stat-label">Avg price</span>
            </div>
            <div class="analytics__stat">
              <span class="analytics__stat-value">{{ data.avg_longevity }}</span>
              <span class="analytics__stat-label">Avg longevity</span>
            </div>
          </div>
        </div>

        <div class="analytics__section">
          <h2 class="analytics__section-title">Price Percentiles</h2>
          <p class="analytics__section-desc">
            Exact percentiles computed over the full price distribution.
          </p>
          <div class="analytics__percentiles">
            @for (p of percentiles(); track p.label) {
              <div class="analytics__percentile">
                <span class="analytics__percentile-label">{{ p.label }}</span>
                <span class="analytics__percentile-value">{{ p.value.toLocaleString() }} Kč</span>
              </div>
            }
          </div>
        </div>

        <div class="analytics__section">
          <h2 class="analytics__section-title">Longevity by Make</h2>
          <div class="analytics__bar-grid">
            @for (item of data.longevity_by_make; track item.make) {
              <div class="analytics__bar-row">
                <span class="analytics__bar-label">{{ item.make }}</span>
                <div class="analytics__bar-track">
                  <div class="analytics__bar-fill" [style.width.%]="item.avg_longevity"></div>
                </div>
                <span class="analytics__bar-value">{{ item.avg_longevity }}</span>
              </div>
            }
          </div>
        </div>

        <div class="analytics__section">
          <h2 class="analytics__section-title">Fuel Distribution</h2>
          <div class="analytics__chips">
            @for (item of data.fuel_distribution; track item.fuel) {
              <span class="analytics__chip">{{ item.fuel }} <strong>{{ item.count }}</strong></span>
            }
          </div>
        </div>

        <div class="analytics__section">
          <h2 class="analytics__section-title">Transmission Distribution</h2>
          <div class="analytics__chips">
            @for (item of data.transmission_distribution; track item.transmission) {
              <span class="analytics__chip">{{ item.transmission }} <strong>{{ item.count }}</strong></span>
            }
          </div>
        </div>

        <div class="analytics__section">
          <h2 class="analytics__section-title">Listings by Year</h2>
          <div class="analytics__bar-grid">
            @for (item of data.yearly_distribution; track item.year) {
              <div class="analytics__bar-row">
                <span class="analytics__bar-label">{{ item.year }}</span>
                <div class="analytics__bar-track">
                  <div class="analytics__bar-fill analytics__bar-fill--alt" [style.width.%]="(item.count / 20) * 100"></div>
                </div>
                <span class="analytics__bar-value">{{ item.count }}</span>
              </div>
            }
          </div>
        </div>

        @if (pivot() && pivot()!.length > 0) {
          <div class="analytics__section">
            <h2 class="analytics__section-title">Fuel Type by Make (Pivot)</h2>
            <p class="analytics__section-desc">Long-form data pivoted into a wide matrix.</p>
            <div class="analytics__table-wrapper">
              <table class="analytics__table">
                <thead>
                  <tr>
                    <th>Make</th>
                    @for (col of pivotColumns(); track col) {
                      <th>{{ col }}</th>
                    }
                  </tr>
                </thead>
                <tbody>
                  @for (row of pivot(); track row.make) {
                    <tr>
                      <td>{{ row.make }}</td>
                      @for (col of pivotColumns(); track col) {
                        <td>{{ row[col] ?? '—' }}</td>
                      }
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </div>
        }
      }
    </section>
  `,
})
export default class AnalyticsComponent {
  private readonly loadResult = toSignal(injectLoad<typeof load>());

  protected readonly summary = computed<AnalyticsSummary | null>(() => this.loadResult()?.summary ?? null);
  protected readonly pivot = computed<Array<Record<string, unknown>> | null>(
    () => this.loadResult()?.fuelPivot ?? null,
  );

  protected readonly pivotColumns = computed<string[]>(() => {
    const p = this.pivot();
    if (!p || p.length === 0) return [];
    return Object.keys(p[0]).filter((k) => k !== 'make');
  });

  protected readonly percentiles = computed(() => {
    const s = this.summary();
    if (!s) return [];
    const p = s.price_percentiles;
    return [
      { label: 'P25', value: p.p25 },
      { label: 'P50 (median)', value: p.p50 },
      { label: 'P75', value: p.p75 },
      { label: 'P90', value: p.p90 },
    ];
  });
}
