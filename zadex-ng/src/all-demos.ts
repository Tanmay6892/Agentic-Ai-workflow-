import { HlmDialogImports } from '@zadex/helm/dialog';
import { HlmPopoverImports } from '@zadex/helm/popover';
import { HlmToastImports } from '@zadex/helm/toast';
import { Component, computed, input, signal } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { phosphorBell, phosphorCheck, phosphorCheckCircle, phosphorCopy, phosphorFolder, phosphorGear, phosphorHouse, phosphorInfo, phosphorPlus, phosphorSidebar, phosphorUsers, phosphorWarning, phosphorX, phosphorXCircle } from '@ng-icons/phosphor-icons/regular';
import { toast } from '@zadex/helm/toast';
import { HlmButtonImports } from '@zadex/helm/button';
import { HlmDropdownMenuImports } from '@zadex/helm/dropdown-menu';
import { HlmFormImports } from '@zadex/helm/forms';
import { HlmFeedbackImports } from '@zadex/helm/feedback';
import { HlmNavigationImports } from '@zadex/helm/navigation';
import { HlmDataImports } from '@zadex/helm/data';

const icons = provideIcons({ phosphorBell, phosphorCheck, phosphorCheckCircle, phosphorCopy, phosphorFolder, phosphorGear, phosphorHouse, phosphorInfo, phosphorPlus, phosphorSidebar, phosphorUsers, phosphorWarning, phosphorX, phosphorXCircle });
@Component({
  selector: 'zdx-demo-input',
  imports: [HlmFormImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col">
 <div hlmField><label hlmFieldLabel for="in1">Email</label><input hlmInput id="in1" type="email" placeholder="name@example.com" [disabled]="disabled()" [forceInvalid]="invalid()" [attr.aria-describedby]="invalid() ? 'in1e' : null" />@if (invalid()) {<p hlmFieldError id="in1e">Enter a valid email address.</p>}</div>
 <div hlmField><label hlmFieldLabel for="in2">Disabled</label><input hlmInput id="in2" value="Read from your profile" disabled /></div>
 <div hlmField><label hlmFieldLabel for="in3">Attachment</label><input hlmInput id="in3" type="file" /></div></div>`,
})
export class InputDemo {
readonly disabled = input(false); readonly invalid = input(false);
}

@Component({
  selector: 'zdx-demo-textarea',
  imports: [HlmFormImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col"><div hlmField><label hlmFieldLabel for="ta">Feedback</label><textarea hlmTextarea id="ta" maxlength="200" placeholder="What should we improve?" [disabled]="disabled()" [forceInvalid]="invalid()" (input)="n.set($any($event.target).value.length)"></textarea><p hlmFieldDescription>{{ n() }} of 200 characters</p></div></div>`,
})
export class TextareaDemo {
readonly disabled = input(false); readonly invalid = input(false); readonly n = signal(0);
}

@Component({
  selector: 'zdx-demo-select',
  imports: [HlmFormImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col" style="min-height:260px"><div hlmField><label hlmFieldLabel for="role">Role</label>
 <div hlmSelect [value]="value()" (valueChange)="value.set($any($event))" [disabled]="disabled()">
  <hlm-select-trigger buttonId="role" [invalid]="invalid()"><span brnSelectValue placeholder="Choose a role"></span></hlm-select-trigger>
  <div *brnPopoverContent class="zdx-select-content" brnSelectContent><div brnSelectList>
   @for (r of roles; track r) {<hlm-select-item [value]="r">{{ r }}</hlm-select-item>}
   <hlm-select-item value="Owner" disabled>Owner</hlm-select-item>
  </div></div></div>
 <p hlmFieldDescription>Selected: {{ value() ?? 'none' }}</p></div></div>`,
})
export class SelectDemo {
readonly disabled = input(false); readonly invalid = input(false); readonly value = signal<string | null>(null); readonly roles = ['Designer', 'Researcher', 'Developer'];
}

@Component({
  selector: 'zdx-demo-checkbox',
  imports: [HlmFormImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col">
 <div class="d-label"><hlm-checkbox inputId="c1" [(checked)]="a" [disabled]="disabled()" [invalid]="invalid()" /><label for="c1">Email me product updates</label></div>
 <div class="d-label"><hlm-checkbox inputId="c2" [checked]="false" [indeterminate]="true" [disabled]="disabled()" /><label for="c2">Select all (partly selected)</label></div>
 <div class="d-label"><hlm-checkbox inputId="c3" [checked]="true" [disabled]="true" /><label for="c3">Required cookies (locked)</label></div></div>`,
})
export class CheckboxDemo {
readonly disabled = input(false); readonly invalid = input(false); readonly a = signal(true);
}

@Component({
  selector: 'zdx-demo-radiogroup',
  imports: [HlmFormImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col"><div hlmRadioGroup aria-label="Plan" [value]="plan()" (valueChange)="plan.set($any($event))" [disabled]="disabled()">
 <hlm-radio value="free">Free</hlm-radio><hlm-radio value="pro">Pro</hlm-radio><hlm-radio value="ent" [disabled]="true">Enterprise (contact sales)</hlm-radio></div><p class="d-note">Selected: {{ plan() }}</p></div>`,
})
export class RadioGroupDemo {
readonly disabled = input(false); readonly plan = signal('free');
}

@Component({
  selector: 'zdx-demo-switch',
  imports: [HlmFormImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col"><div class="d-label"><hlm-switch inputId="s1" [(checked)]="on" [disabled]="disabled()" /><label for="s1">Desktop notifications: {{ on() ? 'on' : 'off' }}</label></div>
 <div class="d-label"><hlm-switch inputId="s2" [checked]="false" [disabled]="true" /><label for="s2">Managed by your admin</label></div></div>`,
})
export class SwitchDemo {
readonly disabled = input(false); readonly on = signal(true);
}

@Component({
  selector: 'zdx-demo-field',
  imports: [HlmFormImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<form class="d-col" (submit)="$event.preventDefault(); tried.set(true)" novalidate>
 <div hlmField [invalid]="tried() && !name()"><label hlmFieldLabel for="fn">Project name</label><input hlmInput id="fn" [forceInvalid]="tried() && !name()" [attr.aria-describedby]="'fnh'" (input)="name.set($any($event.target).value)" />
  @if (tried() && !name()) {<p hlmFieldError id="fnh">Enter a project name.</p>} @else {<p hlmFieldDescription id="fnh">Shown to everyone in your team.</p>}</div>
 <div hlmField orientation="horizontal"><hlm-checkbox inputId="fc" /><label hlmFieldLabel for="fc">Make this project private</label></div>
 <div class="d-row"><button hlmBtn type="submit">Create project</button>@if (tried() && name()) {<span class="d-note" role="status">Looks good.</span>}</div></form>`,
})
export class FieldDemo {
readonly tried = signal(false); readonly name = signal('');
}

@Component({
  selector: 'zdx-demo-alert',
  imports: [HlmFeedbackImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-wide">@for (a of items; track a.v) {<div hlmAlert [variant]="a.v"><ng-icon [name]="a.i" /><div hlmAlertTitle>{{ a.t }}</div><div hlmAlertDescription>{{ a.d }}</div></div>}</div>`,
})
export class AlertDemo {
readonly items = [{ v: 'default' as const, i: 'phosphorBell', t: 'New comment', d: 'Priya replied to your file.' }, { v: 'info' as const, i: 'phosphorInfo', t: 'Scheduled maintenance', d: 'Saving pauses on Sunday at 02:00.' },
  { v: 'success' as const, i: 'phosphorCheckCircle', t: 'Changes published', d: 'Your team can see the update.' }, { v: 'warning' as const, i: 'phosphorWarning', t: 'Storage almost full', d: 'Free up space to keep uploading.' }, { v: 'danger' as const, i: 'phosphorXCircle', t: 'Payment failed', d: 'Check the card details and try again.' }];
}

@Component({
  selector: 'zdx-demo-toast',
  imports: [HlmToastImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-row"><button hlmBtn variant="outline" (click)="show('default')">Default</button><button hlmBtn variant="outline" (click)="show('success')">Success</button><button hlmBtn variant="outline" (click)="show('error')">Error</button><button hlmBtn variant="outline" (click)="show('action')">With action</button></div><hlm-toaster />`,
})
export class ToastDemo {
show(k: string) {
    if (k === 'success') toast.success('Project saved');
    else if (k === 'error') toast.error('Could not save', { description: 'Check your connection and try again.' });
    else if (k === 'action') toast('File archived', { action: { label: 'Undo', onClick: () => toast('Restored') } });
    else toast('Invite sent', { description: 'They will get an email shortly.' });
  }
}

@Component({
  selector: 'zdx-demo-dialog',
  imports: [HlmDialogImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-row"><hlm-dialog>
 <button hlmBtn variant="outline" hlmDialogTrigger>Delete project</button>
 <div *hlmDialogPortal="let ctx" hlmDialogContent><div hlmDialogHeader><h2 hlmDialogTitle>Delete Atlas?</h2><p hlmDialogDescription>This removes the project and its 12 files. You cannot undo it.</p></div>
  <div hlmDialogFooter><button hlmBtn variant="outline" hlmDialogClose>Cancel</button><button hlmBtn variant="destructive" hlmDialogClose>Delete project</button></div>
  <button hlmBtn variant="ghost" size="icon-sm" class="zdx-dialog-close" hlmDialogClose aria-label="Close"><ng-icon name="phosphorX" /></button></div></hlm-dialog></div>`,
})
export class DialogDemo {

}

@Component({
  selector: 'zdx-demo-popover',
  imports: [HlmPopoverImports, HlmFormImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-row" style="min-height:220px;align-items:flex-start"><hlm-popover sideOffset="4" align="start"><button hlmBtn variant="outline" hlmPopoverTrigger>Display settings</button>
 <div *hlmPopoverPortal="let ctx" hlmPopoverContent><div><strong>Dimensions</strong><p>Set the width of the panel.</p></div><div hlmField><label hlmFieldLabel for="pw">Width</label><input hlmInput id="pw" value="320px" /></div></div></hlm-popover></div>`,
})
export class PopoverDemo {

}

@Component({
  selector: 'zdx-demo-tooltip',
  imports: [HlmFeedbackImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-row" style="padding:40px 0">@for (p of pos; track p) {<button hlmBtn variant="outline" [hlmTooltip]="'Tooltip on ' + p" [position]="p">{{ p }}</button>}<button hlmBtn variant="ghost" size="icon" aria-label="Copy link" hlmTooltip="Copy link"><ng-icon name="phosphorCopy" /></button></div>`,
})
export class TooltipDemo {
readonly pos = ['top', 'right', 'bottom', 'left'] as const;
}

@Component({
  selector: 'zdx-demo-progress',
  imports: [HlmFeedbackImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col"><p class="d-note">Uploading: {{ value() }}%</p><hlm-progress [value]="+value()" label="Upload progress" /><p class="d-note">Indeterminate</p><hlm-progress [value]="null" label="Loading" /></div>`,
})
export class ProgressDemo {
readonly value = input<number | string>(60);
}

@Component({
  selector: 'zdx-demo-skeleton',
  imports: [HlmFeedbackImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col" role="status" aria-label="Loading content"><div class="d-row"><div hlmSkeleton style="width:40px;height:40px;border-radius:999px"></div><div class="d-col" style="gap:8px"><div hlmSkeleton style="width:240px;height:16px"></div><div hlmSkeleton style="width:180px;height:16px"></div></div></div><div hlmSkeleton style="height:120px"></div></div>`,
})
export class SkeletonDemo {

}

@Component({
  selector: 'zdx-demo-tabs',
  imports: [HlmNavigationImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col"><div hlmTabs="overview"><div hlmTabsList [variant]="variant()" aria-label="Project sections"><button hlmTabsTrigger="overview">Overview</button><button hlmTabsTrigger="activity">Activity</button><button hlmTabsTrigger="settings">Settings</button><button hlmTabsTrigger="billing" disabled>Billing</button></div>
 <div hlmTabsContent="overview">Project summary and key dates.</div><div hlmTabsContent="activity">Recent changes by your team.</div><div hlmTabsContent="settings">Name, access and notifications.</div></div></div>`,
})
export class TabsDemo {
readonly variant = input<'default' | 'line'>('default');
}

@Component({
  selector: 'zdx-demo-breadcrumb',
  imports: [HlmNavigationImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<nav aria-label="Breadcrumb"><ol hlmBreadcrumbList><li hlmBreadcrumbItem><a href="#breadcrumb">Home</a></li><li hlmBreadcrumbItem><a href="#breadcrumb">Projects</a></li><li hlmBreadcrumbItem><a href="#breadcrumb">Atlas</a></li><li hlmBreadcrumbItem><span aria-current="page">Settings</span></li></ol></nav>`,
})
export class BreadcrumbDemo {

}

@Component({
  selector: 'zdx-demo-pagination',
  imports: [HlmNavigationImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-wide"><hlm-pagination [(page)]="page" [total]="12" /><p class="d-note">Page {{ page() }} of 12</p></div>`,
})
export class PaginationDemo {
readonly page = signal(1);
}

@Component({
  selector: 'zdx-demo-sidebarnav',
  imports: [HlmNavigationImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<nav hlmSidebar [collapsed]="collapsed()" aria-label="Main"><span hlmSidebarGroupLabel>Workspace</span>@for (i of items; track i.t) {<a hlmSidebarItem href="#sidebar-nav" [active]="current() === i.t" (click)="$event.preventDefault(); current.set(i.t)" [attr.aria-label]="i.t"><ng-icon [name]="i.i" /><span>{{ i.t }}</span></a>}</nav>`,
})
export class SidebarNavDemo {
readonly current = signal('Home'); readonly items = [{ t: 'Home', i: 'phosphorHouse' }, { t: 'Projects', i: 'phosphorFolder' }, { t: 'Members', i: 'phosphorUsers' }, { t: 'Settings', i: 'phosphorGear' }]; readonly collapsed = input(false);
}

@Component({
  selector: 'zdx-demo-appshell',
  imports: [HlmNavigationImports, HlmDataImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div hlmAppShell><header hlmAppShellHeader><button hlmBtn variant="ghost" size="icon-sm" aria-label="Toggle sidebar" [attr.aria-expanded]="!closed()" (click)="closed.set(!closed())"><ng-icon name="phosphorSidebar" /></button><strong>Atlas</strong><span style="margin-left:auto"><hlm-avatar name="Asha Rao" size="sm" /></span></header>
 <div hlmAppShellBody><nav hlmSidebar [collapsed]="closed()" aria-label="Main"><span hlmSidebarGroupLabel>Workspace</span>@for (i of items; track i.t) {<a hlmSidebarItem href="#sidebar-nav" [active]="current() === i.t" (click)="$event.preventDefault(); current.set(i.t)" [attr.aria-label]="i.t"><ng-icon [name]="i.i" /><span>{{ i.t }}</span></a>}</nav><main hlmAppShellMain><header hlmPageHeader><h2 hlmPageTitle>{{ current() }}</h2><div hlmPageActions><button hlmBtn size="sm">New</button></div></header></main></div></div>`,
})
export class AppShellDemo {
readonly current = signal('Home'); readonly items = [{ t: 'Home', i: 'phosphorHouse' }, { t: 'Projects', i: 'phosphorFolder' }, { t: 'Members', i: 'phosphorUsers' }, { t: 'Settings', i: 'phosphorGear' }]; readonly closed = signal(false);
}

@Component({
  selector: 'zdx-demo-table',
  imports: [HlmDataImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div hlmTableContainer aria-label="Projects table"><table hlmTable><caption>Sample projects</caption><thead><tr><th scope="col">Project</th><th scope="col">Owner</th><th scope="col">Status</th><th scope="col" class="num">Files</th></tr></thead><tbody>@for (r of rows; track r.n) {<tr><td>{{ r.n }}</td><td>{{ r.o }}</td><td><span hlmBadge [variant]="r.v">{{ r.s }}</span></td><td class="num">{{ r.f }}</td></tr>}</tbody></table></div>`,
})
export class TableDemo {
readonly rows = [{ n: 'Atlas', o: 'Asha Rao', s: 'Active', v: 'success' as const, f: 12 }, { n: 'Borealis', o: 'Dev Shah', s: 'In review', v: 'warning' as const, f: 8 }, { n: 'Cirrus', o: 'Mina Cho', s: 'Draft', v: 'secondary' as const, f: 3 }, { n: 'Delta', o: 'Leo Grant', s: 'Blocked', v: 'destructive' as const, f: 21 }];
}

@Component({
  selector: 'zdx-demo-card',
  imports: [HlmDataImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col"><section hlmCard [size]="size()"><div hlmCardHeader><h3 hlmCardTitle>Invite your team</h3><p hlmCardDescription>Collaborators can comment and edit.</p></div><div hlmCardContent>3 of 10 seats used.</div><div hlmCardFooter><button hlmBtn>Invite</button><button hlmBtn variant="ghost">Later</button></div></section></div>`,
})
export class CardDemo {
readonly size = input<'default' | 'sm'>('default');
}

@Component({
  selector: 'zdx-demo-badge',
  imports: [HlmDataImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-row">@for (v of v; track v) {<span hlmBadge [variant]="v">{{ v }}</span>}<span hlmBadge variant="success"><ng-icon name="phosphorCheck" />Verified</span></div>`,
})
export class BadgeDemo {
readonly v = ['default', 'secondary', 'outline', 'success', 'warning', 'destructive'] as const;
}

@Component({
  selector: 'zdx-demo-avatar',
  imports: [HlmDataImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-row"><hlm-avatar name="Asha Rao" size="sm" /><hlm-avatar name="Dev Shah" /><hlm-avatar name="Mina Cho" size="lg" /><div class="zdx-avatar-group"><hlm-avatar name="Asha Rao" /><hlm-avatar name="Dev Shah" /><hlm-avatar name="Leo Grant" /></div></div>`,
})
export class AvatarDemo {

}

@Component({
  selector: 'zdx-demo-accordion',
  imports: [HlmDataImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-col"><div hlmAccordion>@for (q of qa; track q.q) {<div hlmAccordionItem><hlm-accordion-trigger>{{ q.q }}</hlm-accordion-trigger><brn-accordion-content><div class="zdx-accordion-body">{{ q.a }}</div></brn-accordion-content></div>}</div></div>`,
})
export class AccordionDemo {
readonly qa = [{ q: 'Can I change plans later?', a: 'Yes. Changes apply from the next billing date.' }, { q: 'Who can see my files?', a: 'Only the people you invite.' }, { q: 'How do I export data?', a: 'Open Settings and choose Export.' }];
}

@Component({
  selector: 'zdx-demo-descriptionlist',
  imports: [HlmDataImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<dl hlmDescriptionList [layout]="layout()">@for (i of items; track i.k) {<div hlmDescriptionItem><dt>{{ i.k }}</dt><dd>{{ i.v }}</dd></div>}</dl>`,
})
export class DescriptionListDemo {
readonly layout = input<'horizontal' | 'stacked'>('horizontal'); readonly items = [{ k: 'Owner', v: 'Asha Rao' }, { k: 'Plan', v: 'Pro, billed yearly' }, { k: 'Created', v: '12 March 2026' }, { k: 'Region', v: 'Mumbai' }];
}

@Component({
  selector: 'zdx-demo-timeline',
  imports: [HlmDataImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<ol hlmTimeline><li hlmTimelineItem status="success"><time>09:10</time><strong>Brief approved</strong></li><li hlmTimelineItem status="success"><time>11:45</time><strong>Wireframes shared</strong></li><li hlmTimelineItem status="current" aria-current="step"><time>Today</time><strong>Design review</strong><div>Waiting for two comments.</div></li><li hlmTimelineItem><time>Next</time><strong>Handoff</strong></li></ol>`,
})
export class TimelineDemo {

}

@Component({
  selector: 'zdx-demo-emptystate',
  imports: [HlmDataImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div hlmEmpty><div hlmEmptyMedia><ng-icon name="phosphorFolder" /></div><h3 hlmEmptyTitle>No projects yet</h3><p hlmEmptyDescription>Create a project to start collecting work in one place.</p><div class="d-row"><button hlmBtn>Create project</button><button hlmBtn variant="outline">Import</button></div></div>`,
})
export class EmptyStateDemo {

}

@Component({
  selector: 'zdx-demo-filterbar',
  imports: [HlmDataImports, HlmFormImports, HlmButtonImports, HlmDropdownMenuImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<div class="d-wide" style="min-height:200px"><div hlmFilterBar><input hlmInput type="search" aria-label="Search projects" placeholder="Search projects" (input)="q.set($any($event.target).value)" />
 <button hlmFilterChip [hlmDropdownMenuTrigger]="menu"><ng-icon name="phosphorPlus" />Status{{ status() ? ': ' + status() : '' }}</button>
 <ng-template #menu><hlm-dropdown-menu>@for (s of statuses; track s) {<button hlmDropdownMenuRadio [cdkMenuItemChecked]="status() === s" (cdkMenuItemTriggered)="status.set(s)" [keepOpen]="false"><hlm-dropdown-menu-radio-indicator />{{ s }}</button>}</hlm-dropdown-menu></ng-template>
 @if (q() || status()) {<button hlmBtn variant="ghost" size="sm" (click)="clear($event)">Clear filters</button>}
 <span class="zdx-filter-count" role="status">{{ matches().length }} {{ matches().length === 1 ? "result" : "results" }}</span></div>
 <ul class="d-note">@for (r of matches(); track r.n) {<li>{{ r.n }} · {{ r.s }}</li>} @empty {<li>No matches. Clear filters to see everything.</li>}</ul></div>`,
})
export class FilterBarDemo {
readonly rows = [{ n: 'Atlas', o: 'Asha Rao', s: 'Active', v: 'success' as const, f: 12 }, { n: 'Borealis', o: 'Dev Shah', s: 'In review', v: 'warning' as const, f: 8 }, { n: 'Cirrus', o: 'Mina Cho', s: 'Draft', v: 'secondary' as const, f: 3 }, { n: 'Delta', o: 'Leo Grant', s: 'Blocked', v: 'destructive' as const, f: 21 }]; readonly q = signal(''); readonly status = signal(''); readonly statuses = ['Active', 'In review', 'Draft', 'Blocked'];
  readonly matches = computed(() => this.rows.filter((r) => r.n.toLowerCase().includes(this.q().toLowerCase()) && (!this.status() || r.s === this.status())));
  clear(e: Event) { const box = (e.target as HTMLElement).closest('.zdx-filter-bar')!.querySelector('input')!; box.value = ''; this.q.set(''); this.status.set(''); box.focus(); }
}

@Component({
  selector: 'zdx-demo-pageheader',
  imports: [HlmDataImports, HlmNavigationImports, HlmButtonImports, NgIcon],
  providers: [icons],
  host: { style: 'display:block' },
  template: `<header hlmPageHeader><div><nav aria-label="Breadcrumb"><ol hlmBreadcrumbList><li hlmBreadcrumbItem><a href="#page-header">Projects</a></li><li hlmBreadcrumbItem><span aria-current="page">Atlas</span></li></ol></nav><h2 hlmPageTitle>Atlas redesign</h2><p hlmPageDescription>Updated 2 hours ago by Asha Rao.</p></div><div hlmPageActions><button hlmBtn variant="outline">Share</button><button hlmBtn>New file</button></div></header>`,
})
export class PageHeaderDemo {

}

export const moreDemos = {Input: InputDemo, Textarea: TextareaDemo, Select: SelectDemo, Checkbox: CheckboxDemo, RadioGroup: RadioGroupDemo, Switch: SwitchDemo, Field: FieldDemo, Alert: AlertDemo, Toast: ToastDemo, Dialog: DialogDemo, Popover: PopoverDemo, Tooltip: TooltipDemo, Progress: ProgressDemo, Skeleton: SkeletonDemo, Tabs: TabsDemo, Breadcrumb: BreadcrumbDemo, Pagination: PaginationDemo, SidebarNav: SidebarNavDemo, AppShell: AppShellDemo, Table: TableDemo, Card: CardDemo, Badge: BadgeDemo, Avatar: AvatarDemo, Accordion: AccordionDemo, DescriptionList: DescriptionListDemo, Timeline: TimelineDemo, EmptyState: EmptyStateDemo, FilterBar: FilterBarDemo, PageHeader: PageHeaderDemo};
