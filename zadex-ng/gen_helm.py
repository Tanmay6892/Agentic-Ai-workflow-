import sys
if "--force" not in sys.argv: raise SystemExit("One-off scaffold: it would overwrite hand-edited helm files. Pass --force if that is intended.")
# Generates the thin "styled part" directives; richer components are hand-written below.
import re
def part(cls,selector,css,brain=None,inputs=(),outputs=(),extra=''):
    hd=''
    if brain:
        io=(f", inputs: [{', '.join(repr(i) for i in inputs)}]" if inputs else '')+(f", outputs: [{', '.join(repr(o) for o in outputs)}]" if outputs else '')
        hd=f" hostDirectives: [{{ directive: {brain}{io} }}],"
    return f"@Directive({{ selector: '{selector}',{hd} host: {{ class: '{css}'{extra} }} }}) export class {cls} {{}}\n"
def emit(fname,imports,parts,handwritten,exports):
    head="// Zadex helm layer. Behaviour: @spartan-ng/brain or Angular CDK.\n"+imports+'\n'
    body=''.join(part(*p[0],**p[1]) for p in parts)
    names=[p[0][0] for p in parts]+exports
    open(f'src/helm/{fname}.ts','w').write(head+body+handwritten+f"\nexport const Hlm{''.join(w.title() for w in fname.split('-'))}Imports = [{', '.join(names)}] as const;\n")
P=lambda *a,**k:(a,k)

# ---------- inputs ----------
emit('inputs',"""import { Component, Directive, computed, input, model } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { phosphorCaretLeft, phosphorCaretRight, phosphorMinus, phosphorCalendarBlank } from '@ng-icons/phosphor-icons/regular';
import { BrnAutocomplete, BrnAutocompleteAnchor, BrnAutocompleteContent, BrnAutocompleteEmpty, BrnAutocompleteInput, BrnAutocompleteItem, BrnAutocompleteList } from '@spartan-ng/brain/autocomplete';
import { BrnCombobox, BrnComboboxAnchor, BrnComboboxContent, BrnComboboxEmpty, BrnComboboxInput, BrnComboboxItem, BrnComboboxList } from '@spartan-ng/brain/combobox';
import { BrnPopover, BrnPopoverContent, BrnPopoverTrigger, provideBrnPopoverConfig } from '@spartan-ng/brain/popover';
import { BrnSlider, BrnSliderRange, BrnSliderThumb, BrnSliderTrack } from '@spartan-ng/brain/slider';
import { BrnToggle } from '@spartan-ng/brain/toggle';
import { BrnToggleGroup, BrnToggleGroupItem } from '@spartan-ng/brain/toggle-group';
import { BrnInputOtp, BrnInputOtpInput, BrnInputOtpSlot } from '@spartan-ng/brain/input-otp';
import { BrnLabel } from '@spartan-ng/brain/label';
import { BrnCalendar, BrnCalendarCell, BrnCalendarCellButton, BrnCalendarGrid, BrnCalendarHeader, BrnCalendarNextButton, BrnCalendarPreviousButton, BrnCalendarWeek, BrnCalendarWeekday } from '@spartan-ng/brain/calendar';
import { injectDateAdapter, provideNativeDateAdapter } from '@spartan-ng/brain/date-time';
""",[
 P('HlmButtonGroup','[hlmButtonGroup]','zdx-button-group',extra=", role: 'group'"),
 P('HlmInputGroup','[hlmInputGroup]','zdx-input-group',extra=", role: 'group'"),
 P('HlmInputGroupAddon','[hlmInputGroupAddon]','zdx-input-addon'),
 P('HlmInputGroupInput','input[hlmInputGroupInput]','zdx-input-group-input'),
 P('HlmLabel','label[hlmLabel]','zdx-label',brain='BrnLabel',inputs=('id','for')),
 P('HlmNativeSelect','select[hlmNativeSelect]','zdx-native-select'),
 P('HlmToggle','button[hlmToggle]','zdx-toggle',brain='BrnToggle',inputs=('state','disabled','aria-label'),outputs=('stateChange',),extra=", type: 'button'"),
 P('HlmToggleGroup','[hlmToggleGroup]','zdx-toggle-group',brain='BrnToggleGroup',inputs=('type','value','nullable','disabled'),outputs=('valueChange',),extra=", role: 'group'"),
 P('HlmToggleGroupItem','button[hlmToggleGroupItem]','zdx-toggle',brain='BrnToggleGroupItem',inputs=('value','disabled','aria-label'),extra=", type: 'button'"),
 P('HlmOption','[hlmComboboxItem]','zdx-option',brain='BrnComboboxItem',inputs=('value','disabled')),
 P('HlmAutocompleteOption','[hlmAutocompleteItem]','zdx-option',brain='BrnAutocompleteItem',inputs=('value','disabled')),
],r"""
@Component({
  selector: 'hlm-slider',
  imports: [BrnSlider, BrnSliderTrack, BrnSliderRange, BrnSliderThumb],
  host: { class: 'zdx-slider-host' },
  template: `<div brnSlider #s="brnSlider" class="zdx-slider" [value]="value()" (valueChange)="value.set($event)" [min]="min()" [max]="max()" [step]="step()" [disabled]="disabled()" [aria-label]="label()">
    <div brnSliderTrack class="zdx-slider-track"><div brnSliderRange class="zdx-slider-range"></div></div>
    @for (i of s.thumbIndexes(); track i) { <span brnSliderThumb class="zdx-slider-thumb"></span> }
  </div>`,
})
export class HlmSlider {
  readonly value = model<number[]>([0]);
  readonly min = input(0); readonly max = input(100); readonly step = input(1);
  readonly disabled = input(false); readonly label = input('Value');
}

@Component({
  selector: 'hlm-input-otp',
  imports: [BrnInputOtp, BrnInputOtpInput, BrnInputOtpSlot, NgIcon],
  providers: [provideIcons({ phosphorMinus })],
  template: `<brn-input-otp class="zdx-otp" hostStyles="" [length]="length()" [inputId]="inputId()" [value]="value()" (valueChange)="value.set($event ?? '')">
    <input brnInputOtpInput class="zdx-otp-input" [attr.aria-label]="label()" />
    @for (i of slots(); track i) {
      @if (i === length() / 2) { <ng-icon name="phosphorMinus" aria-hidden="true" /> }
      <brn-input-otp-slot class="zdx-otp-slot" [index]="i"><span class="zdx-otp-caret"></span></brn-input-otp-slot>
    }
  </brn-input-otp>`,
})
export class HlmInputOtp {
  readonly length = input(6); readonly value = model(''); readonly inputId = input('otp'); readonly label = input('One-time code');
  readonly slots = computed(() => Array.from({ length: this.length() }, (_, i) => i));
}

@Component({
  selector: 'hlm-calendar',
  imports: [BrnCalendar, BrnCalendarCell, BrnCalendarCellButton, BrnCalendarGrid, BrnCalendarHeader, BrnCalendarNextButton, BrnCalendarPreviousButton, BrnCalendarWeek, BrnCalendarWeekday, NgIcon],
  providers: [provideNativeDateAdapter(), provideIcons({ phosphorCaretLeft, phosphorCaretRight })],
  template: `<div brnCalendar #cal="brnCalendar" class="zdx-calendar" [date]="date()" (dateChange)="date.set($event)" [min]="min()" [max]="max()">
    <div class="zdx-calendar-head">
      <button brnCalendarPreviousButton class="zdx-calendar-nav" aria-label="Previous month"><ng-icon name="phosphorCaretLeft" /></button>
      <div brnCalendarHeader>{{ heading(cal.focusedDate()) }}</div>
      <button brnCalendarNextButton class="zdx-calendar-nav" aria-label="Next month"><ng-icon name="phosphorCaretRight" /></button>
    </div>
    <table brnCalendarGrid>
      <thead aria-hidden="true"><tr><th *brnCalendarWeekday="let day" scope="col">{{ weekday(day) }}</th></tr></thead>
      <tbody><tr *brnCalendarWeek="let week">@for (d of week; track adapter.getTime(d)) {<td brnCalendarCell><button brnCalendarCellButton class="zdx-day" [date]="d">{{ adapter.getDate(d) }}</button></td>}</tr></tbody>
    </table>
  </div>`,
})
export class HlmCalendar {
  readonly date = model<Date | undefined>(undefined);
  readonly min = input<Date | undefined>(undefined); readonly max = input<Date | undefined>(undefined);
  readonly adapter = injectDateAdapter<Date>();
  heading(d: Date) { return d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }); }
  weekday(i: number) { return ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'][i]; }
}

@Component({
  selector: 'hlm-date-picker',
  imports: [BrnPopover, BrnPopoverTrigger, BrnPopoverContent, HlmCalendar, NgIcon],
  providers: [provideBrnPopoverConfig({ align: 'start', sideOffset: 4 }), provideIcons({ phosphorCalendarBlank })],
  template: `<brn-popover #p="brnPopover">
    <button brnPopoverTrigger type="button" class="zdx-date-trigger" [id]="buttonId()" [disabled]="disabled()"><ng-icon name="phosphorCalendarBlank" />{{ label() }}</button>
    <div *brnPopoverContent="let ctx" class="zdx-popover zdx-popover-flush"><hlm-calendar [date]="date()" (dateChange)="date.set($event); p.close()" /></div>
  </brn-popover>`,
})
export class HlmDatePicker {
  readonly date = model<Date | undefined>(undefined);
  readonly buttonId = input('date'); readonly placeholder = input('Pick a date'); readonly disabled = input(false);
  readonly label = computed(() => this.date()?.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) ?? this.placeholder());
}
""",['HlmSlider','HlmInputOtp','HlmCalendar','HlmDatePicker','BrnAutocomplete','BrnAutocompleteAnchor','BrnAutocompleteContent','BrnAutocompleteEmpty','BrnAutocompleteInput','BrnAutocompleteList',
     'BrnCombobox','BrnComboboxAnchor','BrnComboboxContent','BrnComboboxEmpty','BrnComboboxInput','BrnComboboxList','BrnPopover','BrnPopoverContent','BrnPopoverTrigger'])

# ---------- overlays ----------
emit('overlays',"""import { Component, Directive } from '@angular/core';
import { BrnAlertDialog, BrnAlertDialogContent, BrnAlertDialogDescription, BrnAlertDialogOverlay, BrnAlertDialogTitle, BrnAlertDialogTrigger } from '@spartan-ng/brain/alert-dialog';
import { BrnSheet, BrnSheetClose, BrnSheetContent, BrnSheetDescription, BrnSheetOverlay, BrnSheetTitle, BrnSheetTrigger } from '@spartan-ng/brain/sheet';
import { BrnDrawer, BrnDrawerClose, BrnDrawerContent, BrnDrawerDescription, BrnDrawerHandle, BrnDrawerOverlay, BrnDrawerTitle, BrnDrawerTrigger } from '@spartan-ng/brain/drawer';
import { BrnDialogClose } from '@spartan-ng/brain/dialog';
import { BrnHoverCard, BrnHoverCardContent, BrnHoverCardTrigger } from '@spartan-ng/brain/hover-card';
""",[P('HlmSpinner','[hlmSpinner]','zdx-spin',extra=", role: 'status', '[attr.aria-label]': '\"Loading\"'")],'',
 'BrnAlertDialog BrnAlertDialogContent BrnAlertDialogDescription BrnAlertDialogOverlay BrnAlertDialogTitle BrnAlertDialogTrigger BrnDialogClose BrnSheet BrnSheetClose BrnSheetContent BrnSheetDescription BrnSheetOverlay BrnSheetTitle BrnSheetTrigger BrnDrawer BrnDrawerClose BrnDrawerContent BrnDrawerDescription BrnDrawerHandle BrnDrawerOverlay BrnDrawerTitle BrnDrawerTrigger BrnHoverCard BrnHoverCardContent BrnHoverCardTrigger'.split())

# ---------- menus ----------
emit('menus',"""import { Directive } from '@angular/core';
import { CdkContextMenuTrigger, CdkMenu, CdkMenuBar, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { BrnCommand, BrnCommandEmpty, BrnCommandGroup, BrnCommandInput, BrnCommandItem, BrnCommandList } from '@spartan-ng/brain/command';
import { BrnNavigationMenu, BrnNavigationMenuContent, BrnNavigationMenuItem, BrnNavigationMenuLink, BrnNavigationMenuList, BrnNavigationMenuTrigger } from '@spartan-ng/brain/navigation-menu';
""",[
 P('HlmMenubar','[hlmMenubar]','zdx-menubar',brain='CdkMenuBar'),
 P('HlmMenubarTrigger','button[hlmMenubarTrigger]','zdx-menubar-trigger',brain='CdkMenuItem'),
 P('HlmContextArea','[hlmContextArea]','zdx-context-area',extra=", tabindex: '0'"),
 P('HlmCommand','[hlmCommand]','zdx-command',brain='BrnCommand'),
 P('HlmCommandItem','button[hlmCommandItem]','zdx-option zdx-command-item',brain='BrnCommandItem',inputs=('value','disabled'),outputs=('selected',),extra=", type: 'button'"),
],'',['CdkContextMenuTrigger','CdkMenuTrigger','CdkMenu','BrnCommandEmpty','BrnCommandGroup','BrnCommandInput','BrnCommandList','BrnNavigationMenu','BrnNavigationMenuContent','BrnNavigationMenuItem','BrnNavigationMenuLink','BrnNavigationMenuList','BrnNavigationMenuTrigger'])

# ---------- content ----------
emit('content',"""import { Component, DestroyRef, Directive, ElementRef, computed, inject, input, model, signal, viewChild } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { phosphorCaretLeft, phosphorCaretRight, phosphorCopy, phosphorCheck } from '@ng-icons/phosphor-icons/regular';
import { EmblaCarouselDirective } from 'embla-carousel-angular';
import { BrnCollapsible, BrnCollapsibleContent, BrnCollapsibleTrigger } from '@spartan-ng/brain/collapsible';
import { BrnResizableGroup, BrnResizableHandle, BrnResizablePanel } from '@spartan-ng/brain/resizable';
import { BrnSeparator } from '@spartan-ng/brain/separator';
""",[
 P('HlmItem','[hlmItem]','zdx-item'), P('HlmItemMedia','[hlmItemMedia]','zdx-item-media'), P('HlmItemContent','[hlmItemContent]','zdx-item-content'),
 P('HlmItemTitle','[hlmItemTitle]','zdx-item-title'), P('HlmItemDescription','[hlmItemDescription]','zdx-item-description'), P('HlmItemActions','[hlmItemActions]','zdx-item-actions'),
 P('HlmKbd','kbd[hlmKbd]','zdx-kbd'),
 P('HlmSeparator','[hlmSeparator]','zdx-separator',brain='BrnSeparator',inputs=('orientation','decorative')),
 P('HlmScrollArea','[hlmScrollArea]','zdx-scroll-area',extra=", tabindex: '0', role: 'region'"),
],r"""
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
""",['HlmAspectRatio','HlmCarousel','HlmChart','HlmCodeBlock','BrnCollapsible','BrnCollapsibleContent','BrnCollapsibleTrigger','BrnResizableGroup','BrnResizableHandle','BrnResizablePanel'])

# ---------- conversation ----------
emit('conversation',"""import { Directive, input } from '@angular/core';
import { BrnCollapsible, BrnCollapsibleContent, BrnCollapsibleTrigger } from '@spartan-ng/brain/collapsible';
import { BrnMessageScrollerButton, BrnMessageScrollerContent, BrnMessageScrollerItem, BrnMessageScrollerProvider, BrnMessageScrollerRoot, BrnMessageScrollerViewport } from '@spartan-ng/brain/message-scroller';
import { BrnQuestionnaire, BrnQuestionnaireChoice, BrnQuestionnaireChoiceInput, BrnQuestionnaireChoiceLabel, BrnQuestionnaireChoices, BrnQuestionnaireDescription, BrnQuestionnaireError, BrnQuestionnaireItem, BrnQuestionnaireNext, BrnQuestionnairePrevious, BrnQuestionnaireProgress, BrnQuestionnaireSubmit, BrnQuestionnaireTitle } from '@spartan-ng/brain/questionnaire';
""",[
 P('HlmAttachment','[hlmAttachment]','zdx-attachment'), P('HlmAttachmentMedia','[hlmAttachmentMedia]','zdx-item-media'), P('HlmAttachmentContent','[hlmAttachmentContent]','zdx-item-content'),
 P('HlmAttachmentTitle','[hlmAttachmentTitle]','zdx-item-title'), P('HlmAttachmentDescription','[hlmAttachmentDescription]','zdx-item-description'),
 P('HlmBubbleReactions','[hlmBubbleReactions]','zdx-reactions'),
 P('HlmMarker','[hlmMarker]','zdx-marker'),
 P('HlmMessageContent','[hlmMessageContent]','zdx-message-content'), P('HlmMessageHeader','[hlmMessageHeader]','zdx-message-meta'), P('HlmMessageFooter','[hlmMessageFooter]','zdx-message-meta'),
 P('HlmTrace','ol[hlmTrace]','zdx-trace'),
],r"""
@Directive({ selector: '[hlmBubble]', host: { class: 'zdx-bubble', '[attr.data-variant]': 'variant()' } })
export class HlmBubble { readonly variant = input<'default' | 'muted' | 'outline' | 'destructive'>('muted'); }
@Directive({ selector: '[hlmMessage]', host: { class: 'zdx-message', '[attr.data-align]': 'align()' } })
export class HlmMessage { readonly align = input<'start' | 'end'>('start'); }
@Directive({ selector: 'li[hlmTraceStep]', host: { class: 'zdx-trace-step', '[attr.data-status]': 'status()' } })
export class HlmTraceStep { readonly status = input<'done' | 'running' | 'pending' | 'error'>('done'); }
""",['HlmBubble','HlmMessage','HlmTraceStep','BrnCollapsible','BrnCollapsibleContent','BrnCollapsibleTrigger','BrnMessageScrollerButton','BrnMessageScrollerContent','BrnMessageScrollerItem','BrnMessageScrollerProvider','BrnMessageScrollerRoot','BrnMessageScrollerViewport',
 'BrnQuestionnaire','BrnQuestionnaireChoice','BrnQuestionnaireChoiceInput','BrnQuestionnaireChoiceLabel','BrnQuestionnaireChoices','BrnQuestionnaireDescription','BrnQuestionnaireError','BrnQuestionnaireItem','BrnQuestionnaireNext','BrnQuestionnairePrevious','BrnQuestionnaireProgress','BrnQuestionnaireSubmit','BrnQuestionnaireTitle'])
