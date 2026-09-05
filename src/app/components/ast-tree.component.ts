// AST-style tree graph visualization. Renders a deterministic derivation tree
// with expand/collapse, counts, and depth-based indentation. Each node is
// clickable for drill-down. Pure CSS tree — no external deps.
// Port of SolidStart src/components/ASTTree.tsx.
import { Component, input, output, signal } from '@angular/core';

export interface TreeNode {
  id: string;
  label: string;
  count?: number;
  children?: TreeNode[];
  highlight?: boolean;
}

@Component({
  selector: 'app-ast-tree',
  template: `
    <div class="ast-tree">
      <app-ast-row [node]="data()" [depth]="0" [root]="true" (nodeClick)="nodeClick.emit($event)" />
    </div>
  `,
})
export class ASTTreeComponent {
  readonly data = input.required<TreeNode>();
  readonly nodeClick = output<TreeNode>();
}

@Component({
  selector: 'app-ast-row',
  template: `
    <div class="ast-tree__row-wrap">
      <div
        class="ast-tree__row ast-tree__row--clickable"
        [class.ast-tree__row--root]="root()"
        [class.ast-tree__row--branch]="hasChildren() && !root()"
        [class.ast-tree__row--leaf]="!hasChildren()"
        [class.ast-tree__row--highlight]="node().highlight"
        [style.padding-left.px]="depth() * 18 + 8"
        (click)="onClick($event)"
      >
        @if (hasChildren()) {
          <button
            class="ast-tree__toggle"
            [class.ast-tree__toggle--open]="open()"
            [attr.aria-label]="open() ? 'Collapse' : 'Expand'"
            (click)="onToggle($event)"
            type="button"
          >
            ▸
          </button>
        } @else {
          <span class="ast-tree__spacer"></span>
        }
        <span class="ast-tree__icon">{{ icon() }}</span>
        <span class="ast-tree__label">{{ node().label }}</span>
        @if (node().count != null) {
          <span class="ast-tree__count">{{ node().count }}</span>
        }
      </div>

      @if (open() && hasChildren()) {
        @for (child of node().children; track child.id) {
          <app-ast-row [node]="child" [depth]="depth() + 1" (nodeClick)="nodeClick.emit($event)" />
        }
      }
    </div>
  `,
})
export class ASTRowComponent {
  readonly node = input.required<TreeNode>();
  readonly depth = input<number>(0);
  readonly root = input<boolean>(false);
  readonly nodeClick = output<TreeNode>();

  protected open = signal(true);

  protected hasChildren(): boolean {
    return (this.node().children?.length ?? 0) > 0;
  }

  protected icon(): string {
    if (this.root()) return '⌂';
    return this.hasChildren() ? '▣' : '·';
  }

  protected onClick(e: Event): void {
    e.stopPropagation();
    if (this.hasChildren()) this.open.update((v) => !v);
    this.nodeClick.emit(this.node());
  }

  protected onToggle(e: Event): void {
    e.stopPropagation();
    this.open.update((v) => !v);
  }
}
