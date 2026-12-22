D=[]
def d(name, imports, template, body=''):
    D.append(f"""@Component({{
  selector: 'zdx-demo-{name.lower()}',
  imports: [{imports}, NgIcon],
  providers: [icons],
  host: {{ style: 'display:block' }},
  template: `{template}`,
}})
export class {name}Demo {{
{body}
}}""")
F='HlmFormImports, HlmButtonImports'; B='HlmFeedbackImports, HlmButtonImports'; N='HlmNavigationImports'; T='HlmDataImports, HlmButtonImports'
d('Input',F,'''<div class="d-col">
 <div hlmField><label hlmFieldLabel for="in1">Email</label><input hlmInput id="in1" type="email" placeholder="name@example.com" [disabled]="disabled()" [forceInvalid]="invalid()" [attr.aria-describedby]="invalid() ? 'in1e' : null" />@if (invalid()) {<p hlmFieldError id="in1e">Enter a valid email address.</p>}</div>
 <div hlmField><label hlmFieldLabel for="in2">Disabled</label><input hlmInput id="in2" value="Read from your profile" disabled /></div>
 <div hlmField><label hlmFieldLabel for="in3">Attachment</label><input hlmInput id="in3" type="file" /></div></div>''',
 'readonly disabled = input(false); readonly invalid = input(false);')
d('Textarea',F,'''<div class="d-col"><div hlmField><label hlmFieldLabel for="ta">Feedback</label><textarea hlmTextarea id="ta" maxlength="200" placeholder="What should we improve?" [disabled]="disabled()" [forceInvalid]="invalid()" (input)="n.set($any($event.target).value.length)"></textarea><p hlmFieldDescription>{{ n() }} of 200 characters</p></div></div>''',
 'readonly disabled = input(false); readonly invalid = input(false); readonly n = signal(0);')
d('Select',F,'''<div class="d-col" style="min-height:260px"><div hlmField><label hlmFieldLabel for="role">Role</label>
 <div hlmSelect [value]="value()" (valueChange)="value.set($any($event))" [disabled]="disabled()">
  <hlm-select-trigger buttonId="role" [invalid]="invalid()"><span brnSelectValue placeholder="Choose a role"></span></hlm-select-trigger>
  <div *brnPopoverContent class="zdx-select-content" brnSelectContent><div brnSelectList>
   @for (r of roles; track r) {<hlm-select-item [value]="r">{{ r }}</hlm-select-item>}
   <hlm-select-item value="Owner" disabled>Owner</hlm-select-item>
  </div></div></div>
 <p hlmFieldDescription>Selected: {{ value() ?? 'none' }}</p></div></div>''',
 "readonly disabled = input(false); readonly invalid = input(false); readonly value = signal<string | null>(null); readonly roles = ['Designer', 'Researcher', 'Developer'];")
d('Checkbox',F,'''<div class="d-col">
 <div class="d-label"><hlm-checkbox inputId="c1" [(checked)]="a" [disabled]="disabled()" [invalid]="invalid()" /><label for="c1">Email me product updates</label></div>
 <div class="d-label"><hlm-checkbox inputId="c2" [checked]="false" [indeterminate]="true" [disabled]="disabled()" /><label for="c2">Select all (partly selected)</label></div>
 <div class="d-label"><hlm-checkbox inputId="c3" [checked]="true" [disabled]="true" /><label for="c3">Required cookies (locked)</label></div></div>''',
 'readonly disabled = input(false); readonly invalid = input(false); readonly a = signal(true);')
d('RadioGroup',F,'''<div class="d-col"><div hlmRadioGroup aria-label="Plan" [value]="plan()" (valueChange)="plan.set($any($event))" [disabled]="disabled()">
 <hlm-radio value="free">Free</hlm-radio><hlm-radio value="pro">Pro</hlm-radio><hlm-radio value="ent" [disabled]="true">Enterprise (contact sales)</hlm-radio></div><p class="d-note">Selected: {{ plan() }}</p></div>''',
 "readonly disabled = input(false); readonly plan = signal('free');")
d('Switch',F,'''<div class="d-col"><div class="d-label"><hlm-switch inputId="s1" [(checked)]="on" [disabled]="disabled()" /><label for="s1">Desktop notifications: {{ on() ? 'on' : 'off' }}</label></div>
 <div class="d-label"><hlm-switch inputId="s2" [checked]="false" [disabled]="true" /><label for="s2">Managed by your admin</label></div></div>''',
 'readonly disabled = input(false); readonly on = signal(true);')
d('Field',F,'''<form class="d-col" (submit)="$event.preventDefault(); tried.set(true)" novalidate>
 <div hlmField [invalid]="tried() && !name()"><label hlmFieldLabel for="fn">Project name</label><input hlmInput id="fn" [forceInvalid]="tried() && !name()" [attr.aria-describedby]="'fnh'" (input)="name.set($any($event.target).value)" />
  @if (tried() && !name()) {<p hlmFieldError id="fnh">Enter a project name.</p>} @else {<p hlmFieldDescription id="fnh">Shown to everyone in your team.</p>}</div>
 <div hlmField orientation="horizontal"><hlm-checkbox inputId="fc" /><label hlmFieldLabel for="fc">Make this project private</label></div>
 <div class="d-row"><button hlmBtn type="submit">Create project</button>@if (tried() && name()) {<span class="d-note" role="status">Looks good.</span>}</div></form>''',
 "readonly tried = signal(false); readonly name = signal('');")
d('Alert',B,'''<div class="d-wide">@for (a of items; track a.v) {<div hlmAlert [variant]="a.v"><ng-icon [name]="a.i" /><div hlmAlertTitle>{{ a.t }}</div><div hlmAlertDescription>{{ a.d }}</div></div>}</div>''',
 """readonly items = [{ v: 'default' as const, i: 'phosphorBell', t: 'New comment', d: 'Priya replied to your file.' }, { v: 'info' as const, i: 'phosphorInfo', t: 'Scheduled maintenance', d: 'Saving pauses on Sunday at 02:00.' },
  { v: 'success' as const, i: 'phosphorCheckCircle', t: 'Changes published', d: 'Your team can see the update.' }, { v: 'warning' as const, i: 'phosphorWarning', t: 'Storage almost full', d: 'Free up space to keep uploading.' }, { v: 'danger' as const, i: 'phosphorXCircle', t: 'Payment failed', d: 'Check the card details and try again.' }];""")
d('Toast',B,'''<div class="d-row"><button hlmBtn variant="outline" (click)="show('default')">Default</button><button hlmBtn variant="outline" (click)="show('success')">Success</button><button hlmBtn variant="outline" (click)="show('error')">Error</button><button hlmBtn variant="outline" (click)="show('action')">With action</button></div><brn-sonner-toaster />''',
 """show(k: string) {
    if (k === 'success') toast.success('Project saved');
    else if (k === 'error') toast.error('Could not save', { description: 'Check your connection and try again.' });
    else if (k === 'action') toast('File archived', { action: { label: 'Undo', onClick: () => toast('Restored') } });
    else toast('Invite sent', { description: 'They will get an email shortly.' });
  }""")
d('Dialog',B,'''<div class="d-row"><brn-dialog><brn-dialog-overlay class="zdx-overlay" />
 <button hlmBtn variant="outline" brnDialogTrigger>Delete project</button>
 <div *brnDialogContent="let ctx" class="zdx-dialog"><div><h2 brnDialogTitle>Delete Atlas?</h2><p brnDialogDescription>This removes the project and its 12 files. You cannot undo it.</p></div>
  <div hlmDialogFooter><button hlmBtn variant="outline" brnDialogClose>Cancel</button><button hlmBtn variant="destructive" brnDialogClose>Delete project</button></div>
  <button hlmBtn variant="ghost" size="icon-sm" class="zdx-dialog-close" brnDialogClose aria-label="Close"><ng-icon name="phosphorX" /></button></div></brn-dialog></div>''')
d('Popover',B,'''<div class="d-row" style="min-height:220px;align-items:flex-start"><brn-popover sideOffset="4" align="start"><button hlmBtn variant="outline" brnPopoverTrigger>Display settings</button>
 <div *brnPopoverContent="let ctx" class="zdx-popover"><div><strong>Dimensions</strong><p>Set the width of the panel.</p></div><div hlmField><label hlmFieldLabel for="pw">Width</label><input hlmInput id="pw" value="320px" /></div></div></brn-popover></div>''')
D[-1]=D[-1].replace('HlmFeedbackImports, HlmButtonImports','HlmFeedbackImports, HlmFormImports, HlmButtonImports')
d('Tooltip',B,'''<div class="d-row" style="padding:40px 0">@for (p of pos; track p) {<button hlmBtn variant="outline" [hlmTooltip]="'Tooltip on ' + p" [position]="p">{{ p }}</button>}<button hlmBtn variant="ghost" size="icon" aria-label="Copy link" hlmTooltip="Copy link"><ng-icon name="phosphorCopy" /></button></div>''',
 "readonly pos = ['top', 'right', 'bottom', 'left'] as const;")
d('Progress',B,'''<div class="d-col"><p class="d-note">Uploading: {{ value() }}%</p><hlm-progress [value]="+value()" label="Upload progress" /><p class="d-note">Indeterminate</p><hlm-progress [value]="null" label="Loading" /></div>''','readonly value = input<number | string>(60);')
d('Skeleton',B,'''<div class="d-col" role="status" aria-label="Loading content"><div class="d-row"><div hlmSkeleton style="width:40px;height:40px;border-radius:999px"></div><div class="d-col" style="gap:8px"><div hlmSkeleton style="width:240px;height:16px"></div><div hlmSkeleton style="width:180px;height:16px"></div></div></div><div hlmSkeleton style="height:120px"></div></div>''')
d('Tabs',N,'''<div class="d-col"><div hlmTabs="overview"><div hlmTabsList [variant]="variant()" aria-label="Project sections"><button hlmTabsTrigger="overview">Overview</button><button hlmTabsTrigger="activity">Activity</button><button hlmTabsTrigger="settings">Settings</button><button hlmTabsTrigger="billing" disabled>Billing</button></div>
 <div hlmTabsContent="overview">Project summary and key dates.</div><div hlmTabsContent="activity">Recent changes by your team.</div><div hlmTabsContent="settings">Name, access and notifications.</div></div></div>''',"readonly variant = input<'default' | 'line'>('default');")
d('Breadcrumb',N,'''<nav aria-label="Breadcrumb"><ol hlmBreadcrumbList><li hlmBreadcrumbItem><a href="#breadcrumb">Home</a></li><li hlmBreadcrumbItem><a href="#breadcrumb">Projects</a></li><li hlmBreadcrumbItem><a href="#breadcrumb">Atlas</a></li><li hlmBreadcrumbItem><span aria-current="page">Settings</span></li></ol></nav>''')
d('Pagination',N,'''<div class="d-wide"><hlm-pagination [(page)]="page" [total]="12" /><p class="d-note">Page {{ page() }} of 12</p></div>''','readonly page = signal(1);')
NAVITEMS='''<span hlmSidebarGroupLabel>Workspace</span>@for (i of items; track i.t) {<a hlmSidebarItem href="#sidebar-nav" [active]="current() === i.t" (click)="$event.preventDefault(); current.set(i.t)" [attr.aria-label]="i.t"><ng-icon [name]="i.i" /><span>{{ i.t }}</span></a>}'''
NAVBODY="readonly current = signal('Home'); readonly items = [{ t: 'Home', i: 'phosphorHouse' }, { t: 'Projects', i: 'phosphorFolder' }, { t: 'Members', i: 'phosphorUsers' }, { t: 'Settings', i: 'phosphorGear' }];"
d('SidebarNav',N,f'''<nav hlmSidebar [collapsed]="collapsed()" aria-label="Main">{NAVITEMS}</nav>''',NAVBODY+' readonly collapsed = input(false);')
d('AppShell','HlmNavigationImports, HlmDataImports, HlmButtonImports',f'''<div hlmAppShell><header hlmAppShellHeader><button hlmBtn variant="ghost" size="icon-sm" aria-label="Toggle sidebar" [attr.aria-expanded]="!closed()" (click)="closed.set(!closed())"><ng-icon name="phosphorSidebar" /></button><strong>Atlas</strong><span style="margin-left:auto"><hlm-avatar name="Asha Rao" size="sm" /></span></header>
 <div hlmAppShellBody><nav hlmSidebar [collapsed]="closed()" aria-label="Main">{NAVITEMS}</nav><main hlmAppShellMain><header hlmPageHeader><h2 hlmPageTitle>{{{{ current() }}}}</h2><div hlmPageActions><button hlmBtn size="sm">New</button></div></header></main></div></div>''',NAVBODY+' readonly closed = signal(false);')
ROWS="readonly rows = [{ n: 'Atlas', o: 'Asha Rao', s: 'Active', v: 'success' as const, f: 12 }, { n: 'Borealis', o: 'Dev Shah', s: 'In review', v: 'warning' as const, f: 8 }, { n: 'Cirrus', o: 'Mina Cho', s: 'Draft', v: 'secondary' as const, f: 3 }, { n: 'Delta', o: 'Leo Grant', s: 'Blocked', v: 'destructive' as const, f: 21 }];"
d('Table',T,'''<div hlmTableContainer aria-label="Projects table"><table hlmTable><caption>Sample projects</caption><thead><tr><th scope="col">Project</th><th scope="col">Owner</th><th scope="col">Status</th><th scope="col" class="num">Files</th></tr></thead><tbody>@for (r of rows; track r.n) {<tr><td>{{ r.n }}</td><td>{{ r.o }}</td><td><span hlmBadge [variant]="r.v">{{ r.s }}</span></td><td class="num">{{ r.f }}</td></tr>}</tbody></table></div>''',ROWS)
d('Card',T,'''<div class="d-col"><section hlmCard [size]="size()"><div hlmCardHeader><h3 hlmCardTitle>Invite your team</h3><p hlmCardDescription>Collaborators can comment and edit.</p></div><div hlmCardContent>3 of 10 seats used.</div><div hlmCardFooter><button hlmBtn>Invite</button><button hlmBtn variant="ghost">Later</button></div></section></div>''',"readonly size = input<'default' | 'sm'>('default');")
d('Badge',T,'''<div class="d-row">@for (v of v; track v) {<span hlmBadge [variant]="v">{{ v }}</span>}<span hlmBadge variant="success"><ng-icon name="phosphorCheck" />Verified</span></div>''',"readonly v = ['default', 'secondary', 'outline', 'success', 'warning', 'destructive'] as const;")
d('Avatar',T,'''<div class="d-row"><hlm-avatar name="Asha Rao" size="sm" /><hlm-avatar name="Dev Shah" /><hlm-avatar name="Mina Cho" size="lg" /><div class="zdx-avatar-group"><hlm-avatar name="Asha Rao" /><hlm-avatar name="Dev Shah" /><hlm-avatar name="Leo Grant" /></div></div>''')
d('Accordion',T,'''<div class="d-col"><div hlmAccordion>@for (q of qa; track q.q) {<div hlmAccordionItem><hlm-accordion-trigger>{{ q.q }}</hlm-accordion-trigger><brn-accordion-content><div class="zdx-accordion-body">{{ q.a }}</div></brn-accordion-content></div>}</div></div>''',
 "readonly qa = [{ q: 'Can I change plans later?', a: 'Yes. Changes apply from the next billing date.' }, { q: 'Who can see my files?', a: 'Only the people you invite.' }, { q: 'How do I export data?', a: 'Open Settings and choose Export.' }];")
d('DescriptionList',T,'''<dl hlmDescriptionList [layout]="layout()">@for (i of items; track i.k) {<div hlmDescriptionItem><dt>{{ i.k }}</dt><dd>{{ i.v }}</dd></div>}</dl>''',
 "readonly layout = input<'horizontal' | 'stacked'>('horizontal'); readonly items = [{ k: 'Owner', v: 'Asha Rao' }, { k: 'Plan', v: 'Pro, billed yearly' }, { k: 'Created', v: '12 March 2026' }, { k: 'Region', v: 'Mumbai' }];")
d('Timeline',T,'''<ol hlmTimeline><li hlmTimelineItem status="success"><time>09:10</time><strong>Brief approved</strong></li><li hlmTimelineItem status="success"><time>11:45</time><strong>Wireframes shared</strong></li><li hlmTimelineItem status="current" aria-current="step"><time>Today</time><strong>Design review</strong><div>Waiting for two comments.</div></li><li hlmTimelineItem><time>Next</time><strong>Handoff</strong></li></ol>''')
d('EmptyState',T,'''<div hlmEmpty><div hlmEmptyMedia><ng-icon name="phosphorFolder" /></div><h3 hlmEmptyTitle>No projects yet</h3><p hlmEmptyDescription>Create a project to start collecting work in one place.</p><div class="d-row"><button hlmBtn>Create project</button><button hlmBtn variant="outline">Import</button></div></div>''')
d('FilterBar','HlmDataImports, HlmFormImports, HlmButtonImports, HlmDropdownMenuImports','''<div class="d-wide" style="min-height:200px"><div hlmFilterBar><input hlmInput type="search" aria-label="Search projects" placeholder="Search projects" (input)="q.set($any($event.target).value)" />
 <button hlmFilterChip [hlmDropdownMenuTrigger]="menu"><ng-icon name="phosphorPlus" />Status{{ status() ? ': ' + status() : '' }}</button>
 <ng-template #menu><hlm-dropdown-menu>@for (s of statuses; track s) {<button hlmDropdownMenuRadio [cdkMenuItemChecked]="status() === s" (cdkMenuItemTriggered)="status.set(s)" [keepOpen]="false"><hlm-dropdown-menu-radio-indicator />{{ s }}</button>}</hlm-dropdown-menu></ng-template>
 @if (q() || status()) {<button hlmBtn variant="ghost" size="sm" (click)="clear($event)">Clear filters</button>}
 <span class="zdx-filter-count" role="status">{{ matches().length }} {{ matches().length === 1 ? "result" : "results" }}</span></div>
 <ul class="d-note">@for (r of matches(); track r.n) {<li>{{ r.n }} · {{ r.s }}</li>} @empty {<li>No matches. Clear filters to see everything.</li>}</ul></div>''',
 ROWS+""" readonly q = signal(''); readonly status = signal(''); readonly statuses = ['Active', 'In review', 'Draft', 'Blocked'];
  readonly matches = computed(() => this.rows.filter((r) => r.n.toLowerCase().includes(this.q().toLowerCase()) && (!this.status() || r.s === this.status())));
  clear(e: Event) { const box = (e.target as HTMLElement).closest('.zdx-filter-bar')!.querySelector('input')!; box.value = ''; this.q.set(''); this.status.set(''); box.focus(); }""")
d('PageHeader','HlmDataImports, HlmNavigationImports, HlmButtonImports','''<header hlmPageHeader><div><nav aria-label="Breadcrumb"><ol hlmBreadcrumbList><li hlmBreadcrumbItem><a href="#page-header">Projects</a></li><li hlmBreadcrumbItem><span aria-current="page">Atlas</span></li></ol></nav><h2 hlmPageTitle>Atlas redesign</h2><p hlmPageDescription>Updated 2 hours ago by Asha Rao.</p></div><div hlmPageActions><button hlmBtn variant="outline">Share</button><button hlmBtn>New file</button></div></header>''')
icons='Bell Check CheckCircle Copy Folder Gear House Info Plus Sidebar Users Warning X XCircle'.split()
names=[x.split('export class ')[1].split('Demo')[0] for x in D]
head=f"""import {{ Component, computed, input, signal }} from '@angular/core';
import {{ NgIcon, provideIcons }} from '@ng-icons/core';
import {{ {', '.join('phosphor'+i for i in icons)} }} from '@ng-icons/phosphor-icons/regular';
import {{ toast }} from '@spartan-ng/brain/sonner';
import {{ HlmButtonImports }} from './helm/button';
import {{ HlmDropdownMenuImports }} from './helm/dropdown-menu';
import {{ HlmFormImports }} from './helm/forms';
import {{ HlmFeedbackImports }} from './helm/feedback';
import {{ HlmNavigationImports }} from './helm/navigation';
import {{ HlmDataImports }} from './helm/data';

const icons = provideIcons({{ {', '.join('phosphor'+i for i in icons)} }});
"""
open('src/all-demos.ts','w').write(head+'\n\n'.join(D)+'\n\nexport const moreDemos = {'+', '.join(f'{n}: {n}Demo' for n in names)+'};\n')
print(len(names))
