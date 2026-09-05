// Longevity score rendered as an SVG ring. The SVG markup is generated
// deterministically by the core (scoreRingInner) and injected via innerHTML.
// Port of SolidStart src/components/ScoreRing.tsx.
import { Component, computed, inject, input } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { scoreRingInner } from '~/core';

@Component({
  selector: 'app-score-ring',
  template: `<span [class]="cls()" [innerHTML]="markup()"></span>`,
})
export class ScoreRingComponent {
  private readonly sanitizer = inject(DomSanitizer);

  readonly score = input.required<number>();
  readonly size = input<'sm' | 'md' | 'lg'>('md');

  protected readonly cls = computed(() =>
    this.size() === 'sm'
      ? 'score-ring score-ring--sm'
      : this.size() === 'lg'
        ? 'score-ring score-ring--lg'
        : 'score-ring',
  );

  protected readonly markup = computed<SafeHtml>(() =>
    this.sanitizer.bypassSecurityTrustHtml(scoreRingInner(this.score())),
  );
}
