// Toast: Zadex helm layer over @spartan-ng/brain/sonner.
import { Component, input } from '@angular/core';
import { BrnSonnerToaster, toast } from '@spartan-ng/brain/sonner';

export { toast };

@Component({
  selector: 'hlm-toaster',
  imports: [BrnSonnerToaster],
  host: { class: 'zdx-contents' },
  template: '<brn-sonner-toaster [position]="position()" [duration]="duration()" [closeButton]="closeButton()" />',
})
export class HlmToaster {
  readonly position = input<'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'>('bottom-right');
  readonly duration = input(4000);
  readonly closeButton = input(false);
}

export const HlmToastImports = [HlmToaster] as const;
