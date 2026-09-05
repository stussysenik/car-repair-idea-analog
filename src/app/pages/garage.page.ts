// Garage — the user's saved cars with per-car status tabs and an owner-verdict
// form (would recommend / real annual cost / note). localStorage-driven;
// this page resolves the catalog so saved entries can be enriched.
// Port of SolidStart src/routes/garage.tsx.
import { Component, computed, inject, input, output, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { injectLoad } from '@analogjs/router';
import type { load } from './garage.server';
import type { GarageData } from './garage.server';
import { findCar, resolveCarImageUrl } from '~/core';
import { fmt } from '~/core/format';
import type { Car } from '~/core/types';
import { GarageService, type GarageEntry, type GarageStatus } from '~/app/services/garage.service';
import { ScoreRingComponent } from '~/app/components/score-ring.component';

const STATUS_LABELS: Record<GarageStatus, string> = {
  wanted: 'Wanted',
  owned: 'Owned',
  sold: 'Sold',
};

@Component({
  selector: 'app-verdict-form',
  imports: [FormsModule],
  template: `
    <form class="verdict-form" (ngSubmit)="save.emit()">
      <div class="verdict-form__row">
        <span class="verdict-form__label">Would you recommend it?</span>
        <div class="verdict-form__rec">
          <button class="rec-btn" [class.rec-btn--active]="rec()" (click)="recChange.emit(true)" type="button">✓ Yes</button>
          <button class="rec-btn" [class.rec-btn--active]="!rec()" (click)="recChange.emit(false)" type="button">✗ No</button>
        </div>
      </div>
      <label class="verdict-form__field">
        <span class="verdict-form__label">Real annual cost (Kč/yr)</span>
        <input class="verdict-form__input" inputmode="numeric" [ngModel]="cost()" (ngModelChange)="costChange.emit($event)"
               placeholder="What it actually cost you per year…" type="text" />
      </label>
      <label class="verdict-form__field">
        <span class="verdict-form__label">Note</span>
        <textarea class="verdict-form__input verdict-form__textarea" [ngModel]="note()" (ngModelChange)="noteChange.emit($event)"
                  placeholder="What broke, what surprised you, what you'd tell a buyer…"></textarea>
      </label>
      <div class="verdict-form__actions">
        <button class="btn-ghost btn-ghost--sm" (click)="cancel.emit()" type="button">Cancel</button>
        <button class="btn-apply btn-apply--sm" type="submit">Save verdict</button>
      </div>
    </form>
  `,
})
export class VerdictFormComponent {
  readonly rec = input.required<boolean>();
  readonly cost = input.required<string>();
  readonly note = input.required<string>();
  readonly recChange = output<boolean>();
  readonly costChange = output<string>();
  readonly noteChange = output<string>();
  readonly save = output<void>();
  readonly cancel = output<void>();
}

@Component({
  selector: 'app-garage',
  imports: [FormsModule, NgClass, ScoreRingComponent, VerdictFormComponent],
  template: `
    <section class="garage">
      <header class="garage__header">
        <div class="garage__title-block">
          <h1 class="garage__title">Garage</h1>
          <p class="garage__lead">The cars you've lived with — and the truth about keeping them alive.</p>
        </div>
        <div class="garage__count">{{ garage.count() }} car{{ garage.count() === 1 ? '' : 's' }}</div>
      </header>

      @if (garageCars().length === 0) {
        <div class="empty-state">
          <div class="empty-state__icon">⌂</div>
          <p>Your garage is empty.</p>
          <p class="empty-state__hint">
            Hit <span class="tag tag--neutral">☆</span> on any listing to start tracking it.
          </p>
        </div>
      } @else {
        <div class="garage__grid">
          @for (item of garageCars(); track item.entry.car_id) {
            <article class="garage-card">
              <a class="garage-card__media" [href]="'/cars/' + item.car.id">
                @if (imgSrc(item.car); as src) {
                  <img [alt]="item.car.make + ' ' + item.car.model" loading="lazy"
                       (error)="imgErrorFor(item.car.id).set(true)" [src]="src" />
                } @else {
                  <div class="listing-card__placeholder">
                    <span>{{ item.car.make[0] }}{{ item.car.model[0] }}</span>
                  </div>
                }
                <span class="tag garage-card__status" [ngClass]="'garage-card__status--' + item.entry.status">
                  {{ STATUS_LABELS[item.entry.status] }}
                </span>
                <div class="garage-card__body">
                  <h3 class="garage-card__title">{{ item.car.make }} {{ item.car.model }}</h3>
                  <div class="garage-card__specs">
                    {{ item.car.year }} · {{ fmt(item.car.mileage_km) }} km · {{ item.car.transmission }}
                  </div>
                  <div class="garage-card__price-row">
                    <span class="listing-card__price">{{ fmt(item.car.price_czk) }} Kč</span>
                    <app-score-ring [score]="item.car.longevity_score" size="sm" />
                  </div>
                </div>
              </a>

              <div class="garage-card__verdict">
                @if (item.entry.verdict; as v) {
                  <div class="verdict">
                    <span class="verdict__badge"
                          [class.verdict__badge--yes]="v.would_recommend"
                          [class.verdict__badge--no]="!v.would_recommend">
                      {{ v.would_recommend ? 'Would recommend' : "Wouldn't recommend" }}
                    </span>
                    @if (v.annual_cost_czk) {
                      <span class="verdict__cost">{{ fmt(v.annual_cost_czk) }} Kč/yr real</span>
                    }
                    @if (v.note) {
                      <p class="verdict__note">{{ v.note }}</p>
                    }
                    <button class="btn-ghost btn-ghost--sm" (click)="startEdit(item.entry)" type="button">Edit verdict</button>
                  </div>
                } @else if (editingId() === item.car.id) {
                  <app-verdict-form
                    [cost]="editCost()"
                    [note]="editNote()"
                    [rec]="editRec()"
                    (recChange)="editRec.set($event)"
                    (costChange)="editCost.set($event)"
                    (noteChange)="editNote.set($event)"
                    (save)="saveVerdict(item.car.id)"
                    (cancel)="cancelEdit()"
                  />
                } @else {
                  <button class="btn-ghost btn-ghost--sm" (click)="startEdit(item.entry)" type="button">Log owner verdict</button>
                }
              </div>

              <div class="garage-card__actions">
                <div class="garage-card__status-tabs">
                  @for (s of statuses; track s) {
                    <button
                      class="status-tab"
                      [class.status-tab--active]="item.entry.status === s"
                      (click)="garage.setStatus(item.car.id, s)"
                      type="button"
                    >
                      {{ STATUS_LABELS[s] }}
                    </button>
                  }
                </div>
                <button class="btn-ghost btn-ghost--danger btn-ghost--sm" (click)="garage.remove(item.car.id)" type="button">
                  Remove
                </button>
              </div>
            </article>
          }
        </div>
      }
    </section>
  `,
})
export default class GarageComponent {
  protected readonly garage = inject(GarageService);
  private readonly loadResult = toSignal(injectLoad<typeof load>());

  protected readonly fmt = fmt;
  protected readonly STATUS_LABELS = STATUS_LABELS;
  protected readonly statuses: GarageStatus[] = ['wanted', 'owned', 'sold'];

  private readonly imgErrors = new Map<string, ReturnType<typeof signal<boolean>>>();
  protected readonly editingId = signal<string | null>(null);
  protected readonly editRec = signal(true);
  protected readonly editCost = signal('');
  protected readonly editNote = signal('');

  private readonly cars = computed<Car[]>(() => this.loadResult()?.cars ?? []);

  protected readonly garageCars = computed(() => {
    const all = this.cars();
    return this.garage
      .entries()
      .map((entry) => ({ entry, car: findCar(all, entry.car_id) }))
      .filter((x): x is { entry: GarageEntry; car: Car } => !!x.car);
  });

  protected imgSrc(car: Car): string | null {
    const err = this.imgErrors.get(car.id);
    if (err?.()) return null;
    return resolveCarImageUrl(car);
  }

  protected imgErrorFor(id: string): ReturnType<typeof signal<boolean>> {
    let s = this.imgErrors.get(id);
    if (!s) {
      s = signal(false);
      this.imgErrors.set(id, s);
    }
    return s;
  }

  protected startEdit(entry: GarageEntry): void {
    this.editingId.set(entry.car_id);
    this.editRec.set(entry.verdict?.would_recommend ?? true);
    this.editCost.set(entry.verdict?.annual_cost_czk?.toString() ?? '');
    this.editNote.set(entry.verdict?.note ?? '');
  }

  protected cancelEdit(): void {
    this.editingId.set(null);
  }

  protected saveVerdict(id: string): void {
    this.garage.setVerdict(id, {
      would_recommend: this.editRec(),
      annual_cost_czk: this.editCost() ? Number(this.editCost()) : null,
      note: this.editNote().trim(),
    });
    this.editingId.set(null);
  }
}
