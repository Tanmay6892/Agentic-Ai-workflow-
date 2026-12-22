// Zadex helm layer for Dropdown Menu. Behaviour: Angular CDK Menu (as Spartan uses).
import { BooleanInput } from '@angular/cdk/coercion';
import { CdkMenu, CdkMenuGroup, CdkMenuItem, CdkMenuItemCheckbox, CdkMenuItemRadio, CdkMenuTrigger } from '@angular/cdk/menu';
import { ConnectedPosition } from '@angular/cdk/overlay';
import { booleanAttribute, Component, Directive, effect, inject, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { phosphorCaretRight, phosphorCheck } from '@ng-icons/phosphor-icons/regular';

export type MenuAlign = 'start' | 'center' | 'end';
export type MenuSide = 'top' | 'bottom' | 'left' | 'right';

function positions(side: MenuSide, align: MenuAlign): ConnectedPosition[] {
  const x = align === 'center' ? 'center' : align;
  const y = align === 'start' ? 'top' : align === 'end' ? 'bottom' : 'center';
  const at = (s: MenuSide): ConnectedPosition =>
    s === 'bottom' ? { originX: x, originY: 'bottom', overlayX: x, overlayY: 'top' }
    : s === 'top' ? { originX: x, originY: 'top', overlayX: x, overlayY: 'bottom' }
    : s === 'right' ? { originX: 'end', originY: y, overlayX: 'start', overlayY: y }
    : { originX: 'start', originY: y, overlayX: 'end', overlayY: y };
  const opposite: Record<MenuSide, MenuSide> = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' };
  return [at(side), at(opposite[side])];
}

@Directive({
  selector: '[hlmDropdownMenuTrigger]',
  hostDirectives: [{
    directive: CdkMenuTrigger,
    inputs: ['cdkMenuTriggerFor: hlmDropdownMenuTrigger', 'cdkMenuTriggerData: hlmDropdownMenuTriggerData'],
    outputs: ['cdkMenuOpened: opened', 'cdkMenuClosed: closed'],
  }],
  host: { 'data-slot': 'dropdown-menu-trigger' },
})
export class HlmDropdownMenuTrigger {
  private readonly _cdk = inject(CdkMenuTrigger, { host: true });
  readonly side = input<MenuSide>('bottom');
  readonly align = input<MenuAlign>('start');
  constructor() { effect(() => (this._cdk.menuPosition = positions(this.side(), this.align()))); }
}

@Directive({
  selector: '[hlmDropdownMenuSubTrigger]',
  hostDirectives: [{ directive: CdkMenuTrigger, inputs: ['cdkMenuTriggerFor: hlmDropdownMenuSubTrigger'] }],
  host: { 'data-slot': 'dropdown-menu-sub-trigger' },
})
export class HlmDropdownMenuSubTrigger {
  private readonly _cdk = inject(CdkMenuTrigger, { host: true });
  readonly side = input<MenuSide>('right');
  readonly align = input<MenuAlign>('start');
  constructor() { effect(() => (this._cdk.menuPosition = positions(this.side(), this.align()))); }
}

@Component({
  selector: 'hlm-dropdown-menu, hlm-dropdown-menu-sub',
  hostDirectives: [CdkMenu],
  host: { 'data-slot': 'dropdown-menu', class: 'zdx-menu' },
  template: '<ng-content />',
})
export class HlmDropdownMenu {}

@Directive({ selector: 'hlm-dropdown-menu-group', hostDirectives: [CdkMenuGroup], host: { class: 'zdx-menu-group' } })
export class HlmDropdownMenuGroup {}

@Directive({
  selector: 'button[hlmDropdownMenuItem]',
  hostDirectives: [{ directive: CdkMenuItem, inputs: ['cdkMenuItemDisabled: disabled'], outputs: ['cdkMenuItemTriggered: triggered'] }],
  host: {
    type: 'button', class: 'zdx-menu-item',
    '[attr.data-variant]': 'variant()',
    '[attr.data-inset]': 'inset() ? "" : null',
  },
})
export class HlmDropdownMenuItem {
  readonly variant = input<'default' | 'destructive'>('default');
  readonly inset = input<boolean, BooleanInput>(false, { transform: booleanAttribute });
}

/** Checkbox and radio items keep the menu open by default, so several can be changed at once. */
@Directive({
  selector: 'button[hlmDropdownMenuCheckbox]',
  providers: [{ provide: CdkMenuItem, useExisting: HlmDropdownMenuCheckbox }],
  host: { type: 'button', class: 'zdx-menu-item zdx-menu-check' },
})
export class HlmDropdownMenuCheckbox extends CdkMenuItemCheckbox {
  readonly keepOpen = input<boolean, BooleanInput>(true, { transform: booleanAttribute });
  override trigger() { super.trigger({ keepOpen: this.keepOpen() }); }
}

@Directive({
  selector: 'button[hlmDropdownMenuRadio]',
  providers: [{ provide: CdkMenuItem, useExisting: HlmDropdownMenuRadio }],
  host: { type: 'button', class: 'zdx-menu-item zdx-menu-check' },
})
export class HlmDropdownMenuRadio extends CdkMenuItemRadio {
  readonly keepOpen = input<boolean, BooleanInput>(true, { transform: booleanAttribute });
  override trigger() { super.trigger({ keepOpen: this.keepOpen() }); }
}

@Component({
  selector: 'hlm-dropdown-menu-checkbox-indicator, hlm-dropdown-menu-radio-indicator',
  imports: [NgIcon],
  providers: [provideIcons({ phosphorCheck })],
  host: { class: 'zdx-menu-indicator', 'aria-hidden': 'true' },
  template: '<ng-icon name="phosphorCheck" />',
})
export class HlmDropdownMenuIndicator {}

@Component({
  selector: 'hlm-dropdown-menu-item-sub-indicator',
  imports: [NgIcon],
  providers: [provideIcons({ phosphorCaretRight })],
  host: { class: 'zdx-menu-sub-indicator', 'aria-hidden': 'true' },
  template: '<ng-icon name="phosphorCaretRight" />',
})
export class HlmDropdownMenuItemSubIndicator {}

@Directive({ selector: 'hlm-dropdown-menu-label', host: { class: 'zdx-menu-label', '[attr.data-inset]': 'inset() ? "" : null' } })
export class HlmDropdownMenuLabel {
  readonly inset = input<boolean, BooleanInput>(false, { transform: booleanAttribute });
}

@Directive({ selector: 'hlm-dropdown-menu-separator', host: { class: 'zdx-menu-separator', role: 'separator' } })
export class HlmDropdownMenuSeparator {}

@Directive({ selector: 'hlm-dropdown-menu-shortcut', host: { class: 'zdx-menu-shortcut' } })
export class HlmDropdownMenuShortcut {}

export const HlmDropdownMenuImports = [
  HlmDropdownMenu, HlmDropdownMenuTrigger, HlmDropdownMenuSubTrigger, HlmDropdownMenuGroup, HlmDropdownMenuItem,
  HlmDropdownMenuCheckbox, HlmDropdownMenuRadio, HlmDropdownMenuIndicator, HlmDropdownMenuItemSubIndicator,
  HlmDropdownMenuLabel, HlmDropdownMenuSeparator, HlmDropdownMenuShortcut,
] as const;
