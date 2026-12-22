import { Component, computed, input, signal } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { phosphorArrowDown, phosphorBookmarkSimple, phosphorCaretDown, phosphorCaretUp, phosphorCaretUpDown, phosphorCheck, phosphorFile, phosphorMagnifyingGlass, phosphorMinus, phosphorPlus, phosphorShieldCheck, phosphorTextB, phosphorTextItalic, phosphorUserPlus, phosphorX } from '@ng-icons/phosphor-icons/regular';
import { BrnComboboxPopoverTrigger } from '@spartan-ng/brain/combobox';
import { HlmButtonImports } from './helm/button';
import { HlmDropdownMenuImports } from './helm/dropdown-menu';
import { HlmFormImports } from './helm/forms';
import { HlmDataImports } from './helm/data';
import { HlmInputsImports } from './helm/inputs';
import { HlmOverlaysImports } from './helm/overlays';
import { HlmMenusImports } from './helm/menus';
import { HlmContentImports } from './helm/content';
import { HlmConversationImports } from './helm/conversation';

const icons = provideIcons({ phosphorArrowDown, phosphorBookmarkSimple, phosphorCaretDown, phosphorCaretUp, phosphorCaretUpDown, phosphorCheck, phosphorFile, phosphorMagnifyingGlass, phosphorMinus, phosphorPlus, phosphorShieldCheck, phosphorTextB, phosphorTextItalic, phosphorUserPlus, phosphorX });

@Component({
  selector: 'zdx-demo-autocomplete',
  imports: [HlmInputsImports, BrnComboboxPopoverTrigger, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col" style="min-height:260px"><label class="zdx-label" for="ac">Design tool</label>
 <div brnAutocomplete brnPopover align="start" sideOffset="4" [search]="q()" (searchChange)="q.set($event)">
  <div brnAutocompleteAnchor class="zdx-input-group"><ng-icon name="phosphorMagnifyingGlass" /><input brnAutocompleteInput id="ac" class="zdx-input-group-input" placeholder="Type a tool" /></div>
  <div *brnPopoverContent brnAutocompleteContent class="zdx-listbox"><div brnAutocompleteList>@for (f of matches(); track f) {<div hlmAutocompleteItem [value]="f">{{ f }}</div>}</div>
   @if (!matches().length) {<p class="d-note">No matches. Your text is kept.</p>}</div></div></div>`,
})
export class AutocompleteDemo { readonly fruits = ['Figma', 'Framer', 'Sketch', 'Penpot', 'Axure']; readonly q = signal(''); readonly matches = computed(() => this.fruits.filter((f) => f.toLowerCase().includes(this.q().toLowerCase()))); }

@Component({
  selector: 'zdx-demo-combobox',
  imports: [HlmInputsImports, BrnComboboxPopoverTrigger, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col" style="min-height:280px"><label class="zdx-label" for="cb">Design tool</label>
 <div brnCombobox brnPopover align="start" sideOffset="4" [value]="value()" (valueChange)="value.set($any($event))">
  <div brnComboboxAnchor class="zdx-input-group"><input brnComboboxInput brnComboboxPopoverTrigger [closeOnTriggerClick]="false" id="cb" class="zdx-input-group-input" placeholder="Select a tool" /><button brnComboboxPopoverTrigger class="zdx-calendar-nav" aria-label="Show options"><ng-icon name="phosphorCaretDown" /></button></div>
  <div *brnPopoverContent brnComboboxContent class="zdx-listbox"><p brnComboboxEmpty class="d-note zdx-empty-line">No tool found.</p><div brnComboboxList>@for (f of fruits; track f) {<div hlmComboboxItem [value]="f">{{ f }}<ng-icon class="zdx-option-check" name="phosphorCheck" /></div>}</div></div></div>
 <p class="d-note">Selected: {{ value() ?? 'none' }}</p></div>`,
})
export class ComboboxDemo { readonly fruits = ['Figma', 'Framer', 'Sketch', 'Penpot', 'Axure']; readonly value = signal<string | null>(null); }

@Component({
  selector: 'zdx-demo-nativeselect',
  imports: [HlmInputsImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col"><label hlmLabel for="ns">Time zone</label><select hlmNativeSelect id="ns" [disabled]="disabled()"><optgroup label="Asia"><option>India (IST)</option><option>Japan (JST)</option></optgroup><optgroup label="Europe"><option>London (GMT)</option></optgroup></select></div>`,
})
export class NativeSelectDemo { readonly disabled = input(false); }

@Component({
  selector: 'zdx-demo-inputgroup',
  imports: [HlmInputsImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col"><div hlmInputGroup><span hlmInputGroupAddon><ng-icon name="phosphorMagnifyingGlass" /></span><input hlmInputGroupInput aria-label="Search" placeholder="Search" /><span hlmInputGroupAddon>12 results</span></div>
 <div hlmInputGroup><span hlmInputGroupAddon>https://</span><input hlmInputGroupInput aria-label="Website" placeholder="example.com" /></div>
 <div hlmInputGroup><input hlmInputGroupInput aria-label="Invite by email" placeholder="name@example.com" /><button hlmBtn size="sm">Invite</button></div></div>`,
})
export class InputGroupDemo {  }

@Component({
  selector: 'zdx-demo-inputotp',
  imports: [HlmInputsImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col"><label hlmLabel for="otp">One-time code</label><hlm-input-otp [(value)]="code" /><p class="d-note">{{ code().length }} of 6 digits</p></div>`,
})
export class InputOtpDemo { readonly code = signal(''); }

@Component({
  selector: 'zdx-demo-label',
  imports: [HlmInputsImports, HlmButtonImports, NgIcon, HlmFormImports],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col"><label hlmLabel for="lb">Display name</label><input hlmInput id="lb" /></div>`,
})
export class LabelDemo {  }

@Component({
  selector: 'zdx-demo-slider',
  imports: [HlmInputsImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col"><p class="d-note">Volume: {{ v()[0] }}</p><hlm-slider [(value)]="v" label="Volume" [disabled]="disabled()" /><p class="d-note">Price range: {{ r()[0] }} to {{ r()[1] }}</p><hlm-slider [(value)]="r" label="Price range" [step]="5" [disabled]="disabled()" /></div>`,
})
export class SliderDemo { readonly disabled = input(false); readonly v = signal([40]); readonly r = signal([20, 70]); }

@Component({
  selector: 'zdx-demo-toggle',
  imports: [HlmInputsImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-row"><button hlmToggle aria-label="Bold"><ng-icon name="phosphorTextB" /></button><button hlmToggle state="on"><ng-icon name="phosphorBookmarkSimple" />Saved</button><button hlmToggle disabled>Disabled</button></div>`,
})
export class ToggleDemo {  }

@Component({
  selector: 'zdx-demo-togglegroup',
  imports: [HlmInputsImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col"><div hlmToggleGroup type="single" [nullable]="false" [value]="align()" (valueChange)="align.set($any($event))" aria-label="View"><button hlmToggleGroupItem value="list">List</button><button hlmToggleGroupItem value="board">Board</button><button hlmToggleGroupItem value="calendar">Calendar</button></div><p class="d-note">View: {{ align() }}</p>
 <div hlmToggleGroup type="multiple" aria-label="Text style"><button hlmToggleGroupItem value="b" aria-label="Bold"><ng-icon name="phosphorTextB" /></button><button hlmToggleGroupItem value="i" aria-label="Italic"><ng-icon name="phosphorTextItalic" /></button></div></div>`,
})
export class ToggleGroupDemo { readonly align = signal('list'); }

@Component({
  selector: 'zdx-demo-buttongroup',
  imports: [HlmInputsImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-row"><div hlmButtonGroup aria-label="Message actions"><button hlmBtn variant="outline">Archive</button><button hlmBtn variant="outline">Report</button><button hlmBtn variant="outline">Snooze</button></div><div hlmButtonGroup aria-label="Zoom"><button hlmBtn variant="outline" size="icon" aria-label="Zoom out"><ng-icon name="phosphorMinus" /></button><button hlmBtn variant="outline" size="icon" aria-label="Zoom in"><ng-icon name="phosphorPlus" /></button></div></div>`,
})
export class ButtonGroupDemo {  }

@Component({
  selector: 'zdx-demo-calendar',
  imports: [HlmInputsImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col"><hlm-calendar [(date)]="date" /><p class="d-note">Selected: {{ date()?.toDateString() ?? 'none' }}</p></div>`,
})
export class CalendarDemo { readonly date = signal<Date | undefined>(new Date(2026, 11, 22)); }

@Component({
  selector: 'zdx-demo-datepicker',
  imports: [HlmInputsImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col" style="min-height:380px"><label hlmLabel for="dp">Due date</label><hlm-date-picker buttonId="dp" [disabled]="disabled()" /></div>`,
})
export class DatePickerDemo { readonly disabled = input(false); }

@Component({
  selector: 'zdx-demo-questionnaire',
  imports: [HlmConversationImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col"><form brnQuestionnaire class="zdx-questionnaire" (submit)="$event.preventDefault(); done.set(true)">
 <div brnQuestionnaireProgress class="d-note"></div>
 @for (q of qs; track q.name) {<fieldset brnQuestionnaireItem [name]="q.name" required class="zdx-question"><legend brnQuestionnaireTitle>{{ q.title }}</legend><div brnQuestionnaireChoices class="zdx-choices">@for (c of q.choices; track c) {<label brnQuestionnaireChoice class="zdx-choice" [value]="c"><input brnQuestionnaireChoiceInput /><span brnQuestionnaireChoiceLabel>{{ c }}</span></label>}</div><p brnQuestionnaireError class="zdx-error">Choose an answer to continue.</p></fieldset>}
 <div class="d-row"><button brnQuestionnairePrevious hlmBtn variant="outline" type="button">Back</button><button brnQuestionnaireNext hlmBtn type="button">Next</button><button brnQuestionnaireSubmit hlmBtn type="submit">Send answers</button></div></form>
 @if (done()) {<p class="d-note" role="status">Answers received.</p>}</div>`,
})
export class QuestionnaireDemo { readonly done = signal(false); readonly qs = [{ name: 'role', title: 'What is your role?', choices: ['Designer', 'Developer', 'Product manager'] }, { name: 'goal', title: 'What do you want to do first?', choices: ['Build a prototype', 'Audit a product', 'Document a system'] }]; }

@Component({
  selector: 'zdx-demo-alertdialog',
  imports: [HlmOverlaysImports, HlmButtonImports, HlmFormImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<brn-alert-dialog><brn-alert-dialog-overlay class="zdx-overlay" /><button hlmBtn variant="outline" brnAlertDialogTrigger>Remove member</button>
 <div *brnAlertDialogContent="let ctx" class="zdx-dialog"><div><h2 brnAlertDialogTitle>Remove Dev Shah?</h2><p brnAlertDialogDescription>He loses access to all projects now.</p></div><div class="zdx-dialog-footer"><button hlmBtn variant="outline" (click)="ctx.close()">Cancel</button><button hlmBtn variant="destructive" (click)="ctx.close()">Remove member</button></div></div></brn-alert-dialog>`,
})
export class AlertDialogDemo {  }

@Component({
  selector: 'zdx-demo-sheet',
  imports: [HlmOverlaysImports, HlmButtonImports, HlmFormImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-row"><brn-sheet side="right"><brn-sheet-overlay class="zdx-overlay" /><button hlmBtn variant="outline" brnSheetTrigger>Open right</button><div *brnSheetContent="let ctx" class="zdx-sheet" data-side="right"><div><h2 brnSheetTitle>Edit profile</h2><p brnSheetDescription>Changes apply to your public profile.</p></div><div hlmField><label hlmFieldLabel for="sheet-right">Name</label><input hlmInput id="sheet-right" value="Asha Rao" /></div><div class="zdx-dialog-footer"><button hlmBtn brnSheetClose>Save changes</button></div></div></brn-sheet><brn-sheet side="left"><brn-sheet-overlay class="zdx-overlay" /><button hlmBtn variant="outline" brnSheetTrigger>Open left</button><div *brnSheetContent="let ctx" class="zdx-sheet" data-side="left"><div><h2 brnSheetTitle>Edit profile</h2><p brnSheetDescription>Changes apply to your public profile.</p></div><div hlmField><label hlmFieldLabel for="sheet-left">Name</label><input hlmInput id="sheet-left" value="Asha Rao" /></div><div class="zdx-dialog-footer"><button hlmBtn brnSheetClose>Save changes</button></div></div></brn-sheet></div>`,
})
export class SheetDemo {  }

@Component({
  selector: 'zdx-demo-drawer',
  imports: [HlmOverlaysImports, HlmButtonImports, HlmFormImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-row"><brn-drawer direction="bottom"><brn-drawer-overlay class="zdx-overlay" /><button hlmBtn variant="outline" brnDrawerTrigger>Open bottom</button><div *brnDrawerContent="let ctx" class="zdx-drawer" data-side="bottom"><div brnDrawerHandle class="zdx-drawer-handle"></div><div><h2 brnDrawerTitle>Edit profile</h2><p brnDrawerDescription>Changes apply to your public profile.</p></div><div hlmField><label hlmFieldLabel for="drawer-bottom">Name</label><input hlmInput id="drawer-bottom" value="Asha Rao" /></div><div class="zdx-dialog-footer"><button hlmBtn brnDrawerClose>Save changes</button></div></div></brn-drawer></div>`,
})
export class DrawerDemo {  }

@Component({
  selector: 'zdx-demo-hovercard',
  imports: [HlmOverlaysImports, HlmButtonImports, HlmFormImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-row" style="min-height:180px;align-items:flex-start"><brn-hover-card><button hlmBtn variant="link" brnHoverCardTrigger>@asha</button><div *brnHoverCardContent class="zdx-popover"><strong>Asha Rao</strong><p>Product designer in Pune. Joined March 2024.</p></div></brn-hover-card></div>`,
})
export class HoverCardDemo {  }

@Component({
  selector: 'zdx-demo-spinner',
  imports: [HlmOverlaysImports, HlmButtonImports],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-row"><span hlmSpinner></span><button hlmBtn disabled><span class="zdx-spinner" aria-hidden="true"></span>Saving</button><button hlmBtn variant="outline" disabled><span class="zdx-spinner" aria-hidden="true"></span>Loading</button></div>`,
})
export class SpinnerDemo {  }

@Component({
  selector: 'zdx-demo-command',
  imports: [HlmMenusImports, HlmButtonImports, HlmDropdownMenuImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col"><div hlmCommand class="zdx-command"><div class="zdx-command-search"><ng-icon name="phosphorMagnifyingGlass" /><input brnCommandInput aria-label="Search commands" placeholder="Type a command" /></div>
 <div brnCommandList aria-label="Commands"><p *brnCommandEmpty class="d-note zdx-empty-line">No results.</p><div brnCommandGroup><div class="zdx-menu-heading">Actions</div>@for (c of cmds; track c.n) {<button hlmCommandItem [value]="c.n" (selected)="last.set(c.n)"><span>{{ c.n }}</span><span class="zdx-shortcut">{{ c.k }}</span></button>}</div></div></div><p class="d-note" role="status">Last run: {{ last() || 'none' }}</p></div>`,
})
export class CommandDemo { readonly last = signal(''); readonly cmds = [{ n: 'New file', k: 'N' }, { n: 'Invite member', k: 'I' }, { n: 'Open settings', k: ',' }]; }

@Component({
  selector: 'zdx-demo-contextmenu',
  imports: [HlmMenusImports, HlmButtonImports, HlmDropdownMenuImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col" style="min-height:260px"><div hlmContextArea [cdkContextMenuTriggerFor]="menu">Right-click here, or focus and press Shift F10</div><ng-template #menu><hlm-dropdown-menu><button hlmDropdownMenuItem (triggered)="last.set('Copy')">Copy</button><button hlmDropdownMenuItem (triggered)="last.set('Duplicate')">Duplicate</button><hlm-dropdown-menu-separator /><button hlmDropdownMenuItem variant="destructive" (triggered)="last.set('Delete')">Delete</button></hlm-dropdown-menu></ng-template><p class="d-note" role="status">Chosen: {{ last() || 'none' }}</p></div>`,
})
export class ContextMenuDemo { readonly last = signal(''); }

@Component({
  selector: 'zdx-demo-menubar',
  imports: [HlmMenusImports, HlmButtonImports, HlmDropdownMenuImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col" style="min-height:240px"><div hlmMenubar aria-label="Editor">@for (m of menus; track m) {<button hlmMenubarTrigger [cdkMenuTriggerFor]="menu">{{ m }}</button>}</div><ng-template #menu><hlm-dropdown-menu><button hlmDropdownMenuItem (triggered)="last.set('Copy')">Copy</button><button hlmDropdownMenuItem (triggered)="last.set('Duplicate')">Duplicate</button><hlm-dropdown-menu-separator /><button hlmDropdownMenuItem variant="destructive" (triggered)="last.set('Delete')">Delete</button></hlm-dropdown-menu></ng-template><p class="d-note" role="status">Chosen: {{ last() || 'none' }}</p></div>`,
})
export class MenubarDemo { readonly last = signal(''); readonly menus = ['File', 'Edit', 'View']; }

@Component({
  selector: 'zdx-demo-navigationmenu',
  imports: [HlmMenusImports, HlmButtonImports, HlmDropdownMenuImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<nav brnNavigationMenu class="zdx-navmenu" aria-label="Site" style="min-height:220px"><ul brnNavigationMenuList class="zdx-navmenu-list">@for (s of sections; track s.t) {<li brnNavigationMenuItem [id]="s.t"><button brnNavigationMenuTrigger class="zdx-menubar-trigger">{{ s.t }}<ng-icon name="phosphorCaretDown" /></button><div *brnNavigationMenuContent class="zdx-popover">@for (l of s.links; track l) {<a brnNavigationMenuLink class="zdx-sidebar-item" href="#navigation-menu">{{ l }}</a>}</div></li>}<li brnNavigationMenuItem id="pricing"><a brnNavigationMenuLink class="zdx-menubar-trigger" href="#navigation-menu">Pricing</a></li></ul></nav>`,
})
export class NavigationMenuDemo { readonly sections = [{ t: 'Product', links: ['Overview', 'Integrations', 'Changelog'] }, { t: 'Resources', links: ['Guides', 'Help centre'] }]; }

@Component({
  selector: 'zdx-demo-aspectratio',
  imports: [HlmContentImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col"><hlm-aspect-ratio [ratio]="+ratio()"><div class="d-fill">{{ label() }}</div></hlm-aspect-ratio></div>`,
})
export class AspectRatioDemo { readonly ratio = input<number | string>(16 / 9); readonly label = computed(() => 'Ratio ' + (+this.ratio()).toFixed(2)); }

@Component({
  selector: 'zdx-demo-carousel',
  imports: [HlmContentImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col"><hlm-carousel [slides]="['Discover', 'Define', 'Develop', 'Deliver']" label="Design phases" /></div>`,
})
export class CarouselDemo {  }

@Component({
  selector: 'zdx-demo-chart',
  imports: [HlmContentImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col" style="max-width:520px"><hlm-chart [type]="type()" [data]="data" label="Tasks completed per month" /></div>`,
})
export class ChartDemo { readonly type = input<'bar' | 'line'>('bar'); readonly data = [{ label: 'Jul', value: 32 }, { label: 'Aug', value: 48 }, { label: 'Sep', value: 41 }, { label: 'Oct', value: 66 }, { label: 'Nov', value: 58 }, { label: 'Dec', value: 74 }]; }

@Component({
  selector: 'zdx-demo-codeblock',
  imports: [HlmContentImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col" style="max-width:520px"><hlm-code-block title="button.html" [code]="code" /></div>`,
})
export class CodeBlockDemo { readonly code = '<button hlmBtn>Save changes</button>\n<button hlmBtn variant="outline">Cancel</button>'; }

@Component({
  selector: 'zdx-demo-collapsible',
  imports: [HlmContentImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col"><div brnCollapsible class="zdx-collapsible"><div class="d-row" style="justify-content:space-between"><strong>3 linked files</strong><button brnCollapsibleTrigger hlmBtn variant="ghost" size="icon-sm" aria-label="Toggle files"><ng-icon name="phosphorCaretUpDown" /></button></div><div class="zdx-box">brief.pdf</div><div brnCollapsibleContent class="zdx-collapsible-body"><div class="zdx-box">flows.fig</div><div class="zdx-box">research.csv</div></div></div></div>`,
})
export class CollapsibleDemo {  }

@Component({
  selector: 'zdx-demo-datatable',
  imports: [HlmContentImports, HlmDataImports, HlmFormImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-wide"><input hlmInput type="search" aria-label="Filter projects" placeholder="Filter by project" style="max-width:240px" (input)="q.set($any($event.target).value); page.set(0)" />
 <div hlmTableContainer aria-label="Projects"><table hlmTable><thead><tr><th scope="col"><hlm-checkbox inputId="all" [checked]="allChecked()" [indeterminate]="someChecked()" (checkedChange)="toggleAll($event)" /><label for="all" class="zdx-sr">Select all on this page</label></th>
  @for (c of cols; track c.k) {<th scope="col" [class.num]="c.k === 'f'" [attr.aria-sort]="sort() === c.k ? (asc() ? 'ascending' : 'descending') : null"><button type="button" class="zdx-sort" (click)="by(c.k)">{{ c.t }}<ng-icon [name]="sort() !== c.k ? 'phosphorCaretUpDown' : asc() ? 'phosphorCaretUp' : 'phosphorCaretDown'" /></button></th>}</tr></thead>
  <tbody>@for (r of visible(); track r.n) {<tr [attr.aria-selected]="picked().has(r.n)"><td><hlm-checkbox [inputId]="'r' + r.n" [checked]="picked().has(r.n)" (checkedChange)="toggle(r.n, $event)" /><label [for]="'r' + r.n" class="zdx-sr">Select {{ r.n }}</label></td><td>{{ r.n }}</td><td>{{ r.o }}</td><td class="num">{{ r.f }}</td></tr>} @empty {<tr><td colspan="4">No matching projects.</td></tr>}</tbody></table></div>
 <div class="d-row" style="justify-content:space-between"><span class="d-note" role="status">{{ picked().size }} of {{ rows.length }} selected</span><span class="d-row"><button hlmBtn variant="outline" size="sm" [disabled]="page() === 0" (click)="page.set(page() - 1)">Previous</button><button hlmBtn variant="outline" size="sm" [disabled]="page() >= pages() - 1" (click)="page.set(page() + 1)">Next</button></span></div></div>`,
})
export class DataTableDemo { readonly cols = [{ k: 'n' as const, t: 'Project' }, { k: 'o' as const, t: 'Owner' }, { k: 'f' as const, t: 'Files' }];
  readonly rows = [{ n: 'Atlas', o: 'Asha Rao', f: 12 }, { n: 'Borealis', o: 'Dev Shah', f: 8 }, { n: 'Cirrus', o: 'Mina Cho', f: 3 }, { n: 'Delta', o: 'Leo Grant', f: 21 }, { n: 'Ember', o: 'Asha Rao', f: 5 }, { n: 'Fjord', o: 'Dev Shah', f: 17 }];
  readonly q = signal(''); readonly sort = signal<'n' | 'o' | 'f'>('n'); readonly asc = signal(true); readonly page = signal(0); readonly picked = signal(new Set<string>());
  readonly filtered = computed(() => { const k = this.sort(), s = this.asc() ? 1 : -1; return this.rows.filter((r) => r.n.toLowerCase().includes(this.q().toLowerCase())).sort((a, b) => (a[k] > b[k] ? s : a[k] < b[k] ? -s : 0)); });
  readonly pages = computed(() => Math.max(1, Math.ceil(this.filtered().length / 4)));
  readonly visible = computed(() => this.filtered().slice(this.page() * 4, this.page() * 4 + 4));
  readonly allChecked = computed(() => this.visible().length > 0 && this.visible().every((r) => this.picked().has(r.n)));
  readonly someChecked = computed(() => !this.allChecked() && this.visible().some((r) => this.picked().has(r.n)));
  by(k: 'n' | 'o' | 'f') { this.asc.set(this.sort() === k ? !this.asc() : true); this.sort.set(k); }
  toggle(n: string, on: boolean) { const s = new Set(this.picked()); on ? s.add(n) : s.delete(n); this.picked.set(s); }
  toggleAll(on: boolean) { const s = new Set(this.picked()); this.visible().forEach((r) => (on ? s.add(r.n) : s.delete(r.n))); this.picked.set(s); } }

@Component({
  selector: 'zdx-demo-item',
  imports: [HlmContentImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col"><div hlmItem><div hlmItemMedia><ng-icon name="phosphorShieldCheck" /></div><div hlmItemContent><div hlmItemTitle>Two-step sign-in</div><div hlmItemDescription>Add a second check when you sign in.</div></div><div hlmItemActions><button hlmBtn variant="outline" size="sm">Turn on</button></div></div>
 <div hlmItem><div hlmItemMedia><ng-icon name="phosphorFile" /></div><div hlmItemContent><div hlmItemTitle>research-plan.pdf</div><div hlmItemDescription>Updated yesterday</div></div></div></div>`,
})
export class ItemDemo {  }

@Component({
  selector: 'zdx-demo-kbd',
  imports: [HlmContentImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-row"><kbd hlmKbd>Ctrl</kbd><kbd hlmKbd>K</kbd><span class="d-note">opens search</span><kbd hlmKbd>Esc</kbd><span class="d-note">closes it</span></div>`,
})
export class KbdDemo {  }

@Component({
  selector: 'zdx-demo-resizable',
  imports: [HlmContentImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col" style="max-width:560px"><div brnResizableGroup class="zdx-resizable"><div brnResizablePanel [defaultSize]="35" [minSize]="20"><div class="d-fill">Layers</div></div><div brnResizeHandle class="zdx-resize-handle" aria-label="Resize panels"></div><div brnResizablePanel [defaultSize]="65"><div class="d-fill">Canvas</div></div></div></div>`,
})
export class ResizableDemo {  }

@Component({
  selector: 'zdx-demo-scrollarea',
  imports: [HlmContentImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col"><div hlmScrollArea aria-label="Versions" style="height:180px">@for (v of versions; track v) {<div class="zdx-scroll-row">{{ v }}</div>}</div></div>`,
})
export class ScrollAreaDemo { readonly versions = Array.from({ length: 20 }, (_, i) => 'Version 2.' + (20 - i)); }

@Component({
  selector: 'zdx-demo-separator',
  imports: [HlmContentImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col"><strong class="d-label">Zadex</strong><div hlmSeparator></div><div class="d-row d-note" style="height:20px"><span>Docs</span><div hlmSeparator orientation="vertical"></div><span>Tokens</span><div hlmSeparator orientation="vertical"></div><span>Components</span></div></div>`,
})
export class SeparatorDemo {  }

@Component({
  selector: 'zdx-demo-attachment',
  imports: [HlmConversationImports, HlmButtonImports, HlmDataImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col"><div hlmAttachment><div hlmAttachmentMedia><ng-icon name="phosphorFile" /></div><div hlmAttachmentContent><div hlmAttachmentTitle>interview-notes.pdf</div><div hlmAttachmentDescription>PDF, 240 KB</div></div><button hlmBtn variant="ghost" size="icon-sm" aria-label="Remove interview-notes.pdf"><ng-icon name="phosphorX" /></button></div>
 <div hlmAttachment aria-busy="true"><div hlmAttachmentMedia><span class="zdx-spinner" aria-hidden="true"></span></div><div hlmAttachmentContent><div hlmAttachmentTitle>screens.zip</div><div hlmAttachmentDescription>Uploading, 40%</div></div></div></div>`,
})
export class AttachmentDemo {  }

@Component({
  selector: 'zdx-demo-bubble',
  imports: [HlmConversationImports, HlmButtonImports, HlmDataImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col"><div hlmBubble>Can you summarise the research?</div><div hlmBubble variant="default" style="align-self:flex-end">Here are the three main findings.</div><div hlmBubble variant="outline">Draft, not sent yet.<div hlmBubbleReactions>👍 2</div></div><div hlmBubble variant="destructive">Message failed to send.</div></div>`,
})
export class BubbleDemo {  }

@Component({
  selector: 'zdx-demo-marker',
  imports: [HlmConversationImports, HlmButtonImports, HlmDataImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col"><div hlmMarker>Today</div><div hlmMarker><ng-icon name="phosphorUserPlus" />Mina joined the conversation</div><div hlmMarker role="status"><span class="zdx-spinner" aria-hidden="true"></span>Thinking</div></div>`,
})
export class MarkerDemo {  }

@Component({
  selector: 'zdx-demo-message',
  imports: [HlmConversationImports, HlmButtonImports, HlmDataImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col" style="max-width:520px"><div hlmMessage><hlm-avatar name="Zadex AI" size="sm" /><div hlmMessageContent><div hlmMessageHeader>Assistant · 10:02</div><div hlmBubble>I grouped the notes into three themes.</div></div></div><div hlmMessage align="end"><hlm-avatar name="Asha Rao" size="sm" /><div hlmMessageContent><div hlmBubble variant="default">Show me the first one.</div><div hlmMessageFooter>Read</div></div></div></div>`,
})
export class MessageDemo {  }

@Component({
  selector: 'zdx-demo-messagescroller',
  imports: [HlmConversationImports, HlmButtonImports, HlmDataImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col" style="max-width:520px"><div brnMessageScrollerProvider [autoScroll]="true" defaultScrollPosition="end"><div brnMessageScroller class="zdx-scroller"><div brnMessageScrollerViewport class="zdx-scroller-viewport" aria-label="Conversation"><div brnMessageScrollerContent class="zdx-scroller-content">@for (m of msgs(); track m.id) {<div brnMessageScrollerItem [messageId]="m.id"><div hlmMessage [align]="m.me ? 'end' : 'start'"><div hlmMessageContent><div hlmBubble [variant]="m.me ? 'default' : 'muted'">{{ m.t }}</div></div></div></div>}</div></div>
 <button brnMessageScrollerButton class="zdx-scroll-button" direction="end" aria-label="Jump to latest"><ng-icon name="phosphorArrowDown" /></button></div></div><button hlmBtn variant="outline" (click)="add()">Add message</button></div>`,
})
export class MessageScrollerDemo { readonly msgs = signal(Array.from({ length: 12 }, (_, i) => ({ id: 'm' + i, me: i % 2 === 1, t: 'Message ' + (i + 1) }))); add() { this.msgs.update((l) => [...l, { id: 'm' + l.length, me: l.length % 2 === 1, t: 'Message ' + (l.length + 1) }]); } }

@Component({
  selector: 'zdx-demo-trace',
  imports: [HlmConversationImports, HlmButtonImports, HlmDataImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col"><div brnCollapsible [expanded]="true"><button brnCollapsibleTrigger hlmBtn variant="ghost" size="sm"><ng-icon name="phosphorCaretUpDown" />Worked for 12 seconds</button><div brnCollapsibleContent class="zdx-collapsible-body"><ol hlmTrace><li hlmTraceStep>Searched 24 interview notes</li><li hlmTraceStep>Grouped quotes by theme</li><li hlmTraceStep status="running" aria-current="step">Writing the summary</li><li hlmTraceStep status="pending">Check sources</li></ol></div></div></div>`,
})
export class TraceDemo {  }

export const extraDemos = {Autocomplete: AutocompleteDemo, Combobox: ComboboxDemo, NativeSelect: NativeSelectDemo, InputGroup: InputGroupDemo, InputOtp: InputOtpDemo, Label: LabelDemo, Slider: SliderDemo, Toggle: ToggleDemo, ToggleGroup: ToggleGroupDemo, ButtonGroup: ButtonGroupDemo, Calendar: CalendarDemo, DatePicker: DatePickerDemo, Questionnaire: QuestionnaireDemo, AlertDialog: AlertDialogDemo, Sheet: SheetDemo, Drawer: DrawerDemo, HoverCard: HoverCardDemo, Spinner: SpinnerDemo, Command: CommandDemo, ContextMenu: ContextMenuDemo, Menubar: MenubarDemo, NavigationMenu: NavigationMenuDemo, AspectRatio: AspectRatioDemo, Carousel: CarouselDemo, Chart: ChartDemo, CodeBlock: CodeBlockDemo, Collapsible: CollapsibleDemo, DataTable: DataTableDemo, Item: ItemDemo, Kbd: KbdDemo, Resizable: ResizableDemo, ScrollArea: ScrollAreaDemo, Separator: SeparatorDemo, Attachment: AttachmentDemo, Bubble: BubbleDemo, Marker: MarkerDemo, Message: MessageDemo, MessageScroller: MessageScrollerDemo, Trace: TraceDemo};
