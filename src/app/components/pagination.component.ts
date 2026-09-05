// Universal pager. Works for any list — feed grid, magazine, garage, activity.
// Shows page numbers with ellipsis for large counts, plus a per-page selector.
// Port of SolidStart src/components/Pagination.tsx.
import { Component, computed, input, output } from '@angular/core';

const PAGE_SIZES = [12, 24, 48, 96];

@Component({
  selector: 'app-pagination',
  template: `
    <div class="pagination">
      <div class="pagination__info">
        <span>{{ from() }}–{{ to() }} of {{ total() }}</span>
        <div class="pagination__size">
          <span class="pagination__size-label">per page</span>
          @for (size of pageSizes; track size) {
            <button
              class="pagination__size-btn"
              [class.pagination__size-btn--active]="pageSize() === size"
              (click)="pageSizeChange.emit(size)"
              type="button"
            >
              {{ size }}
            </button>
          }
        </div>
      </div>

      @if (totalPages() > 1) {
        <nav aria-label="Pagination" class="pagination__nav">
          <button
            class="pagination__arrow"
            [disabled]="page() <= 1"
            (click)="pageChange.emit(page() - 1)"
            type="button"
          >
            ‹ Prev
          </button>
          @for (p of pages(); track p) {
            @if (p === '…') {
              <span class="pagination__ellipsis">…</span>
            } @else {
              <button
                class="pagination__page"
                [class.pagination__page--active]="page() === p"
                (click)="pageChange.emit(p)"
                type="button"
              >
                {{ p }}
              </button>
            }
          }
          <button
            class="pagination__arrow"
            [disabled]="page() >= totalPages()"
            (click)="pageChange.emit(page() + 1)"
            type="button"
          >
            Next ›
          </button>
        </nav>
      }
    </div>
  `,
})
export class PaginationComponent {
  readonly total = input.required<number>();
  readonly page = input.required<number>();
  readonly pageSize = input.required<number>();
  readonly pageChange = output<number>();
  readonly pageSizeChange = output<number>();

  protected readonly pageSizes = PAGE_SIZES;

  protected readonly totalPages = computed(() => Math.max(1, Math.ceil(this.total() / this.pageSize())));

  // Build a compact page-number sequence: 1 … 4 5 [6] 7 8 … 25
  protected readonly pages = computed<Array<number | '…'>>(() => {
    const total = this.totalPages();
    const current = this.page();
    const out: Array<number | '…'> = [];

    if (total <= 7) {
      for (let i = 1; i <= total; i++) out.push(i);
      return out;
    }

    // Always show first + last, and a window around the current page.
    out.push(1);
    if (current > 3) out.push('…');

    const start = Math.max(2, current - 1);
    const end = Math.min(total - 1, current + 1);
    for (let i = start; i <= end; i++) out.push(i);

    if (current < total - 2) out.push('…');
    out.push(total);

    return out;
  });

  protected readonly from = computed(() => (this.total() === 0 ? 0 : (this.page() - 1) * this.pageSize() + 1));
  protected readonly to = computed(() => Math.min(this.page() * this.pageSize(), this.total()));
}
