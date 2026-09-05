// Activity — the user's garage diary. Resolves saved garage entries against the
// catalog and renders a timeline of "added" + "verdict" events.
// Port of SolidStart src/routes/activity.tsx.
import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { injectLoad } from '@analogjs/router';
import type { load } from './activity.server';
import type { ActivityData } from './activity.server';
import { findCar, resolveCarImageUrl } from '~/core';
import { timeAgo } from '~/core/format';
import type { Car } from '~/core/types';
import { GarageService, type GarageEntry } from '~/app/services/garage.service';

type EventKind = 'added' | 'verdict';

interface ActivityEvent {
  kind: EventKind;
  carId: string;
  at: string;
  status?: string;
  recommended?: boolean;
}

function buildEvents(entries: GarageEntry[]): ActivityEvent[] {
  const events: ActivityEvent[] = [];
  for (const e of entries) {
    events.push({ kind: 'added', carId: e.car_id, at: e.added_at, status: e.status });
    if (e.verdict) {
      events.push({
        kind: 'verdict',
        carId: e.car_id,
        at: e.verdict.logged_at,
        recommended: e.verdict.would_recommend,
      });
    }
  }
  return events.sort((a, b) => (a.at < b.at ? 1 : -1));
}

@Component({
  selector: 'app-activity',
  template: `
    <section class="activity">
      <header class="activity__header">
        <div class="activity__title-block">
          <h1 class="activity__title">Activity</h1>
          <p class="activity__lead">Your garage diary — what you tracked and what you learned.</p>
        </div>
      </header>

      @if (withCars().length === 0) {
        <div class="empty-state">
          <div class="empty-state__icon">◷</div>
          <p>No activity yet.</p>
          <p class="empty-state__hint">Add a car to your garage and log a verdict to start your diary.</p>
        </div>
      } @else {
        <ol class="activity__timeline">
          @for (item of withCars(); track item.ev.carId + item.ev.at) {
            <li class="activity-item">
              <div class="activity-item__marker"></div>
              <a class="activity-item__media" [href]="'/cars/' + item.car.id">
                @if (imageSrc(item.car); as src) {
                  <img [alt]="item.car.make + ' ' + item.car.model" loading="lazy" [src]="src"
                       (error)="imgErrorFor(item.car.id).set(true)" />
                } @else {
                  <div class="activity-item__placeholder">
                    <span>{{ item.car.make[0] }}{{ item.car.model[0] }}</span>
                  </div>
                }
              </a>
              <div class="activity-item__body">
                <a class="activity-item__title" [href]="'/cars/' + item.car.id">
                  {{ item.car.make }} {{ item.car.model }}
                </a>
                <span class="activity-item__message">{{ message(item.ev) }}</span>
                <span class="activity-item__time">{{ timeAgo(item.ev.at) }}</span>
              </div>
            </li>
          }
        </ol>
      }
    </section>
  `,
})
export default class ActivityComponent {
  private readonly garage = inject(GarageService);
  private readonly loadResult = toSignal(injectLoad<typeof load>());

  protected readonly timeAgo = timeAgo;
  private readonly imgErrors = new Map<string, ReturnType<typeof signal<boolean>>>();

  private readonly cars = computed<Car[]>(() => this.loadResult()?.cars ?? []);

  private readonly events = computed<ActivityEvent[]>(() => buildEvents(this.garage.entries()));

  protected readonly withCars = computed(() => {
    const all = this.cars();
    return this.events()
      .map((ev) => ({ ev, car: findCar(all, ev.carId) }))
      .filter((x): x is { ev: ActivityEvent; car: Car } => !!x.car);
  });

  protected imgErrorFor(id: string): ReturnType<typeof signal<boolean>> {
    let s = this.imgErrors.get(id);
    if (!s) {
      s = signal(false);
      this.imgErrors.set(id, s);
    }
    return s;
  }

  protected imageSrc(car: Car): string | null {
    // Skip if this image previously errored.
    const id = car.id;
    const err = this.imgErrors.get(id);
    if (err?.()) return null;
    return resolveCarImageUrl(car);
  }

  protected message(ev: ActivityEvent): string {
    if (ev.kind === 'added') {
      const status = ev.status === 'owned' ? 'owned' : ev.status === 'wanted' ? 'wanted' : 'sold';
      return `Added to garage · ${status}`;
    }
    return ev.recommended ? 'Logged a verdict · would recommend' : "Logged a verdict · wouldn't recommend";
  }
}
