// Editorial spread of search results. The cover is the top-ranked car — full
// bleed image, masthead, the one fact that decides how it ages. The rest run as
// 2-up editorial blocks. Same data as the grid (feed.sorted()); only the
// presentation changes. Port of SolidStart src/components/MagazineView.tsx.
import { Component, computed, input } from '@angular/core';
import type { Car } from '~/core/types';
import { MagazineCoverComponent } from './magazine-cover.component';
import { MagazineEditorialCardComponent } from './magazine-editorial-card.component';

@Component({
  selector: 'app-magazine-view',
  imports: [MagazineCoverComponent, MagazineEditorialCardComponent],
  template: `
    <section aria-label="Magazine view" class="magazine">
      @if (topCar(); as cover) {
        <app-cover [car]="cover" />
      }
      <div class="magazine__grid">
        @for (car of restCars(); track car.id; let i = $index) {
          <app-editorial-card [car]="car" [rank]="i + 2" />
        }
      </div>
    </section>
  `,
})
export class MagazineViewComponent {
  readonly cars = input.required<Car[]>();

  protected readonly topCar = computed(() => this.cars()[0]);
  protected readonly restCars = computed(() => this.cars().slice(1));
}
