// Zadex helm layer for feedback components. Behaviour: @spartan-ng/brain.
import { Component, Directive, input } from '@angular/core';
import { BrnDialog, BrnDialogClose, BrnDialogContent, BrnDialogDescription, BrnDialogOverlay, BrnDialogTitle, BrnDialogTrigger } from '@spartan-ng/brain/dialog';
import { BrnPopover, BrnPopoverContent, BrnPopoverTrigger } from '@spartan-ng/brain/popover';
import { BrnTooltip, provideBrnTooltipDefaultOptions } from '@spartan-ng/brain/tooltip';
import { BrnProgress, BrnProgressIndicator } from '@spartan-ng/brain/progress';
import { BrnSonnerToaster } from '@spartan-ng/brain/sonner';

@Directive({ selector: '[hlmAlert]', host: { class: 'zdx-alert', '[attr.data-variant]': 'variant()', '[attr.role]': 'variant() === "danger" || variant() === "warning" ? "alert" : "status"' } })
export class HlmAlert { readonly variant = input<'default' | 'info' | 'success' | 'warning' | 'danger'>('default'); }
@Directive({ selector: '[hlmAlertTitle]', host: { class: 'zdx-alert-title' } }) export class HlmAlertTitle {}
@Directive({ selector: '[hlmAlertDescription]', host: { class: 'zdx-alert-description' } }) export class HlmAlertDescription {}

@Directive({
  selector: '[hlmTooltip]',
  providers: [provideBrnTooltipDefaultOptions({ tooltipContentClasses: 'zdx-tooltip', svgClasses: 'zdx-tooltip-arrow', arrowClasses: () => 'zdx-tooltip-arrow' })],
  hostDirectives: [{ directive: BrnTooltip, inputs: ['brnTooltip: hlmTooltip', 'position', 'showDelay', 'hideDelay', 'tooltipDisabled'] }],
})
export class HlmTooltip {}

@Component({
  selector: 'hlm-progress',
  imports: [BrnProgress, BrnProgressIndicator],
  host: { class: 'zdx-progress-host' },
  template: `<brn-progress class="zdx-progress" [value]="value()" [max]="100" [attr.aria-label]="label()"><brn-progress-indicator class="zdx-progress-bar" [style.width.%]="value() ?? 40" [attr.data-indeterminate]="value() === null ? '' : null" /></brn-progress>`,
})
export class HlmProgress { readonly value = input<number | null>(0); readonly label = input('Progress'); }

@Directive({ selector: '[hlmSkeleton]', host: { class: 'zdx-skeleton', 'aria-hidden': 'true' } }) export class HlmSkeleton {}
@Directive({ selector: '[hlmDialogFooter]', host: { class: 'zdx-dialog-footer' } }) export class HlmDialogFooter {}

export const HlmFeedbackImports = [HlmAlert, HlmAlertTitle, HlmAlertDescription, HlmTooltip, HlmProgress, HlmSkeleton, HlmDialogFooter,
  BrnDialog, BrnDialogTrigger, BrnDialogContent, BrnDialogOverlay, BrnDialogTitle, BrnDialogDescription, BrnDialogClose,
  BrnPopover, BrnPopoverTrigger, BrnPopoverContent, BrnSonnerToaster] as const;
