// Zadex helm layer. Behaviour: @spartan-ng/brain or Angular CDK.
import { Component, DestroyRef, Directive, ElementRef, computed, inject, input, model, signal, viewChild } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { phosphorCaretLeft, phosphorCaretRight, phosphorCopy, phosphorCheck } from '@ng-icons/phosphor-icons/regular';
import { EmblaCarouselDirective } from 'embla-carousel-angular';
import { BrnCollapsible, BrnCollapsibleContent, BrnCollapsibleTrigger } from '@spartan-ng/brain/collapsible';
import { BrnResizableGroup, BrnResizableHandle, BrnResizablePanel } from '@spartan-ng/brain/resizable';
import { BrnSeparator } from '@spartan-ng/brain/separator';

@Directive({ selector: '[hlmItem]', host: { class: 'zdx-item' } }) export class HlmItem {}
@Directive({ selector: '[hlmItemMedia]', host: { class: 'zdx-item-media' } }) export class HlmItemMedia {}
@Directive({ selector: '[hlmItemContent]', host: { class: 'zdx-item-content' } }) export class HlmItemContent {}
@Directive({ selector: '[hlmItemTitle]', host: { class: 'zdx-item-title' } }) export class HlmItemTitle {}
@Directive({ selector: '[hlmItemDescription]', host: { class: 'zdx-item-description' } }) export class HlmItemDescription {}
@Directive({ selector: '[hlmItemActions]', host: { class: 'zdx-item-actions' } }) export class HlmItemActions {}
@Directive({ selector: 'kbd[hlmKbd]', host: { class: 'zdx-kbd' } }) export class HlmKbd {}
@Directive({ selector: '[hlmSeparator]', hostDirectives: [{ directive: BrnSeparator, inputs: ['orientation', 'decorative'] }], host: { class: 'zdx-separator' } }) export class HlmSeparator {}
@Directive({ selector: '[hlmScrollArea]', host: { class: 'zdx-scroll-area', tabindex: '0', role: 'region' } }) export class HlmScrollArea {}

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

export interface ChartPoint { label: string; value: number; }
/** Single-series bar or line chart in SVG, coloured by tokens, with a data table for screen readers. */
@Component({
  selector: 'hlm-chart',
  host: { class: 'zdx-chart' },
  template: `<svg viewBox="0 0 400 200" role="img" [attr.aria-label]="label()">
      @for (t of ticks(); track t) {<line class="zdx-chart-grid" x1="32" x2="400" [attr.y1]="y(t)" [attr.y2]="y(t)" /><text x="24" text-anchor="end" [attr.y]="y(t) + 4">{{ t }}</text>}
      @if (type() === 'line') {<polyline class="zdx-chart-line" [attr.points]="line()" />}
      @for (p of data(); track p.label; let i = $index) {
        @if (type() === 'bar') {<rect class="zdx-chart-bar" rx="4" [attr.x]="x(i) - step() * 0.3" [attr.width]="step() * 0.6" [attr.y]="y(p.value)" [attr.height]="170 - y(p.value)"><title>{{ p.label }}: {{ p.value }}</title></rect>}
        @else {<circle class="zdx-chart-dot" r="4" [attr.cx]="x(i)" [attr.cy]="y(p.value)"><title>{{ p.label }}: {{ p.value }}</title></circle>}
        <text text-anchor="middle" y="190" [attr.x]="x(i)">{{ p.label }}</text>
      }
    </svg>
    <div class="zdx-sr"><table><caption>{{ label() }}</caption><tbody>@for (p of data(); track p.label) {<tr><th scope="row">{{ p.label }}</th><td>{{ p.value }}</td></tr>}</tbody></table></div>`,
})
export class HlmChart {
  readonly data = input<ChartPoint[]>([]); readonly type = input<'bar' | 'line'>('bar'); readonly label = input('Chart');
  readonly top = computed(() => Math.ceil(Math.max(1, ...this.data().map((p) => p.value)) / 20) * 20);
  readonly ticks = computed(() => [0, 0.25, 0.5, 0.75, 1].map((f) => f * this.top()));
  readonly step = computed(() => 368 / Math.max(1, this.data().length));
  x(i: number) { return 32 + this.step() * (i + 0.5); }
  y(v: number) { return 170 - (v / this.top()) * 160; }
  readonly line = computed(() => this.data().map((p, i) => `${this.x(i)},${this.y(p.value)}`).join(' '));
}

@Component({
  selector: 'hlm-code-block',
  imports: [NgIcon],
  providers: [provideIcons({ phosphorCopy, phosphorCheck })],
  host: { class: 'zdx-code' },
  template: `<div class="zdx-code-header"><span>{{ title() }}</span><button type="button" class="zdx-calendar-nav" [attr.aria-label]="copied() ? 'Copied' : 'Copy code'" (click)="copy()"><ng-icon [name]="copied() ? 'phosphorCheck' : 'phosphorCopy'" /></button></div>
    <pre tabindex="0"><code>@for (l of lines(); track $index) {<span class="zdx-code-line">{{ l }}
</span>}</code></pre><span class="zdx-sr" role="status">{{ copied() ? 'Code copied' : '' }}</span>`,
})
export class HlmCodeBlock {
  readonly code = input(''); readonly title = input('Code'); readonly copied = signal(false);
  readonly lines = computed(() => this.code().split('\n'));
  copy() { navigator.clipboard?.writeText(this.code()).then(() => { this.copied.set(true); setTimeout(() => this.copied.set(false), 1600); }, () => {}); }
}

export const HlmContentImports = [HlmItem, HlmItemMedia, HlmItemContent, HlmItemTitle, HlmItemDescription, HlmItemActions, HlmKbd, HlmSeparator, HlmScrollArea, HlmAspectRatio, HlmCarousel, HlmChart, HlmCodeBlock, BrnCollapsible, BrnCollapsibleContent, BrnCollapsibleTrigger, BrnResizableGroup, BrnResizableHandle, BrnResizablePanel] as const;
