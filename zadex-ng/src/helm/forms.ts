// Zadex helm layer for form controls. Behaviour: @spartan-ng/brain.
import { Component, Directive, input, model } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { phosphorCheck, phosphorCaretDown, phosphorMinus } from '@ng-icons/phosphor-icons/regular';
import { BrnField } from '@spartan-ng/brain/field';
import { BrnInput } from '@spartan-ng/brain/input';
import { BrnTextarea } from '@spartan-ng/brain/textarea';
import { BrnCheckbox } from '@spartan-ng/brain/checkbox';
import { BrnRadio, BrnRadioGroup } from '@spartan-ng/brain/radio-group';
import { BrnSwitch, BrnSwitchThumb } from '@spartan-ng/brain/switch';
import { BrnSelect, BrnSelectContent, BrnSelectItem, BrnSelectList, BrnSelectTrigger, BrnSelectValue, BrnSelectGroup, BrnSelectLabel } from '@spartan-ng/brain/select';
import { BrnPopover, BrnPopoverContent, provideBrnPopoverConfig, provideBrnPopoverDefaultOptions } from '@spartan-ng/brain/popover';

@Directive({ selector: 'input[hlmInput]', hostDirectives: [{ directive: BrnInput, inputs: ['id', 'forceInvalid'] }], host: { class: 'zdx-input' } })
export class HlmInput {}

@Directive({ selector: 'textarea[hlmTextarea]', hostDirectives: [{ directive: BrnTextarea, inputs: ['id', 'forceInvalid'] }], host: { class: 'zdx-textarea' } })
export class HlmTextarea {}

@Component({
  selector: 'hlm-checkbox',
  imports: [BrnCheckbox, NgIcon],
  providers: [provideIcons({ phosphorCheck, phosphorMinus })],
  host: { class: 'zdx-contents' },
  template: `<brn-checkbox class="zdx-checkbox" [id]="inputId()" [(checked)]="checked" [indeterminate]="indeterminate()" [disabled]="disabled()" [forceInvalid]="invalid()">
    @if (indeterminate()) { <ng-icon name="phosphorMinus" /> } @else if (checked()) { <ng-icon name="phosphorCheck" /> }
  </brn-checkbox>`,
})
export class HlmCheckbox {
  readonly inputId = input<string | null>(null);
  readonly checked = model(false);
  readonly indeterminate = input(false);
  readonly disabled = input(false);
  readonly invalid = input(false);
}

@Directive({ selector: '[hlmRadioGroup]', hostDirectives: [{ directive: BrnRadioGroup, inputs: ['value', 'disabled', 'name'], outputs: ['valueChange'] }], host: { class: 'zdx-radio-group', role: 'radiogroup' } })
export class HlmRadioGroup {}

@Component({
  selector: 'hlm-radio',
  imports: [BrnRadio],
  host: { class: 'zdx-contents' },
  template: `<label class="zdx-radio-label"><brn-radio class="zdx-radio" [id]="inputId()" [value]="value()" [disabled]="disabled()">
    <span indicator class="zdx-radio-dot" aria-hidden="true"></span><span class="zdx-radio-text"><ng-content /></span>
  </brn-radio></label>`,
})
export class HlmRadio {
  readonly value = input.required<string>();
  readonly inputId = input<string>();
  readonly disabled = input(false);
}

@Component({
  selector: 'hlm-switch',
  imports: [BrnSwitch, BrnSwitchThumb],
  host: { class: 'zdx-contents' },
  template: `<brn-switch class="zdx-switch" [id]="inputId()" [(checked)]="checked" [disabled]="disabled()"><brn-switch-thumb class="zdx-switch-thumb" /></brn-switch>`,
})
export class HlmSwitch {
  readonly inputId = input<string | null>(null);
  readonly checked = model(false);
  readonly disabled = input(false);
}

@Directive({
  selector: '[hlmSelect]',
  providers: [provideBrnPopoverConfig({ align: 'start', sideOffset: 4 }), provideBrnPopoverDefaultOptions({ role: null })],
  hostDirectives: [{ directive: BrnSelect, inputs: ['disabled', 'value'], outputs: ['valueChange'] }, { directive: BrnPopover, inputs: ['align', 'sideOffset'] }],
  host: { class: 'zdx-select' },
})
export class HlmSelect {}

@Component({
  selector: 'hlm-select-trigger',
  imports: [BrnSelectTrigger, NgIcon],
  providers: [provideIcons({ phosphorCaretDown })],
  template: `<button brnSelectTrigger class="zdx-select-trigger" [id]="buttonId()" [forceInvalid]="invalid()"><ng-content /><ng-icon name="phosphorCaretDown" /></button>`,
})
export class HlmSelectTrigger {
  private static next = 0;
  readonly buttonId = input(`zdx-select-${HlmSelectTrigger.next++}`);
  readonly invalid = input(false);
}

@Component({
  selector: 'hlm-select-item',
  imports: [NgIcon],
  providers: [provideIcons({ phosphorCheck })],
  hostDirectives: [{ directive: BrnSelectItem, inputs: ['value', 'disabled'] }],
  host: { class: 'zdx-option' },
  template: `<ng-content /><ng-icon class="zdx-option-check" name="phosphorCheck" aria-hidden="true" />`,
})
export class HlmSelectItem {}

@Directive({ selector: '[hlmSelectValue]', hostDirectives: [{ directive: BrnSelectValue, inputs: ['placeholder'] }] })
export class HlmSelectValue {}
@Directive({ selector: '[hlmSelectPortal]', hostDirectives: [{ directive: BrnPopoverContent }] })
export class HlmSelectPortal {}
@Directive({ selector: '[hlmSelectContent]', hostDirectives: [BrnSelectContent], host: { class: 'zdx-select-content' } })
export class HlmSelectContent {}
@Directive({ selector: '[hlmSelectList]', hostDirectives: [BrnSelectList] })
export class HlmSelectList {}
@Directive({ selector: '[hlmSelectGroup]', hostDirectives: [BrnSelectGroup] })
export class HlmSelectGroup {}
@Directive({ selector: '[hlmSelectLabel]', hostDirectives: [BrnSelectLabel], host: { class: 'zdx-menu-heading' } })
export class HlmSelectLabel {}

/** Layout parts for labelled form controls. */
@Directive({ selector: '[hlmField]', hostDirectives: [{ directive: BrnField, inputs: ['forceInvalid: invalid'] }], host: { class: 'zdx-field', '[attr.data-orientation]': 'orientation()', '[attr.data-invalid]': 'invalid() || null' } })
export class HlmField { readonly orientation = input<'vertical' | 'horizontal'>('vertical'); readonly invalid = input(false); }
@Directive({ selector: 'label[hlmFieldLabel]', host: { class: 'zdx-label' } }) export class HlmFieldLabel {}
@Directive({ selector: '[hlmFieldDescription]', host: { class: 'zdx-description' } }) export class HlmFieldDescription {}
@Directive({ selector: '[hlmFieldError]', host: { class: 'zdx-error', role: 'alert' } }) export class HlmFieldError {}

export const HlmFormImports = [HlmInput, HlmTextarea, HlmCheckbox, HlmRadioGroup, HlmRadio, HlmSwitch, HlmSelect, HlmSelectTrigger, HlmSelectItem,
  HlmField, HlmFieldLabel, HlmFieldDescription, HlmFieldError, HlmSelectValue, HlmSelectPortal, HlmSelectContent, HlmSelectList, HlmSelectGroup, HlmSelectLabel] as const;
