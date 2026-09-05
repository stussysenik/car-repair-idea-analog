// Lightweight SVG graph network — no external deps. Renders nodes as circles
// with edges as lines, color-coded by group. Clickable for drill-down.
// Layout is pre-computed by the caller (force-directed or grid).
// Port of SolidStart src/components/GraphNetwork.tsx.
import { Component, computed, input, output, signal } from '@angular/core';

export type GraphNodeGroup = 'make' | 'category' | 'repair' | 'shop';

export interface GraphNode {
  id: string;
  label: string;
  group: GraphNodeGroup;
  x: number;
  y: number;
}

export interface GraphEdge {
  source: string;
  target: string;
  label?: string;
}

const GROUP_COLORS: Record<GraphNodeGroup, string> = {
  make: 'var(--accent)',
  category: 'var(--warning)',
  repair: 'var(--danger)',
  shop: 'var(--success)',
};

const GROUP_LABELS: Record<GraphNodeGroup, string> = {
  make: 'Make',
  category: 'Repair Category',
  repair: 'Common Failure',
  shop: 'Service',
};

@Component({
  selector: 'app-graph-network',
  template: `
    <div class="graph-network">
      <svg [attr.viewBox]="viewBox()" class="graph-network__svg">
        @for (edge of visibleEdges(); track edge.source + '-' + edge.target) {
          @const src = nodeMap()[edge.source];
          @const tgt = nodeMap()[edge.target];
          @if (src && tgt) {
            <line
              class="graph-network__edge"
              [class.graph-network__edge--active]="hovered() === edge.source || hovered() === edge.target"
              stroke="var(--border-strong)"
              [attr.stroke-width]="(hovered() === edge.source || hovered() === edge.target) ? 2 : 1"
              [attr.stroke-opacity]="(hovered() === edge.source || hovered() === edge.target) ? 0.8 : 0.3"
              [attr.x1]="src.x"
              [attr.y1]="src.y"
              [attr.x2]="tgt.x"
              [attr.y2]="tgt.y"
            />
          }
        }

        @for (node of nodes(); track node.id) {
          <g
            class="graph-network__node"
            [class.graph-network__node--active]="hovered() === node.id"
            (mouseenter)="hovered.set(node.id)"
            (mouseleave)="hovered.set(null)"
            (click)="onNodeClick(node)"
            style="cursor: pointer;"
          >
            <circle
              [attr.cx]="node.x"
              [attr.cy]="node.y"
              [attr.fill]="GROUP_COLORS[node.group]"
              [attr.fill-opacity]="hovered() === node.id ? 1 : 0.8"
              [attr.r]="hovered() === node.id ? 12 : 9"
              stroke="var(--surface)"
              stroke-width="2"
            />
            <text
              [attr.x]="node.x"
              [attr.y]="node.y + 22"
              text-anchor="middle"
              fill="var(--text-secondary)"
              font-size="10"
              font-family="var(--font-mono)"
            >
              {{ node.label.length > 14 ? (node.label | slice:0:13) + '…' : node.label }}
            </text>
          </g>
        }
      </svg>

      <div class="graph-network__legend">
        @for (entry of legendEntries(); track entry.group) {
          <span class="graph-network__legend-item">
            <span class="graph-network__legend-dot" [style.background]="GROUP_COLORS[entry.group]" />
            {{ entry.label }}
          </span>
        }
      </div>
    </div>
  `,
})
export class GraphNetworkComponent {
  readonly nodes = input.required<GraphNode[]>();
  readonly edges = input.required<GraphEdge[]>();
  readonly width = input<number>(600);
  readonly height = input<number>(400);
  readonly nodeClick = output<GraphNode>();

  protected readonly hovered = signal<string | null>(null);
  protected readonly GROUP_COLORS = GROUP_COLORS;

  protected readonly viewBox = computed(() => `0 0 ${this.width()} ${this.height()}`);

  protected readonly nodeMap = computed(() => {
    const m = new Map<string, GraphNode>();
    for (const n of this.nodes()) m.set(n.id, n);
    return m;
  });

  protected readonly visibleEdges = computed(() => {
    const map = this.nodeMap();
    return this.edges().filter((e) => map.has(e.source) && map.has(e.target));
  });

  protected readonly legendEntries = computed(() =>
    (Object.entries(GROUP_LABELS) as Array<[GraphNodeGroup, string]>).map(([group, label]) => ({ group, label })),
  );

  protected onNodeClick(node: GraphNode): void {
    this.nodeClick.emit(node);
  }
}
