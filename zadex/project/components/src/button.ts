// Zadex helm layer for Button. Behaviour: @spartan-ng/brain. Styling: src/styles/button.css.
import { Directive, input } from '@angular/core';
import { BrnButton } from '@spartan-ng/brain/button';

export type ButtonVariant = 'default' | 'outline' | 'secondary' | 'ghost' | 'destructive' | 'link';
export type ButtonSize = 'xs' | 'sm' | 'default' | 'lg' | 'icon-xs' | 'icon-sm' | 'icon' | 'icon-lg';

@Directive({
  selector: 'button[hlmBtn], a[hlmBtn]',
  hostDirectives: [{ directive: BrnButton, inputs: ['disabled'] }],
  host: {
    'data-slot': 'button',
    class: 'zdx-btn',
    '[attr.data-variant]': 'variant()',
    '[attr.data-size]': 'size()',
  },
})
export class HlmButton {
  readonly variant = input<ButtonVariant>('default');
  readonly size = input<ButtonSize>('default');
}

export const HlmButtonImports = [HlmButton] as const;
