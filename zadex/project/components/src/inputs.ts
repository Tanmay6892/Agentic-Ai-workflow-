// Zadex helm layer. Behaviour: @spartan-ng/brain or Angular CDK.
import { Component, Directive, computed, forwardRef, input, model, signal, viewChild } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { phosphorCaretLeft, phosphorCaretRight, phosphorMinus, phosphorCalendarBlank, phosphorX } from '@ng-icons/phosphor-icons/regular';


import { BrnDateInput, injectBrnDatePicker, provideBrnDatePicker, provideBrnDatePickerTrigger, type BrnDatePickerBase } from '@spartan-ng/brain/date-picker';
import { BrnPopover, BrnPopoverContent, BrnPopoverTrigger, provideBrnPopoverConfig } from '@spartan-ng/brain/popover';
import { BrnSlider, BrnSliderRange, BrnSliderThumb, BrnSliderTrack } from '@spartan-ng/brain/slider';
import { BrnToggle } from '@spartan-ng/brain/toggle';
import { BrnToggleGroup, BrnToggleGroupItem } from '@spartan-ng/brain/toggle-group';
import { BrnInputOtp, BrnInputOtpInput, BrnInputOtpSlot } from '@spartan-ng/brain/input-otp';
import { BrnLabel } from '@spartan-ng/brain/label';
import { BrnCalendar, BrnCalendarCell, BrnCalendarCellButton, BrnCalendarGrid, BrnCalendarHeader, BrnCalendarNextButton, BrnCalendarPreviousButton, BrnCalendarWeek, BrnCalendarWeekday } from '@spartan-ng/brain/calendar';
import { injectDateAdapter, provideNativeDateAdapter } from '@spartan-ng/brain/date-time';

const valueAccessor = (type: () => unknown) => ({ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(type), multi: true });
let nextOtpId = 0;
let nextDateId = 0;

/** Shared Angular forms plumbing: reactive forms and ngModel. */
abstract class HlmValueAccessor<T> implements ControlValueAccessor {
  protected onChange: (value: T) => void = () => {};
  protected onTouched: () => void = () => {};
  protected readonly formDisabled = signal(false);
  abstract writeValue(value: T): void;
  registerOnChange(fn: (value: T) => void) { this.onChange = fn; }
  registerOnTouched(fn: () => void) { this.onTouched = fn; }
  setDisabledState(disabled: boolean) { this.formDisabled.set(disabled); }
}

@Directive({ selector: '[hlmButtonGroup]', host: { class: 'zdx-button-group', role: 'group' } }) export class HlmButtonGroup {}
@Directive({ selector: '[hlmInputGroup]', host: { class: 'zdx-input-group', role: 'group' } }) export class HlmInputGroup {}
@Directive({ selector: '[hlmInputGroupAddon]', host: { class: 'zdx-input-addon' } }) export class HlmInputGroupAddon {}
@Directive({ selector: 'input[hlmInputGroupInput]', host: { class: 'zdx-input-group-input' } }) export class HlmInputGroupInput {}
@Directive({ selector: 'label[hlmLabel]', hostDirectives: [{ directive: BrnLabel, inputs: ['id', 'for'] }], host: { class: 'zdx-label' } }) export class HlmLabel {}
@Directive({ selector: 'select[hlmNativeSelect]', host: { class: 'zdx-native-select' } }) export class HlmNativeSelect {}
@Directive({ selector: 'button[hlmToggle]', hostDirectives: [{ directive: BrnToggle, inputs: ['state', 'disabled', 'aria-label'], outputs: ['stateChange'] }], host: { class: 'zdx-toggle', type: 'button' } }) export class HlmToggle {}
@Directive({ selector: '[hlmToggleGroup]', hostDirectives: [{ directive: BrnToggleGroup, inputs: ['type', 'value', 'nullable', 'disabled'], outputs: ['valueChange'] }], host: { class: 'zdx-toggle-group', role: 'group' } }) export class HlmToggleGroup {}
@Directive({ selector: 'button[hlmToggleGroupItem]', hostDirectives: [{ directive: BrnToggleGroupItem, inputs: ['value', 'disabled', 'aria-label'] }], host: { class: 'zdx-toggle', type: 'button' } }) export class HlmToggleGroupItem {}

@Component({
  selector: 'hlm-slider',
  imports: [BrnSlider, BrnSliderTrack, BrnSliderRange, BrnSliderThumb],
  providers: [valueAccessor(() => HlmSlider)],
  host: { class: 'zdx-slider-host', '(focusout)': 'onTouched()' },
  template: `<div brnSlider #s="brnSlider" class="zdx-slider" [value]="value()" (valueChange)="select($event)" [min]="min()" [max]="max()" [step]="step()" [disabled]="disabled() || formDisabled()" [aria-label]="label()">
    <div brnSliderTrack class="zdx-slider-track"><div brnSliderRange class="zdx-slider-range"></div></div>
    @for (i of s.thumbIndexes(); track i) { <span brnSliderThumb class="zdx-slider-thumb"></span> }
  </div>`,
})
export class HlmSlider extends HlmValueAccessor<number[] | null> {
  writeValue(v: number[] | null) { this.value.set(v?.length ? v : [this.min()]); }
  select(v: number[]) { this.value.set(v); this.onChange(v); }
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
  readonly length = input(6); readonly value = model(''); readonly inputId = input(`zdx-otp-${nextOtpId++}`); readonly label = input('One-time code');
  readonly slots = computed(() => Array.from({ length: this.length() }, (_, i) => i));
}

@Component({
  selector: 'hlm-calendar',
  imports: [BrnCalendar, BrnCalendarCell, BrnCalendarCellButton, BrnCalendarGrid, BrnCalendarHeader, BrnCalendarNextButton, BrnCalendarPreviousButton, BrnCalendarWeek, BrnCalendarWeekday, NgIcon],
  providers: [valueAccessor(() => HlmCalendar), provideNativeDateAdapter(), provideIcons({ phosphorCaretLeft, phosphorCaretRight })],
  host: { '(focusout)': 'onTouched()' },
  template: `<div brnCalendar #cal="brnCalendar" class="zdx-calendar" [date]="date()" (dateChange)="select($event)" [min]="min()" [max]="max()" [disabled]="disabled() || formDisabled()">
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
export class HlmCalendar extends HlmValueAccessor<Date | null | undefined> {
  readonly disabled = input(false);
  writeValue(v: Date | null | undefined) { this.date.set(v ?? undefined); }
  select(v: Date | undefined) { this.date.set(v); this.onChange(v ?? null); }
  readonly date = model<Date | undefined>(undefined);
  readonly min = input<Date | undefined>(undefined); readonly max = input<Date | undefined>(undefined);
  readonly adapter = injectDateAdapter<Date>();
  heading(d: Date) { return d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }); }
  weekday(i: number) { return ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'][i]; }
}

/** Button that opens the picker. Project it into hlm-date-picker, or omit it to get this one by default. */
@Component({
  selector: 'hlm-date-picker-trigger',
  imports: [BrnPopoverTrigger, NgIcon],
  providers: [provideIcons({ phosphorCalendarBlank }), provideBrnDatePickerTrigger(HlmDatePickerTrigger)],
  host: { class: 'zdx-contents' },
  template: `<button [brnPopoverTriggerFor]="picker.popover()" type="button" class="zdx-date-trigger" [id]="buttonId()" [disabled]="picker.disabledState()" (blur)="picker.touched?.()"><ng-icon name="phosphorCalendarBlank" />{{ picker.formattedDate() ?? placeholder() }}</button>`,
})
export class HlmDatePickerTrigger {
  readonly picker = injectBrnDatePicker<Date>();
  readonly buttonId = input(`zdx-date-${nextDateId++}`); readonly placeholder = input('Pick a date');
  readonly triggerId = this.buttonId;
}

/** Typed date entry backed by BrnDateInput. Accepts YYYY-MM-DD or any date the browser can parse. */
@Component({
  selector: 'hlm-date-picker-input',
  imports: [NgIcon],
  providers: [provideIcons({ phosphorCalendarBlank, phosphorX })],
  host: { class: 'zdx-input-group', '[attr.aria-label]': 'null' },
  template: `<input #input class="zdx-input-group-input" [id]="inputId()" [value]="_inputValue()" [placeholder]="placeholder()" [disabled]="_disabled()" [attr.aria-label]="ariaLabel()"
      (click)="_handleClick()" (keydown.arrowDown)="_open()" (keydown.enter)="_handleEnter($event)" (input)="_handleInputChange($event)" (focus)="_handleFocus()" (blur)="_handleBlur()" />
    @if (_showClearButton()) {<button type="button" class="zdx-calendar-nav" [attr.aria-label]="clearAriaLabel()" [disabled]="_disabled()" (click)="_clear()"><ng-icon name="phosphorX" /></button>}
    <button type="button" class="zdx-calendar-nav" [attr.aria-label]="calendarAriaLabel()" [disabled]="_disabled()" (click)="_popover().open()"><ng-icon name="phosphorCalendarBlank" /></button>`,
})
export class HlmDatePickerInput extends BrnDateInput<Date> {
  protected parseValue(value: string): Date | null {
    const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
    const d = iso ? new Date(+iso[1], +iso[2] - 1, +iso[3]) : new Date(value);
    return value.trim() && !Number.isNaN(d.getTime()) ? d : null;
  }
  protected formatInputValue(d: Date) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }
}

@Component({
  selector: 'hlm-date-picker',
  imports: [BrnPopover, BrnPopoverContent, HlmCalendar, HlmDatePickerTrigger],
  providers: [valueAccessor(() => HlmDatePicker), provideBrnDatePicker(HlmDatePicker), provideBrnPopoverConfig({ align: 'start', sideOffset: 4 })],
  host: { class: 'zdx-date' },
  template: `<brn-popover #p="brnPopover">
    <ng-content><hlm-date-picker-trigger [buttonId]="buttonId()" [placeholder]="placeholder()" /></ng-content>
    <div *brnPopoverContent="let ctx" class="zdx-popover zdx-popover-flush"><hlm-calendar [date]="date()" [min]="min()" [max]="max()" (dateChange)="select($event); p.close()" /></div>
  </brn-popover>`,
})
export class HlmDatePicker extends HlmValueAccessor<Date | null | undefined> implements BrnDatePickerBase<Date> {
  readonly popover = viewChild.required(BrnPopover);
  readonly date = model<Date | undefined>(undefined);
  readonly buttonId = input(`zdx-date-${nextDateId++}`); readonly placeholder = input('Pick a date'); readonly disabled = input(false);
  readonly min = input<Date | undefined>(undefined); readonly max = input<Date | undefined>(undefined);
  readonly disabledState = computed(() => this.disabled() || this.formDisabled());
  readonly value = computed(() => this.date() ?? null);
  readonly hasDate = computed(() => !!this.date());
  readonly formattedDate = computed(() => this.date()?.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }));
  writeValue(v: Date | null | undefined) { this.date.set(v ?? undefined); }
  updateDate(v: Date | null) {
    if (this.disabledState()) return;
    const min = this.min(), max = this.max();
    const day = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
    const ok = v && !(min && day(v) < day(min)) && !(max && day(v) > day(max));
    this.date.set(ok ? v : undefined); this.onChange(ok ? v : null);
  }
  select(v: Date | undefined) { this.updateDate(v ?? null); }
  touched() { this.onTouched(); }
}

export const HlmInputsImports = [HlmButtonGroup, HlmInputGroup, HlmInputGroupAddon, HlmInputGroupInput, HlmLabel, HlmNativeSelect, HlmToggle, HlmToggleGroup, HlmToggleGroupItem, HlmSlider, HlmInputOtp, HlmCalendar, HlmDatePicker, HlmDatePickerTrigger, HlmDatePickerInput] as const;
