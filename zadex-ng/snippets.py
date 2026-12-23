# Usage snippets for the components that moved onto hlm wrappers. Read by gen_docs.py.
def modal(P, tag, trigger, extra=''):
    return f'''<hlm-{tag}{extra}>
  <button hlmBtn variant="outline" hlm{P}Trigger>{trigger}</button>
  <div *hlm{P}Portal="let ctx" hlm{P}Content>
    <div hlm{P}Header>
      <h2 hlm{P}Title>Title</h2>
      <p hlm{P}Description>What happens next.</p>
    </div>
    <div hlm{P}Footer>
      <button hlmBtn variant="outline" (click)="ctx.close()">Cancel</button>
      <button hlmBtn (click)="ctx.close()">Confirm</button>
    </div>
  </div>
</hlm-{tag}>'''

SNIPPETS = {
'Autocomplete': '''<div hlmAutocomplete [search]="q()" (searchChange)="q.set($event)">
  <div hlmAutocompleteAnchor><input hlmAutocompleteInput aria-label="Design tool" /></div>
  <div *hlmPopoverPortal hlmAutocompleteContent>
    <div hlmAutocompleteList><div hlmAutocompleteItem value="Figma">Figma</div></div>
  </div>
</div>''',
'Combobox': '''<div hlmCombobox [value]="value()" (valueChange)="value.set($event)">
  <div hlmComboboxAnchor><input hlmComboboxInput aria-label="Design tool" /></div>
  <div *hlmPopoverPortal hlmComboboxContent>
    <p hlmComboboxEmpty>No tool found.</p>
    <div hlmComboboxList><div hlmComboboxItem value="Figma">Figma</div></div>
  </div>
</div>''',
'Dialog': modal('Dialog', 'dialog', 'Edit project'),
'AlertDialog': modal('AlertDialog', 'alert-dialog', 'Remove member'),
'Sheet': modal('Sheet', 'sheet', 'Edit profile', ' side="right"'),
'Drawer': modal('Drawer', 'drawer', 'Open drawer', ' direction="bottom"').replace('<div hlmDrawerHeader>', '<div hlmDrawerHandle></div>\n    <div hlmDrawerHeader>'),
'Popover': '''<hlm-popover sideOffset="4" align="start">
  <button hlmBtn variant="outline" hlmPopoverTrigger>Display settings</button>
  <div *hlmPopoverPortal hlmPopoverContent>...</div>
</hlm-popover>''',
'HoverCard': '''<hlm-hover-card>
  <button hlmBtn variant="link" hlmHoverCardTrigger>@asha</button>
  <div *hlmHoverCardPortal hlmHoverCardContent>...</div>
</hlm-hover-card>''',
'Toast': '''<!-- once, near the app root -->
<hlm-toaster />

<!-- in the component: import { toast } from '@zadex/helm/toast' -->
<button hlmBtn (click)="save()">Save</button>''',
'Questionnaire': '''<form hlmQuestionnaire>
  <fieldset hlmQuestionnaireItem name="role" required>
    <legend hlmQuestionnaireTitle>What is your role?</legend>
    <div hlmQuestionnaireChoices>
      <label hlmQuestionnaireChoice value="Designer"><input hlmQuestionnaireChoiceInput /><span hlmQuestionnaireChoiceLabel>Designer</span></label>
    </div>
    <p hlmQuestionnaireError>Choose an answer.</p>
  </fieldset>
  <button hlmBtn hlmQuestionnaireNext type="button">Next</button>
</form>''',
'Command': '''<div hlmCommand>
  <div hlmCommandSearch><input hlmCommandInput aria-label="Search commands" /></div>
  <div hlmCommandList aria-label="Commands"><button hlmCommandItem value="New file">New file</button></div>
</div>''',
'NavigationMenu': '''<nav hlmNavigationMenu aria-label="Site">
  <ul hlmNavigationMenuList>
    <li hlmNavigationMenuItem id="product">
      <button hlmNavigationMenuTrigger>Product</button>
      <div *hlmNavigationMenuPortal hlmNavigationMenuContent><a hlmNavigationMenuLink href="/overview">Overview</a></div>
    </li>
    <li hlmNavigationMenuItem id="pricing"><a hlmNavigationMenuLink topLevel href="/pricing">Pricing</a></li>
  </ul>
</nav>''',
'Collapsible': '''<div hlmCollapsible>
  <button hlmBtn variant="ghost" hlmCollapsibleTrigger>Toggle files</button>
  <div hlmCollapsibleContent>...</div>
</div>''',
'Resizable': '''<div hlmResizableGroup>
  <div hlmResizablePanel [defaultSize]="35">...</div>
  <div hlmResizableHandle aria-label="Resize panels"></div>
  <div hlmResizablePanel [defaultSize]="65">...</div>
</div>''',
'MessageScroller': '''<div hlmMessageScrollerProvider [autoScroll]="true">
  <div hlmMessageScroller>
    <div hlmMessageScrollerViewport aria-label="Conversation">
      <div hlmMessageScrollerContent>...</div>
    </div>
    <button hlmMessageScrollerButton direction="end" aria-label="Jump to latest">Latest</button>
  </div>
</div>''',
}
