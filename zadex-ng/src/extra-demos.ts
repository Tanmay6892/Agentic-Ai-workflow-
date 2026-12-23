import { columnFilteringFeature, columnVisibilityFeature, createColumnHelper, createFilteredRowModel, createPaginatedRowModel, createSortedRowModel, filterFn_includesString, injectTable, rowPaginationFeature, rowSelectionFeature, rowSortingFeature, sortFn_alphanumeric, sortFn_basic, tableFeatures } from '@tanstack/angular-table';
import { HlmAlertDialogImports } from '@zadex/helm/alert-dialog';
import { HlmAutocompleteImports } from '@zadex/helm/autocomplete';
import { HlmCollapsibleImports } from '@zadex/helm/collapsible';
import { HlmComboboxImports } from '@zadex/helm/combobox';
import { HlmCommandImports } from '@zadex/helm/command';
import { HlmDrawerImports } from '@zadex/helm/drawer';
import { HlmHoverCardImports } from '@zadex/helm/hover-card';
import { HlmMessageScrollerImports } from '@zadex/helm/message-scroller';
import { HlmNavigationMenuImports } from '@zadex/helm/navigation-menu';
import { HlmQuestionnaireImports } from '@zadex/helm/questionnaire';
import { HlmResizableImports } from '@zadex/helm/resizable';
import { HlmSheetImports } from '@zadex/helm/sheet';
import { Component, computed, input, signal } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { phosphorArrowDown, phosphorBookmarkSimple, phosphorCaretDown, phosphorCaretUp, phosphorCaretUpDown, phosphorCheck, phosphorFile, phosphorMagnifyingGlass, phosphorMinus, phosphorPlus, phosphorShieldCheck, phosphorTextB, phosphorTextItalic, phosphorUserPlus, phosphorX } from '@ng-icons/phosphor-icons/regular';
import { HlmButtonImports } from '@zadex/helm/button';
import { HlmDropdownMenuImports } from '@zadex/helm/dropdown-menu';
import { HlmFormImports } from '@zadex/helm/forms';
import { HlmDataImports } from '@zadex/helm/data';
import { HlmInputsImports } from '@zadex/helm/inputs';
import { HlmOverlaysImports } from '@zadex/helm/overlays';
import { HlmMenusImports } from '@zadex/helm/menus';
import { HlmContentImports } from '@zadex/helm/content';
import { HlmConversationImports } from '@zadex/helm/conversation';

const icons = provideIcons({ phosphorArrowDown, phosphorBookmarkSimple, phosphorCaretDown, phosphorCaretUp, phosphorCaretUpDown, phosphorCheck, phosphorFile, phosphorMagnifyingGlass, phosphorMinus, phosphorPlus, phosphorShieldCheck, phosphorTextB, phosphorTextItalic, phosphorUserPlus, phosphorX });

@Component({
  selector: 'zdx-demo-autocomplete',
  imports: [HlmAutocompleteImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col" style="min-height:260px"><label class="zdx-label" for="ac">Design tool</label>
 <div hlmAutocomplete [search]="q()" (searchChange)="q.set($event)">
  <div hlmAutocompleteAnchor><ng-icon name="phosphorMagnifyingGlass" /><input hlmAutocompleteInput id="ac" placeholder="Type a tool" /></div>
  <div *hlmPopoverPortal hlmAutocompleteContent><div hlmAutocompleteList>@for (f of matches(); track f) {<div hlmAutocompleteItem [value]="f">{{ f }}</div>}</div>
   @if (!matches().length) {<p class="d-note">No matches. Your text is kept.</p>}</div></div></div>`,
})
export class AutocompleteDemo { readonly fruits = ['Figma', 'Framer', 'Sketch', 'Penpot', 'Axure']; readonly q = signal(''); readonly matches = computed(() => this.fruits.filter((f) => f.toLowerCase().includes(this.q().toLowerCase()))); }

@Component({
  selector: 'zdx-demo-combobox',
  imports: [HlmComboboxImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col" style="min-height:280px"><label class="zdx-label" for="cb">Design tool</label>
 <div hlmCombobox [value]="value()" (valueChange)="value.set($any($event))">
  <div hlmComboboxAnchor><input hlmComboboxInput [closeOnTriggerClick]="false" id="cb" placeholder="Select a tool" /><button hlmComboboxTrigger aria-label="Show options"><ng-icon name="phosphorCaretDown" /></button></div>
  <div *hlmPopoverPortal hlmComboboxContent><p hlmComboboxEmpty>No tool found.</p><div hlmComboboxList>@for (f of fruits; track f) {<div hlmComboboxItem [value]="f">{{ f }}<ng-icon class="zdx-option-check" name="phosphorCheck" /></div>}</div></div></div>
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
  template: `<div class="d-col"><label hlmLabel for="otp">One-time code</label><hlm-input-otp inputId="otp" [(value)]="code" /><p class="d-note">{{ code().length }} of 6 digits</p></div>`,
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
  template: `<div class="d-col" style="min-height:380px"><label hlmLabel for="dp">Due date</label><hlm-date-picker buttonId="dp" [disabled]="disabled()" /><label hlmLabel for="dpi">Start date (type or pick)</label><hlm-date-picker [disabled]="disabled()"><hlm-date-picker-input inputId="dpi" placeholder="YYYY-MM-DD" /></hlm-date-picker></div>`,
})
export class DatePickerDemo { readonly disabled = input(false); }

@Component({
  selector: 'zdx-demo-questionnaire',
  imports: [HlmQuestionnaireImports, HlmButtonImports],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col"><form hlmQuestionnaire (submit)="$event.preventDefault(); done.set(true)">
 <div hlmQuestionnaireProgress></div>
 @for (q of qs; track q.name) {<fieldset hlmQuestionnaireItem [name]="q.name" required><legend hlmQuestionnaireTitle>{{ q.title }}</legend><div hlmQuestionnaireChoices>@for (c of q.choices; track c) {<label hlmQuestionnaireChoice [value]="c"><input hlmQuestionnaireChoiceInput /><span hlmQuestionnaireChoiceLabel>{{ c }}</span></label>}</div><p hlmQuestionnaireError>Choose an answer to continue.</p></fieldset>}
 <div class="d-row"><button hlmQuestionnairePrevious hlmBtn variant="outline" type="button">Back</button><button hlmQuestionnaireNext hlmBtn type="button">Next</button><button hlmQuestionnaireSubmit hlmBtn type="submit">Send answers</button></div></form>
 @if (done()) {<p class="d-note" role="status">Answers received.</p>}</div>`,
})
export class QuestionnaireDemo { readonly done = signal(false); readonly qs = [{ name: 'role', title: 'What is your role?', choices: ['Designer', 'Developer', 'Product manager'] }, { name: 'goal', title: 'What do you want to do first?', choices: ['Build a prototype', 'Audit a product', 'Document a system'] }]; }

@Component({
  selector: 'zdx-demo-alertdialog',
  imports: [HlmAlertDialogImports, HlmButtonImports],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<hlm-alert-dialog><button hlmBtn variant="outline" hlmAlertDialogTrigger>Remove member</button>
 <div *hlmAlertDialogPortal="let ctx" hlmAlertDialogContent><div hlmAlertDialogHeader><h2 hlmAlertDialogTitle>Remove Dev Shah?</h2><p hlmAlertDialogDescription>He loses access to all projects now.</p></div><div hlmAlertDialogFooter><button hlmBtn variant="outline" (click)="ctx.close()">Cancel</button><button hlmBtn variant="destructive" (click)="ctx.close()">Remove member</button></div></div></hlm-alert-dialog>`,
})
export class AlertDialogDemo {  }

@Component({
  selector: 'zdx-demo-sheet',
  imports: [HlmSheetImports, HlmButtonImports, HlmFormImports],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-row"><hlm-sheet side="right"><button hlmBtn variant="outline" hlmSheetTrigger>Open right</button><div *hlmSheetPortal="let ctx" hlmSheetContent><div hlmSheetHeader><h2 hlmSheetTitle>Edit profile</h2><p hlmSheetDescription>Changes apply to your public profile.</p></div><div hlmField><label hlmFieldLabel for="sheet-right">Name</label><input hlmInput id="sheet-right" value="Asha Rao" /></div><div hlmSheetFooter><button hlmBtn hlmSheetClose>Save changes</button></div></div></hlm-sheet><hlm-sheet side="left"><button hlmBtn variant="outline" hlmSheetTrigger>Open left</button><div *hlmSheetPortal="let ctx" hlmSheetContent><div hlmSheetHeader><h2 hlmSheetTitle>Edit profile</h2><p hlmSheetDescription>Changes apply to your public profile.</p></div><div hlmField><label hlmFieldLabel for="sheet-left">Name</label><input hlmInput id="sheet-left" value="Asha Rao" /></div><div hlmSheetFooter><button hlmBtn hlmSheetClose>Save changes</button></div></div></hlm-sheet></div>`,
})
export class SheetDemo {  }

@Component({
  selector: 'zdx-demo-drawer',
  imports: [HlmDrawerImports, HlmButtonImports, HlmFormImports],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-row"><hlm-drawer direction="bottom"><button hlmBtn variant="outline" hlmDrawerTrigger>Open bottom</button><div *hlmDrawerPortal="let ctx" hlmDrawerContent><div hlmDrawerHandle></div><div hlmDrawerHeader><h2 hlmDrawerTitle>Edit profile</h2><p hlmDrawerDescription>Changes apply to your public profile.</p></div><div hlmField><label hlmFieldLabel for="drawer-bottom">Name</label><input hlmInput id="drawer-bottom" value="Asha Rao" /></div><div hlmDrawerFooter><button hlmBtn hlmDrawerClose>Save changes</button></div></div></hlm-drawer></div>`,
})
export class DrawerDemo {  }

@Component({
  selector: 'zdx-demo-hovercard',
  imports: [HlmHoverCardImports, HlmButtonImports],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-row" style="min-height:180px;align-items:flex-start"><hlm-hover-card><button hlmBtn variant="link" hlmHoverCardTrigger>@asha</button><div *hlmHoverCardPortal hlmHoverCardContent><strong>Asha Rao</strong><p>Product designer in Pune. Joined March 2024.</p></div></hlm-hover-card></div>`,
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
  imports: [HlmCommandImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col"><div hlmCommand class="zdx-command"><div hlmCommandSearch><ng-icon name="phosphorMagnifyingGlass" /><input hlmCommandInput aria-label="Search commands" placeholder="Type a command" /></div>
 <div hlmCommandList aria-label="Commands"><p *hlmCommandEmpty class="d-note zdx-empty-line">No results.</p><div hlmCommandGroup><div hlmCommandGroupLabel>Actions</div>@for (c of cmds; track c.n) {<button hlmCommandItem [value]="c.n" (selected)="last.set(c.n)"><span>{{ c.n }}</span><span hlmCommandShortcut>{{ c.k }}</span></button>}</div></div></div><p class="d-note" role="status">Last run: {{ last() || 'none' }}</p></div>`,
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
  imports: [HlmNavigationMenuImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<nav hlmNavigationMenu aria-label="Site" style="min-height:220px"><ul hlmNavigationMenuList>@for (s of sections; track s.t) {<li hlmNavigationMenuItem [id]="s.t"><button hlmNavigationMenuTrigger>{{ s.t }}<ng-icon name="phosphorCaretDown" /></button><div *hlmNavigationMenuPortal hlmNavigationMenuContent>@for (l of s.links; track l) {<a hlmNavigationMenuLink href="#navigation-menu">{{ l }}</a>}</div></li>}<li hlmNavigationMenuItem id="pricing"><a hlmNavigationMenuLink topLevel href="#navigation-menu">Pricing</a></li></ul></nav>`,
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
  template: `<div class="d-col" style="max-width:520px"><hlm-code-block title="button.html" [code]="code" [lineNumbers]="true" [highlighted]="[2]" /></div>`,
})
export class CodeBlockDemo { readonly code = '<button hlmBtn>Save changes</button>\n<button hlmBtn variant="outline">Cancel</button>'; }

@Component({
  selector: 'zdx-demo-collapsible',
  imports: [HlmCollapsibleImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col"><div hlmCollapsible><div class="d-row" style="justify-content:space-between"><strong>3 linked files</strong><button hlmCollapsibleTrigger hlmBtn variant="ghost" size="icon-sm" aria-label="Toggle files"><ng-icon name="phosphorCaretUpDown" /></button></div><div class="zdx-box">brief.pdf</div><div hlmCollapsibleContent><div class="zdx-box">flows.fig</div><div class="zdx-box">research.csv</div></div></div></div>`,
})
export class CollapsibleDemo {  }

const tableFeatureSet = tableFeatures({
  columnFilteringFeature, columnVisibilityFeature, rowPaginationFeature, rowSelectionFeature, rowSortingFeature,
  filteredRowModel: createFilteredRowModel(), paginatedRowModel: createPaginatedRowModel(), sortedRowModel: createSortedRowModel(),
  filterFns: { includesString: filterFn_includesString }, sortFns: { alphanumeric: sortFn_alphanumeric, basic: sortFn_basic },
});
type Project = { name: string; owner: string; files: number };
const column = createColumnHelper<typeof tableFeatureSet, Project>();
const projectColumns = column.columns([
  column.accessor('name', { header: 'Project', filterFn: 'includesString', sortFn: 'alphanumeric' }),
  column.accessor('owner', { header: 'Owner', sortFn: 'alphanumeric' }),
  column.accessor('files', { header: 'Files', sortFn: 'basic' }),
]);

@Component({
  selector: 'zdx-demo-datatable',
  imports: [HlmContentImports, HlmDataImports, HlmFormImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-wide"><div class="d-row" style="justify-content:space-between"><input hlmInput type="search" aria-label="Filter projects" placeholder="Filter by project" style="max-width:240px" (input)="filter($any($event.target).value)" />
   <div class="d-row" role="group" aria-label="Visible columns">@for (c of hideable; track c) {<button hlmBtn variant="outline" size="sm" [attr.aria-pressed]="table.getColumn(c)!.getIsVisible()" (click)="table.getColumn(c)!.toggleVisibility()">@if (table.getColumn(c)!.getIsVisible()) {<ng-icon name="phosphorCheck" />}{{ titles[c] }}</button>}</div></div>
 <div hlmTableContainer aria-label="Projects"><table hlmTable><thead><tr><th scope="col" style="width:var(--space-40)"><hlm-checkbox inputId="all" [checked]="table.getIsAllPageRowsSelected()" [indeterminate]="!table.getIsAllPageRowsSelected() && table.getIsSomePageRowsSelected()" (checkedChange)="table.toggleAllPageRowsSelected($event)" /><label for="all" class="zdx-sr">Select all on this page</label></th>
  @for (c of columnIds; track c) {@if (table.getColumn(c)!.getIsVisible()) {<th scope="col" [class.num]="c === 'files'" [attr.aria-sort]="ariaSort(c)"><button type="button" class="zdx-sort" (click)="table.getColumn(c)!.toggleSorting()">{{ titles[c] }}<ng-icon [name]="!table.getColumn(c)!.getIsSorted() ? 'phosphorCaretUpDown' : table.getColumn(c)!.getIsSorted() === 'asc' ? 'phosphorCaretUp' : 'phosphorCaretDown'" /></button></th>}}</tr></thead>
  <tbody>@for (row of table.getRowModel().rows; track row.id) {<tr [attr.aria-selected]="row.getIsSelected()"><td><hlm-checkbox [inputId]="'r' + row.id" [checked]="row.getIsSelected()" (checkedChange)="row.toggleSelected($event)" /><label [for]="'r' + row.id" class="zdx-sr">Select {{ row.original.name }}</label></td>
    @for (cell of row.getVisibleCells(); track cell.id) {<td [class.num]="cell.column.id === 'files'">{{ cell.getValue() }}</td>}</tr>} @empty {<tr><td colspan="4">No matching projects.</td></tr>}</tbody></table></div>
 <div class="d-row" style="justify-content:space-between"><span class="d-note" role="status">{{ table.getSelectedRowModel().rows.length }} of {{ data().length }} selected</span><span class="d-row"><button hlmBtn variant="outline" size="sm" [disabled]="!table.getCanPreviousPage()" (click)="table.previousPage()">Previous</button><button hlmBtn variant="outline" size="sm" [disabled]="!table.getCanNextPage()" (click)="table.nextPage()">Next</button></span></div></div>`,
})
export class DataTableDemo {
  readonly columnIds = ['name', 'owner', 'files'] as const; readonly hideable = ['owner', 'files'] as const;
  readonly titles = { name: 'Project', owner: 'Owner', files: 'Files' };
  readonly data = signal<Project[]>([{ name: 'Atlas', owner: 'Asha Rao', files: 12 }, { name: 'Borealis', owner: 'Dev Shah', files: 8 }, { name: 'Cirrus', owner: 'Mina Cho', files: 3 }, { name: 'Delta', owner: 'Leo Grant', files: 21 }, { name: 'Ember', owner: 'Asha Rao', files: 5 }, { name: 'Fjord', owner: 'Dev Shah', files: 17 }]);
  readonly table = injectTable(() => ({ features: tableFeatureSet, columns: projectColumns, data: this.data(), initialState: { pagination: { pageIndex: 0, pageSize: 4 } } }));
  filter(v: string) { this.table.getColumn('name')!.setFilterValue(v); this.table.setPageIndex(0); }
  ariaSort(id: string) { const d = this.table.getColumn(id)!.getIsSorted(); return d ? (d === 'asc' ? 'ascending' : 'descending') : null; }
}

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
  imports: [HlmResizableImports],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col" style="max-width:560px"><div hlmResizableGroup><div hlmResizablePanel [defaultSize]="35" [minSize]="20"><div class="d-fill">Layers</div></div><div hlmResizableHandle aria-label="Resize panels"></div><div hlmResizablePanel [defaultSize]="65"><div class="d-fill">Canvas</div></div></div></div>`,
})
export class ResizableDemo {  }

@Component({
  selector: 'zdx-demo-scrollarea',
  imports: [HlmContentImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col"><ng-scrollbar hlmScrollArea aria-label="Versions" style="height:var(--size-180)">@for (v of versions; track v) {<div class="zdx-scroll-row">{{ v }}</div>}</ng-scrollbar></div>`,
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
  imports: [HlmConversationImports, HlmMessageScrollerImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col" style="max-width:520px"><div hlmMessageScrollerProvider [autoScroll]="true" defaultScrollPosition="end"><div hlmMessageScroller><div hlmMessageScrollerViewport aria-label="Conversation"><div hlmMessageScrollerContent>@for (m of msgs(); track m.id) {<div hlmMessageScrollerItem [messageId]="m.id"><div hlmMessage [align]="m.me ? 'end' : 'start'"><div hlmMessageContent><div hlmBubble [variant]="m.me ? 'default' : 'muted'">{{ m.t }}</div></div></div></div>}</div></div>
 <button hlmMessageScrollerButton direction="end" aria-label="Jump to latest"><ng-icon name="phosphorArrowDown" /></button></div></div><button hlmBtn variant="outline" (click)="add()">Add message</button></div>`,
})
export class MessageScrollerDemo { readonly msgs = signal(Array.from({ length: 12 }, (_, i) => ({ id: 'm' + i, me: i % 2 === 1, t: 'Message ' + (i + 1) }))); add() { this.msgs.update((l) => [...l, { id: 'm' + l.length, me: l.length % 2 === 1, t: 'Message ' + (l.length + 1) }]); } }

@Component({
  selector: 'zdx-demo-trace',
  imports: [HlmConversationImports, HlmCollapsibleImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col"><div hlmCollapsible [expanded]="true"><button hlmCollapsibleTrigger hlmBtn variant="ghost" size="sm"><ng-icon name="phosphorCaretUpDown" />Worked for 12 seconds</button><div hlmCollapsibleContent><ol hlmTrace><li hlmTraceStep>Searched 24 interview notes</li><li hlmTraceStep>Grouped quotes by theme</li><li hlmTraceStep status="running" aria-current="step">Writing the summary</li><li hlmTraceStep status="pending">Check sources</li></ol></div></div></div>`,
})
export class TraceDemo {  }

export const extraDemos = {Autocomplete: AutocompleteDemo, Combobox: ComboboxDemo, NativeSelect: NativeSelectDemo, InputGroup: InputGroupDemo, InputOtp: InputOtpDemo, Label: LabelDemo, Slider: SliderDemo, Toggle: ToggleDemo, ToggleGroup: ToggleGroupDemo, ButtonGroup: ButtonGroupDemo, Calendar: CalendarDemo, DatePicker: DatePickerDemo, Questionnaire: QuestionnaireDemo, AlertDialog: AlertDialogDemo, Sheet: SheetDemo, Drawer: DrawerDemo, HoverCard: HoverCardDemo, Spinner: SpinnerDemo, Command: CommandDemo, ContextMenu: ContextMenuDemo, Menubar: MenubarDemo, NavigationMenu: NavigationMenuDemo, AspectRatio: AspectRatioDemo, Carousel: CarouselDemo, Chart: ChartDemo, CodeBlock: CodeBlockDemo, Collapsible: CollapsibleDemo, DataTable: DataTableDemo, Item: ItemDemo, Kbd: KbdDemo, Resizable: ResizableDemo, ScrollArea: ScrollAreaDemo, Separator: SeparatorDemo, Attachment: AttachmentDemo, Bubble: BubbleDemo, Marker: MarkerDemo, Message: MessageDemo, MessageScroller: MessageScrollerDemo, Trace: TraceDemo};
