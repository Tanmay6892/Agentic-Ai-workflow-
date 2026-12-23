import re
import shutil
# One source for READMEs, previews, types, bundle header and preview-page metadata.
import json,re,os,shutil
C=[]
def c(name,label,group,css,file,height,intro,html,api,do,dont,a11y,controls=(),imp=None):
    C.append(dict(name=name,label=label,group=group,css=css,file=file,height=height,intro=intro,html=html,api=api,do=do,dont=dont,a11y=a11y,controls=list(controls),imp=imp))
flag=lambda n:{'name':n,'type':'flag'}
sel=lambda n,*o:{'name':n,'type':'select','options':list(o)}
F,B,N,T='Forms','Feedback','Navigation','Data and content'
c('Button','Button',F,['button'],'button',380,'','','','','','',[sel('variant','default','outline','secondary','ghost','destructive','link'),sel('size','default','xs','sm','lg','icon-xs','icon-sm','icon','icon-lg'),{'name':'label','type':'text','value':'Button'},flag('disabled'),flag('loading')])
c('Input','Input',F,['input','field'],'forms',300,'A single line of text, such as a name, email or search term.',
 '<div hlmField>\n  <label hlmFieldLabel for="email">Email</label>\n  <input hlmInput id="email" type="email" />\n</div>',
 [('type','any native input type','text'),('forceInvalid','boolean','false'),('disabled','boolean','false')],
 ['Give every input a visible label.','Set type and autocomplete so the right keyboard and autofill appear.','Say how to fix an error, next to the field.'],
 ['Don\'t use the placeholder as the label.','Don\'t size a field far beyond the content it expects.'],
 'Native input. Link help and error text with aria-describedby. Invalid sets aria-invalid with a red edge and ring, so pair it with a written message.',[flag('disabled'),flag('invalid')])
c('Textarea','Textarea',F,['textarea','field'],'forms',220,'Free text that may run over several lines.',
 '<textarea hlmTextarea id="feedback" maxlength="200"></textarea>',[('rows','number','2'),('forceInvalid','boolean','false'),('disabled','boolean','false')],
 ['Show a character count when there is a limit.','Let people resize it vertically.'],['Don\'t use it for short values such as a name.'],'Native textarea with a label. Put the limit in the description so it is announced.',[flag('disabled'),flag('invalid')])
c('Select','Select',F,['select','field'],'forms',340,'Picks one value from a list that stays closed until needed.',
 '<div hlmSelect [value]="role()" (valueChange)="role.set($event)">\n  <hlm-select-trigger buttonId="role"><span hlmSelectValue placeholder="Choose a role"></span></hlm-select-trigger>\n  <div *hlmSelectPortal hlmSelectContent>\n    <div hlmSelectList><hlm-select-item value="Designer">Designer</hlm-select-item></div>\n  </div>\n</div>',
 [('value','the selected value','null'),('valueChange','output','-'),('disabled','boolean','false'),('invalid','boolean, on the trigger','false')],
 ['Use it for 5 or more options.','Write a placeholder that says what to choose.'],['Don\'t use it for two or three options; use a radio group.','Don\'t put actions in it; use a dropdown menu.'],
 'Arrow keys move, Enter selects, Escape closes and returns focus. Connect a label to buttonId.',[flag('disabled'),flag('invalid')])
c('Checkbox','Checkbox',F,['checkbox','field'],'forms',180,'Turns an independent option on or off, or selects several items.',
 '<hlm-checkbox inputId="updates" [(checked)]="updates" />\n<label for="updates">Email me product updates</label>',
 [('checked','boolean (two-way)','false'),('indeterminate','boolean','false'),('disabled','boolean','false'),('invalid','boolean','false')],
 ['Phrase the label so that checked means yes.','Use indeterminate for a partly selected group.'],['Don\'t use it for a setting that applies at once; use a switch.'],
 'A button with role checkbox. Space toggles it. The label must point to inputId.',[flag('disabled'),flag('invalid')])
c('RadioGroup','Radio group',F,['radio-group'],'forms',180,'Picks exactly one of a few options that are all visible.',
 '<div hlmRadioGroup aria-label="Plan" [value]="plan()" (valueChange)="plan.set($event)">\n  <hlm-radio value="free">Free</hlm-radio>\n  <hlm-radio value="pro">Pro</hlm-radio>\n</div>',
 [('value','string','-'),('valueChange','output','-'),('disabled','boolean, group or item','false')],
 ['Preselect the safest or most common option.','Name the group with aria-label or a legend.'],['Don\'t use it for more than about 6 options; use a select.'],
 'Native radios underneath, so Tab enters the group and arrow keys move the choice.',[flag('disabled')])
c('Switch','Switch',F,['switch'],'forms',140,'Turns a setting on or off with immediate effect.',
 '<hlm-switch inputId="alerts" [(checked)]="alerts" />\n<label for="alerts">Desktop notifications</label>',
 [('checked','boolean (two-way)','false'),('disabled','boolean','false')],
 ['Label the setting, not the state.','Apply the change straight away.'],['Don\'t use it in a form that needs a Save button; use a checkbox.'],
 'A button with role switch. Space or Enter toggles it, and position shows the state as well as colour.',[flag('disabled')])
c('Field','Field',F,['field','input','checkbox'],'forms',300,'The layout that joins a label, control, help text and error.',
 '<div hlmField [invalid]="hasError">\n  <label hlmFieldLabel for="name">Project name</label>\n  <input hlmInput id="name" aria-describedby="name-help" />\n  <p hlmFieldError id="name-help">Enter a project name.</p>\n</div>',
 [('orientation','vertical, horizontal','vertical'),('invalid','boolean','false')],
 ['Replace help text with the error when validation fails.','Validate on submit or on leaving the field.'],['Don\'t show errors before the person has had a chance to type.'],
 'The error uses role alert, so it is announced when it appears.')
c('Alert','Alert',B,['alert'],'feedback',460,'A persistent message inside the page about its state.',
 '<div hlmAlert variant="warning">\n  <ng-icon name="phosphorWarning" />\n  <div hlmAlertTitle>Storage almost full</div>\n  <div hlmAlertDescription>Free up space to keep uploading.</div>\n</div>',
 [('variant','default, info, success, warning, danger','default')],
 ['Keep the icon; colour alone must not carry the meaning.','Say what to do next.'],['Don\'t stack several alerts; combine them.','Don\'t use it for passing confirmations; use a toast.'],
 'warning and danger use role alert; the others use role status.')
c('Toast','Toast',B,['toast'],'feedback',320,'A short, passing confirmation that does not block work.',
 "<brn-sonner-toaster />\n\n// in code\nimport { toast } from '@spartan-ng/brain/sonner';\ntoast.success('Project saved');",
 [('toast(title, options)','description, action, duration','-'),('toast.success / error','typed shortcuts','-')],
 ['Keep it to one line where possible.','Offer Undo for reversible actions.'],['Don\'t put anything essential only in a toast.','Don\'t use it for form errors.'],
 'Announced through a live region. Toasts pause on hover.')
c('Dialog','Dialog',B,['dialog','button'],'feedback',360,'A modal window for a focused task or a decision that must be made now.',
 '<brn-dialog>\n  <brn-dialog-overlay class="zdx-overlay" />\n  <button hlmBtn brnDialogTrigger>Delete project</button>\n  <div *brnDialogContent="let ctx" class="zdx-dialog">\n    <h2 brnDialogTitle>Delete Atlas?</h2>\n    <p brnDialogDescription>You cannot undo this.</p>\n    <div hlmDialogFooter><button hlmBtn variant="outline" brnDialogClose>Cancel</button></div>\n  </div>\n</brn-dialog>',
 [('state','open, closed','closed'),('disableClose','boolean','false'),('closed','output','-')],
 ['Title it with the question or task.','Name the action on the button: "Delete project".'],['Don\'t open a dialog on top of a dialog.','Don\'t use it for information that can sit in the page.'],
 'Focus is trapped, Escape closes, and focus returns to the trigger.')
c('Popover','Popover',B,['popover','input','field'],'feedback',320,'A small panel anchored to a button, for extra controls or detail.',
 '<brn-popover sideOffset="4">\n  <button hlmBtn brnPopoverTrigger>Display settings</button>\n  <div *brnPopoverContent="let ctx" class="zdx-popover">...</div>\n</brn-popover>',
 [('align','start, center, end','center'),('sideOffset','number','0'),('state','open, closed','closed')],
 ['Keep it to a few controls.'],['Don\'t put long forms or critical decisions in it; use a dialog.'],'Opens from a button, Escape or an outside click closes it, and focus returns.')
c('Tooltip','Tooltip',B,['tooltip'],'feedback',160,'A brief label that appears on hover or focus.',
 '<button hlmBtn variant="ghost" size="icon" aria-label="Copy link" hlmTooltip="Copy link">\n  <ng-icon name="phosphorCopy" />\n</button>',
 [('hlmTooltip','text','-'),('position','top, right, bottom, left','top'),('showDelay / hideDelay','milliseconds','library default')],
 ['Use it to name icon-only buttons.','Keep it under one short sentence.'],['Don\'t put links or buttons inside.','Don\'t hide essential help in it; touch users may never see it.'],
 'Shows on keyboard focus as well as hover. Keep the aria-label on the button.')
c('Progress','Progress',B,['progress'],'feedback',180,'Shows how far a known or unknown task has got.',
 '<hlm-progress [value]="60" label="Upload progress" />\n<hlm-progress [value]="null" label="Loading" />',
 [('value','0 to 100, or null for unknown','0'),('label','accessible name','Progress')],
 ['Show a percentage or step text for long tasks.'],['Don\'t use it for waits under a second.'],'Role progressbar with a value. Reduced motion stops the animation.',[{'name':'value','type':'select','options':['60','0','25','90','100']}])
c('Skeleton','Skeleton',B,['skeleton'],'feedback',240,'A placeholder in the shape of content that is still loading.',
 '<div role="status" aria-label="Loading content">\n  <div hlmSkeleton style="height: 120px"></div>\n</div>',
 [('size','set with width and height','-')],['Match the layout of the real content.'],['Don\'t show it together with a spinner.'],'Blocks are hidden from screen readers; label the wrapper. Reduced motion stops the pulse.')
c('Tabs','Tabs',N,['tabs'],'navigation',200,'Switches between related views in the same place.',
 '<div hlmTabs="overview">\n  <div hlmTabsList aria-label="Project sections">\n    <button hlmTabsTrigger="overview">Overview</button>\n  </div>\n  <div hlmTabsContent="overview">...</div>\n</div>',
 [('hlmTabs','active tab key','-'),('variant','default, line (on the list)','default'),('activationMode','automatic, manual','automatic')],
 ['Use short, parallel labels.'],['Don\'t use tabs for steps that happen in order.','Don\'t wrap tabs onto two rows.'],'Arrow keys move between tabs, Home and End jump, and each panel is linked to its tab.',[sel('variant','default','line')])
c('Breadcrumb','Breadcrumb',N,['breadcrumb'],'navigation',100,'Shows where a page sits and links back up.',
 '<nav aria-label="Breadcrumb">\n  <ol hlmBreadcrumbList>\n    <li hlmBreadcrumbItem><a href="/projects">Projects</a></li>\n    <li hlmBreadcrumbItem><span aria-current="page">Atlas</span></li>\n  </ol>\n</nav>',
 [('aria-current="page"','on the last item','-')],['End with the current page, not linked.'],['Don\'t use it as the only navigation.','Don\'t show it for a flat site.'],'A labelled nav with an ordered list. Separators are decorative.')
c('Pagination','Pagination',N,['pagination'],'navigation',130,'Moves through a long list one page at a time.',
 '<hlm-pagination [(page)]="page" [total]="12" />',[('page','number (two-way)','1'),('total','number of pages','10')],
 ['Keep the page in the URL so it can be shared.'],['Don\'t paginate short lists.'],'A labelled nav; the current page has aria-current and ends are disabled.')
c('SidebarNav','Sidebar nav',N,['sidebar-nav'],'navigation',260,'The primary vertical list of destinations.',
 '<nav hlmSidebar aria-label="Main">\n  <span hlmSidebarGroupLabel>Workspace</span>\n  <a hlmSidebarItem href="/home" [active]="true"><ng-icon name="phosphorHouse" /><span>Home</span></a>\n</nav>',
 [('collapsed','boolean, icons only','false'),('active','boolean, on an item','false')],
 ['Keep to about 7 items per group.','Keep aria-label on items so the collapsed rail stays named.'],['Don\'t mix actions with destinations.'],'Links in a labelled nav; the current one has aria-current page.',[flag('collapsed')])
c('AppShell','App shell',N,['app-shell','sidebar-nav','page-header','button','avatar'],'navigation',420,'The frame of a product: header, sidebar and main area.',
 '<div hlmAppShell>\n  <header hlmAppShellHeader>...</header>\n  <div hlmAppShellBody>\n    <nav hlmSidebar aria-label="Main">...</nav>\n    <main hlmAppShellMain>...</main>\n  </div>\n</div>',
 [('parts','hlmAppShell, Header, Body, Main','-')],['Keep one main element per page.','Let people collapse the sidebar.'],['Don\'t nest shells.'],'Uses header, nav and main landmarks. The toggle reports aria-expanded.')
c('Table','Table',T,['table','badge'],'data',300,'Compares records across the same set of attributes.',
 '<div hlmTableContainer aria-label="Projects table">\n  <table hlmTable>\n    <thead><tr><th scope="col">Project</th><th scope="col" class="num">Files</th></tr></thead>\n    <tbody><tr><td>Atlas</td><td class="num">12</td></tr></tbody>\n  </table>\n</div>',
 [('class="num"','right-aligned figures','-'),('aria-selected','on a row','-')],['Right-align numbers.','Add an empty state for zero rows.'],['Don\'t use a table for layout.'],'Real table markup with scoped headers. The scroll container is focusable.')
c('Card','Card',T,['card','button'],'data',260,'Groups related content and its actions.',
 '<section hlmCard>\n  <div hlmCardHeader><h3 hlmCardTitle>Invite your team</h3><p hlmCardDescription>Collaborators can edit.</p></div>\n  <div hlmCardContent>3 of 10 seats used.</div>\n  <div hlmCardFooter><button hlmBtn>Invite</button></div>\n</section>',
 [('size','default, sm','default')],['Give each card one subject.'],['Don\'t nest cards.'],'Use section and a heading level that fits the page.',[sel('size','default','sm')])
c('Badge','Badge',T,['badge'],'data',100,'A short status or category label.',
 '<span hlmBadge variant="success">Active</span>',[('variant','default, secondary, outline, success, warning, destructive','default')],
 ['Use one or two words.','Keep the same colour for the same status everywhere.'],['Don\'t make it look clickable.'],'Text carries the meaning; colour only supports it.')
c('Avatar','Avatar',T,['avatar'],'data',100,'Represents a person or team with an image or initials.',
 '<hlm-avatar name="Asha Rao" src="/asha.jpg" />',[('name','string, required','-'),('src','image URL','initials'),('size','sm, default, lg','default')],
 ['Always pass name; it is the accessible label and the fallback.'],['Don\'t use it as the only way to identify someone in a list.'],'Exposed as one image named after the person.')
c('Accordion','Accordion',T,['accordion'],'data',300,'Stacked sections that open to show detail.',
 '<div hlmAccordion>\n  <div hlmAccordionItem>\n    <hlm-accordion-trigger>Can I change plans?</hlm-accordion-trigger>\n    <hlm-accordion-content>Yes.</hlm-accordion-content>\n  </div>\n</div>',
 [('type','single, multiple','single'),('isOpened','boolean, on an item','false')],['Write headings that answer "is this the section I need?".'],['Don\'t hide content most people must read.'],'Headings with buttons that report aria-expanded.')
c('DescriptionList','Description list',T,['description-list'],'data',240,'Label and value pairs for one record.',
 '<dl hlmDescriptionList>\n  <div hlmDescriptionItem><dt>Owner</dt><dd>Asha Rao</dd></div>\n</dl>',[('layout','horizontal, stacked','horizontal')],
 ['Keep labels short and consistent.'],['Don\'t use it to compare records; use a table.'],'Native dl, dt and dd, so pairs are announced together.',[sel('layout','horizontal','stacked')])
c('Timeline','Timeline',T,['timeline'],'data',300,'Events in order, with where things stand now.',
 '<ol hlmTimeline>\n  <li hlmTimelineItem status="success"><time>09:10</time><strong>Brief approved</strong></li>\n</ol>',[('status','default, current, success, danger','default')],
 ['Keep one order, and say the time of each event.'],['Don\'t rely on the dot colour alone; word the outcome.'],'An ordered list. Mark the current step with aria-current step.')
c('EmptyState','Empty state',T,['empty-state','button'],'data',320,'Explains why there is nothing here and what to do next.',
 '<div hlmEmpty>\n  <div hlmEmptyMedia><ng-icon name="phosphorFolder" /></div>\n  <h3 hlmEmptyTitle>No projects yet</h3>\n  <p hlmEmptyDescription>Create a project to get started.</p>\n  <button hlmBtn>Create project</button>\n</div>',
 [('parts','hlmEmpty, Media, Title, Description','-')],['Offer the next action.','Tell first use apart from no search results.'],['Don\'t blame the person.'],'The icon is decorative; the heading carries the message.')
c('FilterBar','Filter bar',T,['filter-bar','input','button','dropdown-menu'],'data',300,'Search and filters that narrow a list or table.',
 '<div hlmFilterBar>\n  <input hlmInput type="search" aria-label="Search projects" />\n  <button hlmFilterChip [hlmDropdownMenuTrigger]="status">Status</button>\n  <span class="zdx-filter-count" role="status">4 results</span>\n</div>',
 [('parts','hlmFilterBar, hlmFilterChip','-')],['Show the applied value on the chip and the result count.','Offer one Clear filters action.'],['Don\'t clear filters on navigation back.'],'Role search. The count is a status, so changes are announced.')
c('PageHeader','Page header',T,['page-header','breadcrumb','button'],'data',180,'The title, context and main actions of a page.',
 '<header hlmPageHeader>\n  <div><h1 hlmPageTitle>Atlas redesign</h1><p hlmPageDescription>Updated 2 hours ago.</p></div>\n  <div hlmPageActions><button hlmBtn>New file</button></div>\n</header>',
 [('parts','hlmPageHeader, Title, Description, Actions','-')],['Use one h1 per page.','Keep to one primary action.'],['Don\'t crowd it with filters; use a filter bar.'],'A header with a real heading.')
c('DropdownMenu','Dropdown menu',F,['dropdown-menu'],'dropdown-menu',380,'','','','','','',[sel('side','bottom','top','right','left'),sel('align','start','center','end')])

V='Conversation'
def n(name,label,group,css,file,height,intro,html,do,dont,a11y,api=None,controls=()):
    c(name,label,group,css,file,height,intro,html,api or [('see Usage','attributes and parts','-')],do,dont,a11y,controls)
n('Autocomplete','Autocomplete',F,['listbox','input-group','select'],'inputs',320,'A text field that suggests matches while keeping free text.','<div brnAutocomplete brnPopover [search]="q()" (searchChange)="q.set($event)">\n  <div brnAutocompleteAnchor class="zdx-input-group"><input brnAutocompleteInput class="zdx-input-group-input" /></div>\n  <div *brnPopoverContent brnAutocompleteContent class="zdx-listbox">\n    <div brnAutocompleteList><div hlmAutocompleteItem value="Figma">Figma</div></div>\n  </div>\n</div>',['Use it when any typed value is valid.'],['Don\'t use it when the value must come from the list; use a combobox.'],'Arrow keys move through suggestions, Enter accepts, Escape closes.')
n('Combobox','Combobox',F,['listbox','input-group','select'],'inputs',340,'A searchable list where the value must be one of the options.','<div brnCombobox brnPopover [value]="value()" (valueChange)="value.set($event)">\n  <div brnComboboxAnchor class="zdx-input-group"><input brnComboboxInput brnComboboxPopoverTrigger class="zdx-input-group-input" /></div>\n  <div *brnPopoverContent brnComboboxContent class="zdx-listbox">\n    <div brnComboboxList><div hlmComboboxItem value="Figma">Figma</div></div>\n  </div>\n</div>',['Use it for long lists.','Show an empty message when nothing matches.'],['Don\'t use it for fewer than about 8 options.'],'Combobox and listbox roles; arrow keys and Enter select.')
n('NativeSelect','Native select',F,['native-select'],'inputs',120,'The browser select, styled.','<select hlmNativeSelect id="tz"><option>India (IST)</option></select>',['Prefer it on mobile and in long plain lists.'],['Don\'t use it when options need icons or descriptions.'],'Fully native. Connect a label.',controls=[flag('disabled')])
n('InputGroup','Input group',F,['input-group','button'],'inputs',200,'An input joined with icons, text or a button.','<div hlmInputGroup>\n  <span hlmInputGroupAddon>https://</span>\n  <input hlmInputGroupInput aria-label="Website" />\n</div>',['Keep addons short.'],['Don\'t rely on an addon as the only label.'],'The group shows one focus ring. Each input still needs a name.')
n('InputOtp','Input OTP',F,['input-otp'],'inputs',160,'Fixed-length code entry, one box per character.','<hlm-input-otp [length]="6" [(value)]="code" label="One-time code" />',['Allow paste.','Say where the code was sent.'],['Don\'t use it for values people need to read back.'],'One real input underneath, so paste and autofill work.')
n('Label','Label',F,['field','input'],'inputs',120,'The visible name of a control.','<label hlmLabel for="name">Display name</label>\n<input hlmInput id="name" />',['Keep it short and specific.'],['Don\'t replace it with a placeholder.'],'Clicking the label focuses its control.')
n('Slider','Slider',F,['slider'],'inputs',180,'Picks a number or range by dragging.','<hlm-slider [(value)]="volume" [min]="0" [max]="100" label="Volume" />',['Show the current value.'],['Don\'t use it when an exact number matters; use an input.'],'Slider role; arrow keys step, Home and End jump.',controls=[flag('disabled')])
n('Toggle','Toggle',F,['toggle'],'inputs',120,'A button that stays on or off.','<button hlmToggle aria-label="Bold"><ng-icon name="phosphorTextB" /></button>',['Name icon-only toggles.'],['Don\'t change the label when the state changes.'],'Reports aria-pressed.')
n('ToggleGroup','Toggle group',F,['toggle'],'inputs',180,'Related toggles for one or several choices.','<div hlmToggleGroup type="single" [nullable]="false" [value]="view()" (valueChange)="view.set($event)">\n  <button hlmToggleGroupItem value="list">List</button>\n</div>',['Use single for view switching.'],['Don\'t exceed about 5 items.'],'Each item reports its pressed state.')
n('ButtonGroup','Button group',F,['button-group','button'],'inputs',120,'Joins closely related actions.','<div hlmButtonGroup aria-label="Zoom">\n  <button hlmBtn variant="outline">Zoom out</button>\n  <button hlmBtn variant="outline">Zoom in</button>\n</div>',['Use one variant across the group.'],['Don\'t put a destructive action beside safe ones.'],'Role group with a name.')
n('Calendar','Calendar',F,['calendar'],'inputs',380,'A month grid for picking a date.','<hlm-calendar [(date)]="date" />',['Set min and max to block invalid dates.'],['Don\'t use it for birth dates; let people type.'],'Grid with arrow key movement. Uses the native date adapter.')
n('DatePicker','Date picker',F,['date-picker','calendar','popover'],'inputs',440,'A button or typed input that opens a calendar, on the Spartan brain date-picker.','<hlm-date-picker buttonId="due" [(date)]="due" />\n<hlm-date-picker [min]="today" [(date)]="start">\n  <hlm-date-picker-input inputId="start" placeholder="YYYY-MM-DD" />\n</hlm-date-picker>',['Show the date in an unambiguous format.'],['Don\'t force the calendar when typing is faster.'],'Escape closes and returns focus.',controls=[flag('disabled')])
n('Questionnaire','Questionnaire',F,['questionnaire','button'],'conversation',320,'Asks questions one at a time, as an AI assistant or onboarding flow would.','<form brnQuestionnaire>\n  <fieldset brnQuestionnaireItem name="role" required>\n    <legend brnQuestionnaireTitle>What is your role?</legend>\n    <div brnQuestionnaireChoices>\n      <label brnQuestionnaireChoice value="Designer"><input brnQuestionnaireChoiceInput /><span brnQuestionnaireChoiceLabel>Designer</span></label>\n    </div>\n    <p brnQuestionnaireError>Choose an answer.</p>\n  </fieldset>\n  <button brnQuestionnaireNext>Next</button>\n</form>',['Show progress and allow going back.'],['Don\'t ask what you can already infer.'],'Native fieldsets and inputs; errors are tied to the question.')
n('AlertDialog','Alert dialog',B,['dialog','button'],'overlays',360,'A dialog that needs an explicit answer before anything else.','<brn-alert-dialog>\n  <brn-alert-dialog-overlay class="zdx-overlay" />\n  <button hlmBtn brnAlertDialogTrigger>Remove</button>\n  <div *brnAlertDialogContent="let ctx" class="zdx-dialog">...</div>\n</brn-alert-dialog>',['Name the consequence.'],['Don\'t use it for routine confirmations; offer undo.'],'Role alertdialog; clicking outside does not dismiss it.')
n('Sheet','Sheet',B,['sheet','dialog','field','input','button'],'overlays',420,'A panel that slides in from an edge.','<brn-sheet side="right">\n  <brn-sheet-overlay class="zdx-overlay" />\n  <button hlmBtn brnSheetTrigger>Edit</button>\n  <div *brnSheetContent="let ctx" class="zdx-sheet" data-side="right">...</div>\n</brn-sheet>',['Use it for side tasks that keep page context.'],['Don\'t nest sheets.'],'Modal dialog behaviour with focus trap.')
n('Drawer','Drawer',B,['sheet','dialog','field','input','button'],'overlays',420,'A bottom panel that can be dragged closed.','<brn-drawer direction="bottom">\n  <brn-drawer-overlay class="zdx-overlay" />\n  <button hlmBtn brnDrawerTrigger>Open</button>\n  <div *brnDrawerContent="let ctx" class="zdx-drawer">...</div>\n</brn-drawer>',['Prefer it on small screens.'],['Don\'t depend on dragging; give a button too.'],'Modal dialog behaviour; Escape closes.')
n('HoverCard','Hover card',B,['popover','button'],'overlays',240,'A preview shown when hovering a link.','<brn-hover-card>\n  <button hlmBtn variant="link" brnHoverCardTrigger>@asha</button>\n  <div *brnHoverCardContent class="zdx-popover">...</div>\n</brn-hover-card>',['Use it for optional previews.'],['Don\'t put essential information only here; touch has no hover.'],'Supplementary content only.')
n('Spinner','Spinner',B,['spinner','button'],'overlays',100,'Shows that something is in progress.','<span hlmSpinner></span>',['Pair it with text for long waits.'],['Don\'t show several at once.'],'Role status with a name.')
n('Command','Command',N,['command','select'],'menus',300,'A searchable list of actions.','<div hlmCommand class="zdx-command">\n  <input brnCommandInput aria-label="Search commands" />\n  <div brnCommandList><button hlmCommandItem value="New file">New file</button></div>\n</div>',['Show keyboard shortcuts.'],['Don\'t make it the only way to reach an action.'],'Type to filter, arrows to move, Enter to run.')
n('ContextMenu','Context menu',N,['menubar','dropdown-menu'],'menus',320,'A menu opened by right-click on an area.','<div hlmContextArea [cdkContextMenuTriggerFor]="menu">...</div>\n<ng-template #menu><hlm-dropdown-menu>...</hlm-dropdown-menu></ng-template>',['Mirror these actions somewhere visible.'],['Don\'t hide primary actions in it.'],'Opens with the menu key or Shift F10 when focused.')
n('Menubar','Menubar',N,['menubar','dropdown-menu'],'menus',300,'A row of menus, as in desktop editors.','<div hlmMenubar>\n  <button hlmMenubarTrigger [cdkMenuTriggerFor]="menu">File</button>\n</div>',['Use it for dense productivity tools.'],['Don\'t use it for site navigation.'],'Menubar role; left and right arrows move between menus.')
n('NavigationMenu','Navigation menu',N,['menubar','popover','sidebar-nav'],'menus',280,'Top site navigation with panels.','<nav brnNavigationMenu>\n  <ul brnNavigationMenuList>\n    <li brnNavigationMenuItem id="product">\n      <button brnNavigationMenuTrigger>Product</button>\n      <div *brnNavigationMenuContent>...</div>\n    </li>\n  </ul>\n</nav>',['Group links by user goal.'],['Don\'t nest a second level of panels.'],'Buttons open panels; links stay links.')
n('AspectRatio','Aspect ratio',T,['aspect-ratio'],'content',300,'Holds media at a fixed proportion.','<hlm-aspect-ratio [ratio]="16 / 9"><img src="cover.jpg" alt="" /></hlm-aspect-ratio>',['Use it to prevent layout shift.'],['Don\'t crop faces or text.'],'Layout only; the content carries its own name.',controls=[sel('ratio','1.7778','1','1.3333')])
n('Carousel','Carousel',T,['carousel','calendar'],'content',280,'Shows one item at a time from a short set.','<hlm-carousel [slides]="[\'Discover\', \'Define\']" label="Design phases" />',['Show position and controls.'],['Don\'t auto-advance.','Don\'t hide important content in later slides.'],'Named region with slide buttons and arrow keys. Built on Embla.')
n('Chart','Chart',T,['chart','input-group'],'content',320,'A single-series bar or line chart on TanStack Charts. For more series, use tanstack-chart with hlmChart and HLM_CHART_THEME.','<hlm-chart type="bar" [data]="months" label="Tasks per month" />',['Name what is measured.'],['Don\'t pass several series to hlm-chart; compose them on tanstack-chart.'],'The chart has a name and a hidden data table repeats the values.',controls=[sel('type','bar','line')])
n('CodeBlock','Code block',T,['code-block','calendar','input-group'],'content',180,'Shows code with a copy button.','<hlm-code-block title="button.html" [code]="snippet" [lineNumbers]="true" [highlighted]="[2]" />',['Label the file or language.'],['Don\'t use it for single words.'],'Scrollable and focusable; copying is announced. Line numbers, wrap and highlighted, added or removed lines. No syntax highlighting, as in stock Spartan.')
n('Collapsible','Collapsible',T,['collapsible','button'],'content',220,'Shows or hides one extra block.','<div brnCollapsible>\n  <button brnCollapsibleTrigger>Toggle</button>\n  <div brnCollapsibleContent class="zdx-collapsible-body">...</div>\n</div>',['Keep the summary useful when closed.'],['Don\'t stack many; use an accordion.'],'The trigger reports aria-expanded.')
n('DataTable','Data table',T,['data-table','table','checkbox','input','button'],'content',400,'A table with filtering, sorting, selection and paging.','<div hlmTableContainer>\n  <table hlmTable>\n    <thead><tr><th [attr.aria-sort]="sort()"><button class="zdx-sort" (click)="table.getColumn(\'name\').toggleSorting()">Project</button></th></tr></thead>\n    <tbody>@for (row of table.getRowModel().rows; track row.id) {<tr><td>{{ row.original.name }}</td></tr>}</tbody>\n  </table>\n</div>',['Keep selection across pages.','Announce the selected count.'],['Don\'t paginate under about 10 rows in production.'],'Sort headers are buttons with aria-sort. State, sorting, filtering, selection, column visibility and paging come from TanStack Table (injectTable).')
n('Item','Item',T,['item','button'],'content',200,'A row with media, text and an action.','<div hlmItem>\n  <div hlmItemMedia>...</div>\n  <div hlmItemContent><div hlmItemTitle>Title</div></div>\n  <div hlmItemActions>...</div>\n</div>',['Keep one action per row.'],['Don\'t nest interactive rows.'],'Layout only; use list markup for collections.')
n('Kbd','Kbd',T,['kbd'],'content',90,'Displays a keyboard key.','<kbd hlmKbd>Ctrl</kbd> <kbd hlmKbd>K</kbd>',['Match the user\'s platform.'],['Don\'t style non-keys with it.'],'Native kbd element.')
n('Resizable','Resizable',T,['resizable','aspect-ratio'],'content',240,'Panels the user can resize.','<div brnResizableGroup class="zdx-resizable">\n  <div brnResizablePanel [defaultSize]="35">...</div>\n  <div brnResizeHandle class="zdx-resize-handle"></div>\n  <div brnResizablePanel [defaultSize]="65">...</div>\n</div>',['Set a minimum size.'],['Don\'t use it on narrow screens.'],'The handle is a focusable separator moved with arrow keys.')
n('ScrollArea','Scroll area',T,['scroll-area'],'content',240,'A bounded scrolling region with a quiet scrollbar.','<ng-scrollbar hlmScrollArea aria-label="Versions" style="height: var(--size-180)">...</ng-scrollbar>',['Name the region.'],['Don\'t nest scroll areas.'],'Focusable so it scrolls by keyboard. Built on ngx-scrollbar, as in stock Spartan.')
n('Separator','Separator',T,['separator'],'content',140,'A thin line that divides content.','<div hlmSeparator></div>\n<div hlmSeparator orientation="vertical"></div>',['Use spacing first, lines second.'],['Don\'t box every item with lines.'],'Decorative by default.')
n('Attachment','Attachment',V,['attachment','item','spinner'],'conversation',200,'A file in a message or composer.','<div hlmAttachment>\n  <div hlmAttachmentMedia>...</div>\n  <div hlmAttachmentContent><div hlmAttachmentTitle>notes.pdf</div></div>\n</div>',['Show type, size and upload state.'],['Don\'t hide the remove action.'],'Use aria-busy while uploading and name the remove button.')
n('Bubble','Bubble',V,['bubble'],'conversation',260,'The container of one chat message.','<div hlmBubble variant="muted">Can you summarise the research?</div>',['Keep one idea per bubble.'],['Don\'t rely on colour alone to show the sender.'],'Plain text container.')
n('Marker','Marker',V,['marker','spinner'],'conversation',160,'A system note or divider in a conversation.','<div hlmMarker>Today</div>',['Use it for events, not messages.'],['Don\'t mark every message.'],'Add role status for live states such as thinking.')
n('Message','Message',V,['message','bubble','avatar'],'conversation',200,'Lays out sender, bubble and metadata.','<div hlmMessage align="end">\n  <div hlmMessageContent><div hlmBubble variant="default">Hello</div></div>\n</div>',['Identify AI messages clearly.'],['Don\'t repeat the avatar on every consecutive line.'],'Keep the sender in text for screen readers.')
n('MessageScroller','Message scroller',V,['message-scroller','message','bubble','button'],'conversation',380,'A chat viewport that follows new messages without stealing the reader\'s place.','<div brnMessageScrollerProvider [autoScroll]="true">\n  <div brnMessageScroller class="zdx-scroller">\n    <div brnMessageScrollerViewport class="zdx-scroller-viewport">\n      <div brnMessageScrollerContent class="zdx-scroller-content">...</div>\n    </div>\n    <button brnMessageScrollerButton direction="end">Latest</button>\n  </div>\n</div>',['Offer a jump-to-latest control.'],['Don\'t force scroll while someone reads history.'],'The content is a live log.')
n('Trace','Trace',V,['trace','collapsible','button'],'conversation',260,'The steps an AI agent took, with their status.','<ol hlmTrace>\n  <li hlmTraceStep>Searched notes</li>\n  <li hlmTraceStep status="running">Writing summary</li>\n</ol>',['Use plain words for each step.','Let people collapse it.'],['Don\'t show raw logs.'],'Ordered list; word the status, don\'t rely on the dot.')

order=['Button','Input','Textarea','Select','Checkbox','RadioGroup','Switch','Field','DropdownMenu']
C.sort(key=lambda x:(['Forms',B,N,T,V].index(x['group']),order.index(x['name']) if x['name'] in order else 0))
out='out/components/'
import sys; sys.path.insert(0,'.')
from snippets import SNIPPETS
# Import lines and API rows are read from the helm sources, so guides cannot drift from the code.
PARTS={}
for f in sorted(__import__('glob').glob('src/helm/*.ts')):
    src=open(f).read(); module=os.path.basename(f)[:-3]
    export=re.search(r'export const (Hlm\w+Imports)',src).group(1)
    for block in re.split(r'(?=^@(?:Component|Directive)\()',src,flags=re.M):
        sel_=re.search(r"selector: '([^']+)'",block)
        if not sel_: continue
        token=re.findall(r'(hlm-[\w-]+|hlm[A-Z]\w*)',sel_.group(1))[0]
        hd=re.search(r'hostDirectives: \[(.*?)\],?\s*(?:host:|imports:|template:|\}\)\s*(?:export|$))',block,re.S)
        ins=re.findall(r"readonly (\w+) = (?:input|model)\b",block)
        if hd:
            for group in re.findall(r"inputs: \[(.*?)\]",hd.group(1),re.S): ins+=[x.split(':')[-1].strip() for x in re.findall(r"'([^']+)'",group)]
        PARTS[token]=(module,export,sel_.group(1),list(dict.fromkeys(ins)))
def usage_modules(html):
    tokens=re.findall(r'<(hlm-[\w-]+)',html)+re.findall(r'[\s*\[](hlm[A-Z]\w*)',html)
    return list(dict.fromkeys((PARTS[t][0],PARTS[t][1]) for t in tokens if t in PARTS)),list(dict.fromkeys(t for t in tokens if t in PARTS))
def import_lines(mods,html):
    lines=[f"import {{ {e} }} from '@zadex/helm/{m}';" for m,e in mods]
    if '<hlm-toaster' in html: lines.append("import { toast } from '@zadex/helm/toast';")
    return '\n'.join(lines)
def tokens_row(css):
    used=sorted({t for f in css[:1] for t in re.findall(r'var\(--([\w-]+)\)',open(f'src/styles/{f}.css').read())})
    g={'Color':[t for t in used if t.startswith('color-')],'Space and size':[t for t in used if t.startswith(('space-','control-','icon-'))],'Shape, type and depth':[t for t in used if not t.startswith(('color-','space-','control-','icon-'))]}
    return '| Part | Tokens |\n|---|---|\n'+'\n'.join(f'| {k} | {", ".join(v)} |' for k,v in g.items() if v)
kebab=lambda n:re.sub(r'(?<!^)([A-Z])',r'-\1',n).lower()
for x in C:
    d=out+x['name'];os.makedirs(d,exist_ok=True)
    if x['name'] in ('Button','DropdownMenu'):
        # Hand-written guides: seed them from the design system on a fresh checkout.
        for f in ('README.md','preview.html'):
            if not os.path.exists(d+'/'+f): shutil.copy('../zadex/project/components/'+x['name']+'/'+f,d+'/'+f)
        if x['name']=='DropdownMenu':
            r=open(d+'/README.md').read()
            if "helm/button'" not in r:
                open(d+'/README.md','w').write(r.replace("@zadex/helm/dropdown-menu';","@zadex/helm/dropdown-menu';\nimport { HlmButtonImports } from '@zadex/helm/button';",1))
        s=open(d+'/preview.html').read().replace('group="Actions"','group="Forms"');open(d+'/preview.html','w').write(s);continue
    lang=SNIPPETS.get(x['name'],x['html'])
    mods,tokens=usage_modules(lang)
    api=x['api']
    if api and api[0][0]=='see Usage':
        api=[(f"`{PARTS[t][2]}`",', '.join(PARTS[t][3]) or 'no inputs','-') for t in tokens if PARTS[t][0] not in ('button',)or x['name'].startswith('Button')]
    head='| Part | Inputs | Default |' if x['api'] and x['api'][0][0]=='see Usage' else '| Input | Values | Default |'
    md=f"""{x['intro']}

## Usage

```ts
{import_lines(mods,lang)}
```

```html
{lang}
```

## API

{head}
|---|---|---|
"""+'\n'.join(f'| {a} | {b} | {d_} |' for a,b,d_ in api)+'\n\n## Do\n\n'+'\n'.join('- '+s for s in x['do'])+"\n\n## Don't\n\n"+'\n'.join('- '+s for s in x['dont'])+f"\n\n## Accessibility\n\n{x['a11y']}\n\n## Tokens\n\n{tokens_row(x['css'])}\n"
    open(d+'/README.md','w').write(md)
    open(d+'/preview.html','w').write(f'<!-- @dsCard group="{x["group"]}" height={x["height"]} -->\n<div id="v" style="padding:16px;min-height:{x["height"]-40}px;background:var(--color-background-default);box-sizing:border-box"></div>\n<script>window.Zadex.mount(document.getElementById("v"), "{x["name"]}");</script>\n')
# types
dts=''
for x in C:
    props=[]
    for k in x['controls']:
        t=' | '.join(f"'{o}'" for o in k['options']) if k['type']=='select' else 'boolean' if k['type']=='flag' else 'string'
        props.append(f"  {k['name']}?: {t};")
    dts+=f"export interface {x['name']}Props {{\n"+''.join(p+'\n' for p in props)+'}\n'
dts+='export type ZadexComponent = '+' | '.join(f"'{x['name']}'" for x in C)+';\nexport interface ZadexHandle { set(props: Record<string, unknown>): void; destroy(): void; }\ndeclare global { interface Window { Zadex: { mount(el: Element, name: ZadexComponent, props?: Record<string, unknown>): Promise<ZadexHandle> } } }\n'
open(out+'index.d.ts','w').write(dts)
json.dump([{k:x[k] for k in ('name','label','group','height','controls')}|{'id':kebab(x['name'])} for x in C],open(out+'meta.json','w'))
print(len(C))
