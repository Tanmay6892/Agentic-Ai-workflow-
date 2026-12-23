// Zadex helm layer. Behaviour: @spartan-ng/brain or Angular CDK.
import { Chart } from '@tanstack/angular-charts';
import { barY, defineChart, lineY, type ChartTheme } from '@tanstack/charts';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { NgScrollbar, provideScrollbarOptions } from 'ngx-scrollbar';
import { Component, DestroyRef, Directive, ElementRef, computed, inject, input, model, signal, viewChild } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { phosphorCaretLeft, phosphorCaretRight, phosphorCopy, phosphorCheck } from '@ng-icons/phosphor-icons/regular';
import { EmblaCarouselDirective } from 'embla-carousel-angular';


import { BrnSeparator } from '@spartan-ng/brain/separator';

@Directive({ selector: '[hlmItem]', host: { class: 'zdx-item' } }) export class HlmItem {}
@Directive({ selector: '[hlmItemMedia]', host: { class: 'zdx-item-media' } }) export class HlmItemMedia {}
@Directive({ selector: '[hlmItemContent]', host: { class: 'zdx-item-content' } }) export class HlmItemContent {}
@Directive({ selector: '[hlmItemTitle]', host: { class: 'zdx-item-title' } }) export class HlmItemTitle {}
@Directive({ selector: '[hlmItemDescription]', host: { class: 'zdx-item-description' } }) export class HlmItemDescription {}
@Directive({ selector: '[hlmItemActions]', host: { class: 'zdx-item-actions' } }) export class HlmItemActions {}
@Directive({ selector: 'kbd[hlmKbd]', host: { class: 'zdx-kbd' } }) export class HlmKbd {}
@Directive({ selector: '[hlmSeparator]', hostDirectives: [{ directive: BrnSeparator, inputs: ['orientation', 'decorative'] }], host: { class: 'zdx-separator' } }) export class HlmSeparator {}
@Directive({ selector: 'ng-scrollbar[hlmScrollArea]', providers: [provideScrollbarOptions({ visibility: 'hover' })], host: { class: 'zdx-scroll-area', tabindex: '0', role: 'region' } })
export class HlmScrollArea {}

@Component({ selector: 'hlm-aspect-ratio', host: { class: 'zdx-ratio', '[style.aspect-ratio]': 'ratio()' }, template: '<ng-content />' })
export class HlmAspectRatio { readonly ratio = input(16 / 9); }

@Component({
  selector: 'hlm-carousel',
  imports: [EmblaCarouselDirective, NgIcon],
  providers: [provideIcons({ phosphorCaretLeft, phosphorCaretRight })],
  host: { class: 'zdx-carousel', role: 'region', 'aria-roledescription': 'carousel', '[attr.aria-label]': 'label()', '(keydown.arrowLeft)': 'go(-1)', '(keydown.arrowRight)': 'go(1)' },
  template: `<div class="zdx-carousel-viewport" emblaCarousel #e="emblaCarousel" [subscribeToEvents]="['init', 'select']" (emblaChange)="sync()"><div class="zdx-carousel-track">@for (s of slides(); track s) {<div class="zdx-carousel-slide" role="group" aria-roledescription="slide">{{ s }}</div>}</div></div>
    <div class="zdx-carousel-controls"><button type="button" class="zdx-calendar-nav" aria-label="Previous slide" [disabled]="index() === 0" (click)="go(-1)"><ng-icon name="phosphorCaretLeft" /></button>
    <span aria-live="polite">Slide {{ index() + 1 }} of {{ slides().length }}</span>
    <button type="button" class="zdx-calendar-nav" aria-label="Next slide" [disabled]="index() === slides().length - 1" (click)="go(1)"><ng-icon name="phosphorCaretRight" /></button></div>`,
})
export class HlmCarousel {
  readonly slides = input<string[]>([]); readonly label = input('Carousel'); readonly index = signal(0);
  private readonly embla = viewChild.required<EmblaCarouselDirective>('e');
  sync() { this.index.set(this.embla().emblaApi?.selectedScrollSnap() ?? 0); }
  go(n: number) { const api = this.embla().emblaApi; if (n < 0) api?.scrollPrev(); else api?.scrollNext(); this.sync(); }
}

export interface ChartDatum { label: string; value: number; }
/** Spartan pattern: TanStack Charts renders, this theme supplies the tokens. */
export const HLM_CHART_THEME = {
  foreground: 'var(--color-text-default)',
  muted: 'var(--color-text-subtle)',
  grid: 'var(--color-border-strong)',
  background: 'transparent',
  palette: ['var(--color-background-action-strong)', 'var(--color-background-success-strong)', 'var(--color-background-warning-strong)', 'var(--color-background-danger-strong)', 'var(--color-background-neutral-strong)'],
} satisfies ChartTheme;
@Directive({ selector: 'tanstack-chart[hlmChart]', host: { class: 'zdx-chart' } }) export class HlmChartStyle {}

/** Ready-made single-series bar or line chart, with a data table for screen readers. */
@Component({
  selector: 'hlm-chart',
  imports: [Chart, HlmChartStyle],
  host: { class: 'zdx-chart' },
  template: `<tanstack-chart hlmChart [options]="options()" />
    <div class="zdx-sr"><table><caption>{{ label() }}</caption><tbody>@for (p of data(); track p.label) {<tr><th scope="row">{{ p.label }}</th><td>{{ p.value }}</td></tr>}</tbody></table></div>`,
})
export class HlmChart {
  readonly data = input<ChartDatum[]>([]); readonly type = input<'bar' | 'line'>('bar'); readonly label = input('Chart');
  readonly options = computed(() => {
    const data = this.data();
    const x = (d: ChartDatum) => d.label, y = (d: ChartDatum) => d.value;
    const scales = { x: { scale: () => scaleBand<string>().paddingInner(0.3).paddingOuter(0.15) }, y: { scale: scaleLinear, grid: true } };
    const theme = HLM_CHART_THEME;
    const definition = this.type() === 'bar'
      ? defineChart({ marks: [barY(data, { x, y })], scales, theme }, { tooltip })
      : defineChart({ marks: [lineY(data, { x, y })], scales, theme }, { tooltip });
    return { definition, ariaLabel: this.label(), height: 200 };
  });
}

@Directive({ selector: '[hlmCodeBlockHeader]', host: { class: 'zdx-code-header' } }) export class HlmCodeBlockHeader {}
@Directive({ selector: '[hlmCodeBlockTitle]', host: { class: 'zdx-code-title' } }) export class HlmCodeBlockTitle {}
@Directive({ selector: '[hlmCodeBlockActions]', host: { class: 'zdx-code-actions' } }) export class HlmCodeBlockActions {}
@Directive({ selector: '[hlmCodeBlockFooter]', host: { class: 'zdx-code-footer' } }) export class HlmCodeBlockFooter {}

@Component({
  selector: 'hlm-code-block-copy-button',
  imports: [NgIcon],
  providers: [provideIcons({ phosphorCopy, phosphorCheck })],
  host: { class: 'zdx-contents' },
  template: `<button type="button" class="zdx-calendar-nav" [attr.aria-label]="copied() ? 'Copied' : 'Copy code'" (click)="copy()"><ng-icon [name]="copied() ? 'phosphorCheck' : 'phosphorCopy'" /></button><span class="zdx-sr" role="status">{{ copied() ? 'Code copied' : '' }}</span>`,
})
export class HlmCodeBlockCopyButton {
  readonly code = input(''); readonly copied = signal(false);
  copy() { navigator.clipboard?.writeText(this.code()).then(() => { this.copied.set(true); setTimeout(() => this.copied.set(false), 1600); }, () => {}); }
}

@Component({
  selector: 'pre[hlmCodeBlockContent]',
  host: { class: 'zdx-code-pre', tabindex: '0', '[attr.data-wrap]': 'wrap() || null', '[attr.data-numbered]': 'lineNumbers() || null', '[style.counter-reset]': "'line ' + (startLine() - 1)" },
  template: `<code>@for (l of lines(); track $index) {<span class="zdx-code-line" [attr.data-variant]="variant($index)">{{ l }}
</span>}</code>`,
})
export class HlmCodeBlockContent {
  readonly code = input(''); readonly wrap = input(false); readonly lineNumbers = input(false); readonly startLine = input(1);
  readonly highlighted = input<number[]>([]); readonly added = input<number[]>([]); readonly removed = input<number[]>([]);
  readonly lines = computed(() => this.code().split('\n'));
  variant(i: number) { const n = i + this.startLine(); return this.added().includes(n) ? 'added' : this.removed().includes(n) ? 'removed' : this.highlighted().includes(n) ? 'highlighted' : null; }
}

/** Ready-made block: header, copy button and numbered or wrapped lines. */
@Component({
  selector: 'hlm-code-block',
  imports: [HlmCodeBlockHeader, HlmCodeBlockTitle, HlmCodeBlockActions, HlmCodeBlockCopyButton, HlmCodeBlockContent],
  host: { class: 'zdx-code' },
  template: `<div hlmCodeBlockHeader><span hlmCodeBlockTitle>{{ title() }}</span><div hlmCodeBlockActions><hlm-code-block-copy-button [code]="code()" /></div></div>
    <pre hlmCodeBlockContent [code]="code()" [wrap]="wrap()" [lineNumbers]="lineNumbers()" [highlighted]="highlighted()"></pre>`,
})
export class HlmCodeBlock {
  readonly code = input(''); readonly title = input('Code'); readonly wrap = input(false); readonly lineNumbers = input(false); readonly highlighted = input<number[]>([]);
}

export const HlmContentImports = [HlmItem, HlmItemMedia, HlmItemContent, HlmItemTitle, HlmItemDescription, HlmItemActions, HlmKbd, HlmSeparator, NgScrollbar, HlmScrollArea, HlmAspectRatio, HlmCarousel, HlmChart, HlmChartStyle, HlmCodeBlock, HlmCodeBlockHeader, HlmCodeBlockTitle, HlmCodeBlockActions, HlmCodeBlockFooter, HlmCodeBlockCopyButton, HlmCodeBlockContent] as const;
