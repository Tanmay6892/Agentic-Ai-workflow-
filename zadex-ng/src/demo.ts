import { Component, input, signal } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { phosphorArrowRight, phosphorCopy, phosphorDotsThree, phosphorCaretDown, phosphorGear, phosphorPencilSimple, phosphorPlus, phosphorSignOut, phosphorTrash, phosphorUser, phosphorUserPlus } from '@ng-icons/phosphor-icons/regular';
import { ButtonSize, ButtonVariant, HlmButtonImports } from '@zadex/helm/button';
import { HlmDropdownMenuImports, MenuAlign, MenuSide } from '@zadex/helm/dropdown-menu';

const icons = provideIcons({ phosphorArrowRight, phosphorCopy, phosphorDotsThree, phosphorCaretDown, phosphorGear, phosphorPencilSimple, phosphorPlus, phosphorSignOut, phosphorTrash, phosphorUser, phosphorUserPlus });

@Component({
  selector: 'zdx-button-demo',
  imports: [HlmButtonImports, NgIcon],
  providers: [icons],
  template: `
    @switch (view()) {
      @case ('variants') {
        @for (v of variants; track v) { <button hlmBtn [variant]="v">{{ v === 'default' ? 'Primary' : title(v) }}</button> }
      }
      @case ('sizes') {
        <button hlmBtn size="xs">Extra small</button><button hlmBtn size="sm">Small</button><button hlmBtn>Default</button><button hlmBtn size="lg">Large</button>
        @for (s of iconSizes; track s) { <button hlmBtn variant="outline" [size]="s" aria-label="Add"><ng-icon name="phosphorPlus" /></button> }
      }
      @case ('states') {
        <button hlmBtn><ng-icon data-icon="inline-start" name="phosphorPlus" />New project</button>
        <button hlmBtn variant="outline">Continue<ng-icon data-icon="inline-end" name="phosphorArrowRight" /></button>
        <button hlmBtn disabled><span class="zdx-spinner" data-icon="inline-start" aria-hidden="true"></span>Saving</button>
        <button hlmBtn disabled>Disabled</button>
        <button hlmBtn variant="outline" disabled>Disabled</button>
        <a hlmBtn variant="link" href="#button">Link button</a>
      }
      @default {
        <button hlmBtn [variant]="variant()" [size]="size()" [disabled]="disabled() || loading()" [attr.aria-label]="size().startsWith('icon') ? label() : null">
          @if (loading()) { <span class="zdx-spinner" aria-hidden="true"></span> }
          @if (size().startsWith('icon')) { @if (!loading()) { <ng-icon name="phosphorPlus" /> } } @else { {{ label() }} }
        </button>
      }
    }`,
  host: { style: 'display:flex;flex-wrap:wrap;gap:12px;align-items:center' },
})
export class ButtonDemo {
  readonly view = input('playground');
  readonly variant = input<ButtonVariant>('default');
  readonly size = input<ButtonSize>('default');
  readonly disabled = input(false);
  readonly loading = input(false);
  readonly label = input('Button');
  readonly variants: ButtonVariant[] = ['default', 'outline', 'secondary', 'ghost', 'destructive', 'link'];
  readonly iconSizes: ButtonSize[] = ['icon-xs', 'icon-sm', 'icon', 'icon-lg'];
  title(s: string) { return s[0].toUpperCase() + s.slice(1); }
}

@Component({
  selector: 'zdx-dropdown-demo',
  imports: [HlmButtonImports, HlmDropdownMenuImports, NgIcon],
  providers: [icons],
  template: `
    <button hlmBtn variant="outline" [hlmDropdownMenuTrigger]="account" [side]="side()" [align]="align()">Account<ng-icon name="phosphorCaretDown" /></button>
    <ng-template #account>
      <hlm-dropdown-menu>
        <hlm-dropdown-menu-label>My account</hlm-dropdown-menu-label>
        <hlm-dropdown-menu-group>
          <button hlmDropdownMenuItem (triggered)="last.set('Profile')"><ng-icon name="phosphorUser" />Profile<hlm-dropdown-menu-shortcut>⇧⌘P</hlm-dropdown-menu-shortcut></button>
          <button hlmDropdownMenuItem (triggered)="last.set('Settings')"><ng-icon name="phosphorGear" />Settings<hlm-dropdown-menu-shortcut>⌘,</hlm-dropdown-menu-shortcut></button>
          <button hlmDropdownMenuItem [hlmDropdownMenuSubTrigger]="invite"><ng-icon name="phosphorUserPlus" />Invite users<hlm-dropdown-menu-item-sub-indicator /></button>
          <button hlmDropdownMenuItem disabled>API access</button>
        </hlm-dropdown-menu-group>
        <hlm-dropdown-menu-separator />
        <button hlmDropdownMenuItem (triggered)="last.set('Log out')"><ng-icon name="phosphorSignOut" />Log out</button>
      </hlm-dropdown-menu>
    </ng-template>
    <ng-template #invite>
      <hlm-dropdown-menu-sub>
        <button hlmDropdownMenuItem (triggered)="last.set('Email invite')">Email</button>
        <button hlmDropdownMenuItem (triggered)="last.set('Invite link copied')">Copy link</button>
      </hlm-dropdown-menu-sub>
    </ng-template>

    <button hlmBtn variant="outline" [hlmDropdownMenuTrigger]="view">View options<ng-icon name="phosphorCaretDown" /></button>
    <ng-template #view>
      <hlm-dropdown-menu>
        <hlm-dropdown-menu-label>Panels</hlm-dropdown-menu-label>
        <button hlmDropdownMenuCheckbox [cdkMenuItemChecked]="status()" (cdkMenuItemTriggered)="status.set(!status())"><hlm-dropdown-menu-checkbox-indicator />Status bar</button>
        <button hlmDropdownMenuCheckbox [cdkMenuItemChecked]="activity()" (cdkMenuItemTriggered)="activity.set(!activity())"><hlm-dropdown-menu-checkbox-indicator />Activity bar</button>
        <hlm-dropdown-menu-separator />
        <hlm-dropdown-menu-label>Density</hlm-dropdown-menu-label>
        <hlm-dropdown-menu-group>
          @for (d of densities; track d) {
            <button hlmDropdownMenuRadio [cdkMenuItemChecked]="density() === d" (cdkMenuItemTriggered)="density.set(d)"><hlm-dropdown-menu-radio-indicator />{{ d }}</button>
          }
        </hlm-dropdown-menu-group>
      </hlm-dropdown-menu>
    </ng-template>

    <button hlmBtn variant="ghost" size="icon" aria-label="Row actions" [hlmDropdownMenuTrigger]="row" align="end"><ng-icon name="phosphorDotsThree" /></button>
    <ng-template #row>
      <hlm-dropdown-menu>
        <button hlmDropdownMenuItem (triggered)="last.set('Edit')"><ng-icon name="phosphorPencilSimple" />Edit</button>
        <button hlmDropdownMenuItem (triggered)="last.set('Duplicate')"><ng-icon name="phosphorCopy" />Duplicate</button>
        <hlm-dropdown-menu-separator />
        <button hlmDropdownMenuItem variant="destructive" (triggered)="last.set('Delete')"><ng-icon name="phosphorTrash" />Delete</button>
      </hlm-dropdown-menu>
    </ng-template>
    <span role="status" style="font:12px var(--font-sans);color:var(--color-text-subtle)">{{ last() ? 'Selected: ' + last() : '' }}</span>`,
  host: { style: 'display:flex;flex-wrap:wrap;gap:12px;align-items:center' },
})
export class DropdownDemo {
  readonly side = input<MenuSide>('bottom');
  readonly align = input<MenuAlign>('start');
  readonly last = signal('');
  readonly status = signal(true);
  readonly activity = signal(false);
  readonly density = signal('Comfortable');
  readonly densities = ['Compact', 'Comfortable'];
}
