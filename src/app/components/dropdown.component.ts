// Lightweight accessible dropdown — replaces the Solid-only Ark UI
// Combobox/Select. A trigger button opens an absolutely-positioned listbox;
// clicking an item selects and closes, Escape closes, Tab moves focus. Used for
// the feed's preset combobox and sort select. No external dependency.
import { Component, computed, input, output, signal } from '@angular/core';

export interface DropdownItem<T> {
  value: T;
  label: string;
}

@Component({
  selector: 'app-dropdown',
  template: `
    <div class="dropdown" [class.dropdown--open]="open()">
      <button
        class="dropdown__trigger"
        [attr.aria-expanded]="open()"
        [attr.aria-haspopup]="'listbox'"
        (click)="toggle()"
        type="button"
      >
        <span class="dropdown__value">{{ display() }}</span>
        <span class="dropdown__caret">▾</span>
      </button>

      @if (open()) {
        <div class="dropdown__positioner" role="listbox" [attr.aria-label]="ariaLabel()">
          @for (item of items(); track item.value) {
            <button
              class="dropdown__item"
              [class.dropdown__item--active]="item.value === value()"
              [id]="'opt-' + item.value"
              role="option"
              [attr.aria-selected]="item.value === value()"
              (click)="select(item)"
              type="button"
            >
              {{ item.label }}
            </button>
          }
        </div>
      }
    </div>
  `,
})
export class DropdownComponent<T extends string = string> {
  readonly items = input.required<DropdownItem<T>[]>();
  readonly value = input<T | null>(null);
  readonly ariaLabel = input<string>('');
  /** Shown in the trigger when no value is selected. */
  readonly placeholder = input<string>('Select…');

  readonly valueChange = output<T>();

  readonly open = signal(false);

  protected readonly display = computed(() => {
    const v = this.value();
    if (v == null) return this.placeholder();
    return this.items().find((i) => i.value === v)?.label ?? this.placeholder();
  });

  toggle(): void {
    this.open.update((v) => !v);
  }

  close(): void {
    this.open.set(false);
  }

  protected select(item: DropdownItem<T>): void {
    this.valueChange.emit(item.value);
    this.open.set(false);
  }
}
