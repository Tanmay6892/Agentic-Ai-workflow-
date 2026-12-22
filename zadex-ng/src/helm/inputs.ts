// Zadex helm layer. Behaviour: @spartan-ng/brain or Angular CDK.
import { Component, Directive, computed, input, model } from '@angular/core';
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

@Directive({ selector: '[hlmButtonGroup]', host: { class: 'zdx-button-group', role: 'group' } }) export class HlmButtonGroup {}
@Directive({ selector: '[hlmInputGroup]', host: { class: 'zdx-input-group', role: 'group' } }) export class HlmInputGroup {}
@Directive({ selector: '[hlmInputGroupAddon]', host: { class: 'zdx-input-addon' } }) export class HlmInputGroupAddon {}
@Directive({ selector: 'input[hlmInputGroupInput]', host: { class: 'zdx-input-group-input' } }) export class HlmInputGroupInput {}
@Directive({ selector: 'label[hlmLabel]', hostDirectives: [{ directive: BrnLabel, inputs: ['id', 'for'] }], host: { class: 'zdx-label' } }) export class HlmLabel {}
@Directive({ selector: 'select[hlmNativeSelect]', host: { class: 'zdx-native-select' } }) export class HlmNativeSelect {}
@Directive({ selector: 'button[hlmToggle]', hostDirectives: [{ directive: BrnToggle, inputs: ['state', 'disabled', 'aria-label'], outputs: ['stateChange'] }], host: { class: 'zdx-toggle', type: 'button' } }) export class HlmToggle {}
@Directive({ selector: '[hlmToggleGroup]', hostDirectives: [{ directive: BrnToggleGroup, inputs: ['type', 'value', 'nullable', 'disabled'], outputs: ['valueChange'] }], host: { class: 'zdx-toggle-group', role: 'group' } }) export class HlmToggleGroup {}
@Directive({ selector: 'button[hlmToggleGroupItem]', hostDirectives: [{ directive: BrnToggleGroupItem, inputs: ['value', 'disabled', 'aria-label'] }], host: { class: 'zdx-toggle', type: 'button' } }) export class HlmToggleGroupItem {}
@Directive({ selector: '[hlmComboboxItem]', hostDirectives: [{ directive: BrnComboboxItem, inputs: ['value', 'disabled'] }], host: { class: 'zdx-option' } }) export class HlmOption {}
@Directive({ selector: '[hlmAutocompleteItem]', hostDirectives: [{ directive: BrnAutocompleteItem, inputs: ['value', 'disabled'] }], host: { class: 'zdx-option' } }) export class HlmAutocompleteOption {}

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

export const HlmInputsImports = [HlmButtonGroup, HlmInputGroup, HlmInputGroupAddon, HlmInputGroupInput, HlmLabel, HlmNativeSelect, HlmToggle, HlmToggleGroup, HlmToggleGroupItem, HlmOption, HlmAutocompleteOption, HlmSlider, HlmInputOtp, HlmCalendar, HlmDatePicker, BrnAutocomplete, BrnAutocompleteAnchor, BrnAutocompleteContent, BrnAutocompleteEmpty, BrnAutocompleteInput, BrnAutocompleteList, BrnCombobox, BrnComboboxAnchor, BrnComboboxContent, BrnComboboxEmpty, BrnComboboxInput, BrnComboboxList, BrnPopover, BrnPopoverContent, BrnPopoverTrigger] as const;
