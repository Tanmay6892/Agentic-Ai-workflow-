// Zadex helm layer. Behaviour: @spartan-ng/brain or Angular CDK.
import { Component, Directive } from '@angular/core';






@Directive({ selector: '[hlmSpinner]', host: { class: 'zdx-spin', role: 'status', '[attr.aria-label]': '"Loading"' } }) export class HlmSpinner {}

export const HlmOverlaysImports = [HlmSpinner] as const;
