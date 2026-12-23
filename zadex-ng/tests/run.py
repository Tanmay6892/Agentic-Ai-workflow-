"""Zadex component checks. Run with `npm test` (needs Python Playwright with Chromium)."""
import json, re, sys, pathlib
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'out/components'
AXE = ROOT / 'node_modules/axe-core/axe.min.js'
TOKENS = ROOT.parent / 'zadex/project/tokens.json'
if not TOKENS.exists():
    TOKENS = ROOT.parent / 'project/tokens.json'

def token_css(theme='light'):
    tok = json.load(open(TOKENS))
    val = lambda v: f'var(--{v[1:-1]})' if v.startswith('{') else v
    rows = [f"--{x['name']}:" + val(x['value'] if isinstance(x['value'], str) else x['value'][theme])
            for v in tok.values() if isinstance(v, dict) and 'tokens' in v for x in v['tokens']]
    rows += [f'--font-{k}:{v}' for k, v in tok['type']['families'].items()]
    return ':root{' + ';'.join(rows) + f';color-scheme:{theme}}}'

BASE_CSS = (OUT / 'bundle.css').read_text() + (ROOT / 'src/styles/demo.css').read_text()
CSS = token_css() + BASE_CSS
THEMES = {'light': CSS, 'dark': token_css('dark') + BASE_CSS}
NAMES = [m['name'] for m in json.load(open(OUT / 'meta.json'))]
results = []

def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))

AXE_JS = "()=>axe.run(document.body,{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}).then(r=>r.violations.map(v=>v.id+' x'+v.nodes.length+' '+v.nodes[0].html.slice(0,80)))"
DOC = '<!doctype html><html lang="en"><head><title>t</title></head><body><main></main></body></html>'

with sync_playwright() as p:
    browser = p.chromium.launch()

    def page(name, theme='light', width=1000):
        g = browser.new_page(viewport={'width': width, 'height': 800})
        g.set_default_timeout(3000)
        g.errors = []
        g.on('pageerror', lambda e: g.errors.append(str(e)[:120]))
        g.on('console', lambda m: m.type == 'error' and g.errors.append(m.text[:120]))
        g.set_content(DOC)
        g.add_style_tag(content=THEMES[theme] + 'body{background:var(--color-background-default);color:var(--color-text-default);font-family:var(--font-sans)}')
        g.add_script_tag(path=str(OUT / 'bundle.js'))
        g.evaluate("n=>window.Zadex.mount(document.querySelector('main'),n)", name)
        g.wait_for_timeout(350)
        g.add_script_tag(path=str(AXE))
        return g

    wait = lambda g: g.wait_for_timeout(400)

    def run(name, component, fn, theme='light', width=1000):
        g = page(component, theme, width)
        try:
            detail = fn(g)
            ok = all(detail.values()) and not g.errors
            check(name, ok, '' if ok else f'{detail} {g.errors[:2]}')
        except Exception as e:
            check(name, False, str(e).split('\n')[0][:160])
        g.close()

    # 1. every preview renders without errors and passes axe
    for theme in THEMES:
        for n in NAMES:
            run(f'render+axe {theme} {n}', n, lambda g: (lambda v: {'axe ' + '; '.join(v): not v})(g.evaluate(AXE_JS)), theme)
    for n in NAMES:
        run(f'reflow 320px {n}', n, lambda g: {'no sideways scroll': g.evaluate('document.documentElement.scrollWidth') <= 321}, width=320)

    # 2. overlays: keyboard open, focus, name, Escape, focus return
    for n, trigger, panel in [
        ('Dialog', '[hlmdialogtrigger]', '[role=dialog]'), ('AlertDialog', '[hlmalertdialogtrigger]', '[role=alertdialog]'),
        ('Sheet', '[hlmsheettrigger]', '[role=dialog]'), ('Drawer', '[hlmdrawertrigger]', '[role=dialog]'),
        ('Popover', '[hlmpopovertrigger]', '.zdx-popover'), ('DatePicker', '.zdx-date-trigger', '.zdx-popover'),
        ('DropdownMenu', '[hlmbtn]', '[role=menu]'), ('Select', '.zdx-select-trigger', '[role=listbox]')]:
        def overlay(g, n=n, trigger=trigger, panel=panel):
            t = g.locator(trigger).first
            t.focus(); g.keyboard.press('Enter'); wait(g)
            d = {'opens': g.locator(panel).count() > 0, 'axe': not g.evaluate(AXE_JS)}
            if n in ('Dialog', 'AlertDialog', 'Sheet', 'Drawer'):
                d['titled'] = g.evaluate("s=>{const e=document.querySelector(s);const id=e.getAttribute('aria-labelledby');return !!(id&&document.getElementById(id))}", panel)
                d['overlay'] = g.locator('.zdx-overlay').count() > 0
                d['focus inside'] = g.evaluate("()=>!!document.activeElement.closest('.cdk-overlay-container')")
            g.keyboard.press('Escape'); wait(g)
            d['escape closes'] = g.locator(panel).count() == 0
            d['focus returns'] = t.evaluate('e=>e===document.activeElement')
            return d
        for theme in THEMES:
            run(f'overlay {theme} {n}', n, overlay, theme)

    # 3. keyboard and pointer behaviour
    def tabs(g):
        g.locator('[role=tab]').first.focus(); g.keyboard.press('ArrowRight'); wait(g)
        return {'arrow moves focus': g.evaluate("document.activeElement.getAttribute('role')==='tab'&&document.activeElement!==document.querySelector('[role=tab]')")}
    def accordion(g):
        x = g.locator('.zdx-accordion-trigger').first; x.focus(); g.keyboard.press('Enter'); wait(g)
        return {'expands': x.get_attribute('aria-expanded') in ('true', 'false') and g.locator('.zdx-accordion-body').count() > 0}
    def radio(g):
        before = g.locator('.d-note').inner_text(); g.locator('input[type=radio]').first.focus(); g.keyboard.press('ArrowDown'); wait(g)
        return {'arrow selects': g.locator('.d-note').inner_text() != before}
    def combo(g):
        i = g.locator('input').first; i.click(); i.press_sequentially('Fra'); wait(g); g.keyboard.press('ArrowDown'); g.keyboard.press('Enter'); wait(g)
        return {'keyboard picks Framer': i.input_value() == 'Framer'}
    def combo_button(g):
        g.get_by_role('button', name='Show options').click(); wait(g)
        return {'button opens list': g.locator('[hlmcomboboxitem]').count() == 5, 'no empty message': not g.locator('[hlmcomboboxempty]').is_visible()}
    def command(g):
        g.locator('input').press_sequentially('Inv'); wait(g); g.keyboard.press('Enter'); wait(g)
        return {'runs command': 'Invite member' in g.locator('[role=status]').inner_text()}
    def context(g):
        g.locator('.zdx-context-area').click(button='right'); wait(g)
        return {'opens': g.locator('[role=menu]').count() > 0, 'axe': not g.evaluate(AXE_JS)}
    def menubar(g):
        g.locator('.zdx-menubar-trigger').first.focus(); g.keyboard.press('ArrowRight'); g.keyboard.press('ArrowDown'); wait(g)
        return {'opens menu': g.locator('[role=menu]').count() > 0}
    def navmenu(g):
        g.locator('button').first.click(); wait(g); o = g.locator('.zdx-popover').count() > 0; g.keyboard.press('Escape'); wait(g)
        return {'opens': o, 'escape closes': g.locator('.zdx-popover').count() == 0}
    def tooltip(g):
        g.keyboard.press('Tab'); wait(g); wait(g)
        return {'shows on focus': g.locator('[role=tooltip], .zdx-tooltip').count() > 0}
    def hovercard(g):
        g.locator('[hlmhovercardtrigger]').hover(); g.wait_for_timeout(1200)
        return {'shows on hover': g.get_by_text('Product designer in Pune').count() > 0}
    def calendar(g):
        before = g.locator('.d-note').inner_text(); g.locator('.zdx-day[tabindex="0"]').first.focus(); g.keyboard.press('ArrowRight'); g.wait_for_timeout(300); g.keyboard.press('Enter'); wait(g)
        return {'keyboard selects': g.locator('.d-note').inner_text() != before}
    def otp(g):
        g.locator('input').click(); g.keyboard.type('12345678'); wait(g)
        return {'stops at length': '6 of 6' in g.locator('.d-note').inner_text(), 'label linked': g.locator('label').get_attribute('for') == g.locator('input').get_attribute('id')}
    def carousel(g):
        g.locator('[aria-label="Next slide"]').click(); wait(g)
        return {'advances': '2 of' in g.locator('.zdx-carousel-controls span').inner_text()}
    def datatable(g):
        g.locator('[role=checkbox]').first.click(); wait(g)
        return {'announces selection': bool(g.locator('[role=status]').inner_text().strip())}
    def toast(g):
        g.get_by_role('button', name='Success').click(); wait(g)
        return {'shows': g.get_by_text('Project saved').count() > 0, 'axe': not g.evaluate(AXE_JS)}
    def questionnaire(g):
        g.locator('[hlmquestionnairenext]').click(); wait(g); shown = g.locator('.zdx-error').first.is_visible()
        g.get_by_text('Designer').click(); g.locator('[hlmquestionnairenext]').click(); wait(g)
        return {'validates': shown, 'advances': g.get_by_text('What do you want to do first?').is_visible()}
    def resizable(g):
        h = g.locator('.zdx-resize-handle'); w0 = g.locator('.d-fill').first.bounding_box()['width']; n0 = h.get_attribute('aria-valuenow')
        h.focus(); g.keyboard.press('ArrowRight'); wait(g)
        return {'starts at 35': n0 == '35', 'keyboard resizes': g.locator('.d-fill').first.bounding_box()['width'] != w0, 'value updates': h.get_attribute('aria-valuenow') != n0}
    def collapsible(g):
        t = g.locator('[hlmcollapsibletrigger]'); hidden = not g.get_by_text('flows.fig').is_visible(); t.focus(); g.keyboard.press('Enter'); wait(g)
        return {'starts closed': hidden, 'opens': g.get_by_text('flows.fig').is_visible(), 'aria-expanded': t.get_attribute('aria-expanded') == 'true'}
    def scroller(g):
        v = g.locator('[hlmmessagescrollerviewport]'); g.get_by_role('button', name='Add message').click(); wait(g)
        return {'follows newest': v.evaluate('e=>e.scrollHeight-e.scrollTop-e.clientHeight<8')}
    def datatable_full(g):
        cell = lambda: g.locator('tbody tr').first.locator('td').nth(1).inner_text().strip()
        first = cell(); files = g.locator('thead button', has_text='Files'); files.click(); wait(g); desc = cell(); files.click(); wait(g); asc = cell()
        g.get_by_role('group', name='Visible columns').get_by_role('button', name='Owner').click(); wait(g); hidden = g.locator('thead th').count() == 3
        g.get_by_role('searchbox').fill('atl'); wait(g); filtered = g.locator('tbody tr').count() == 1
        g.get_by_role('searchbox').fill('zzz'); wait(g)
        return {'sorts both ways': first == 'Atlas' and desc == 'Delta' and asc == 'Cirrus', 'hides a column': hidden, 'filters': filtered, 'empty state': g.get_by_text('No matching projects.').count() == 1}
    def datepicker_input(g):
        i = g.locator('#dpi'); i.fill('2026-12-05'); i.press('Tab'); wait(g)
        g.locator('hlm-date-picker-input button').last.click(); wait(g)
        d = {'calendar opens from input': g.locator('.zdx-popover').count() == 1}
        sel = g.locator('.cdk-overlay-container [aria-selected=true]')
        d['typed date is selected'] = sel.count() > 0 and sel.first.inner_text().strip() == '5'
        g.locator('.cdk-overlay-container button.zdx-day', has_text=re.compile('^18$')).click(); wait(g)
        d['pick writes to input'] = i.input_value() == '18 Dec 2026'
        return d
    def chart(g):
        return {'draws': g.locator('hlm-chart svg rect, hlm-chart svg path').count() >= 6, 'data table': g.locator('hlm-chart table tr').count() >= 6}
    def scrollarea(g):
        g.keyboard.press('Tab'); g.keyboard.press('PageDown'); wait(g)
        return {'keyboard scrolls': g.evaluate("()=>[...document.querySelectorAll('ng-scrollbar, ng-scrollbar *')].some(e=>e.scrollTop>0)")}
    def codeblock(g):
        return {'line numbers': g.locator('.zdx-code-pre').count() == 1, 'highlighted line': g.locator('.zdx-code-pre [data-variant=highlighted]').count() == 1}
    for n, f in [('DataTable', datatable_full), ('DatePicker', datepicker_input), ('Chart', chart), ('ScrollArea', scrollarea), ('CodeBlock', codeblock)]:
        run(f'behaviour {n} full', n, f)
    for n, f in [('Tabs', tabs), ('Accordion', accordion), ('RadioGroup', radio), ('Combobox', combo), ('Autocomplete', combo), ('Command', command),
                 ('ContextMenu', context), ('Menubar', menubar), ('NavigationMenu', navmenu), ('Tooltip', tooltip), ('HoverCard', hovercard), ('Calendar', calendar),
                 ('InputOtp', otp), ('Carousel', carousel), ('DataTable', datatable), ('Toast', toast), ('Questionnaire', questionnaire), ('Resizable', resizable),
                 ('Collapsible', collapsible), ('MessageScroller', scroller)]:
        run(f'behaviour {n}', n, f)
    run('behaviour Combobox button', 'Combobox', combo_button)

    # 4. Angular forms
    g = browser.new_page()
    errors = []
    g.on('pageerror', lambda e: errors.append(str(e)[:120]))
    g.on('console', lambda m: m.type == 'error' and errors.append(m.text[:120]))
    g.set_content(DOC)
    g.add_style_tag(content=CSS)
    g.add_script_tag(path=str(ROOT / 'dist-test/browser/main.js'), type='module')
    g.wait_for_function('window.c'); g.wait_for_timeout(500)
    q = g.evaluate
    sel = "i=>document.querySelector(i+' [aria-selected=true] button, '+i+' button[aria-selected=true], '+i+' [data-selected] ')?.textContent.trim()"
    check('forms initial values reach the UI', q("""()=>document.querySelector('#cb [role=checkbox]').getAttribute('aria-checked')==='true'&&document.querySelector('#sl [role=slider]').getAttribute('aria-valuenow')==='30'&&document.querySelector('brn-input-otp input').value==='123'"""))
    check('forms slider accepts null', q("document.querySelector('#slnull [role=slider]').getAttribute('aria-valuenow')") == '0')
    check('forms calendar initial date', q(sel, '#cal') == '10' and q(sel, '#calnm') == '5', f"{q(sel, '#cal')} {q(sel, '#calnm')}")
    check('forms date picker initial label', '10 Dec 2026' in g.locator('#dp button').inner_text())
    check('forms disabled date picker', g.locator('#dpd button').is_disabled())
    ids = q("[...document.querySelectorAll('[id]')].map(e=>e.id)")
    dup = sorted({i for i in ids if ids.count(i) > 1})
    check('forms default ids are unique', not dup, str(dup))
    g.locator('#cal button.zdx-day', has_text=re.compile('^15$')).click()
    g.locator('#calnm button.zdx-day', has_text=re.compile('^16$')).click()
    check('forms calendar writes back', q('c.cal.value.getDate()') == 15 and q('c.model.getDate()') == 16)
    check('forms calendar control is dirty', q('c.cal.dirty'))
    g.locator('#dp button').click(); g.wait_for_timeout(300)
    g.locator('.cdk-overlay-container button.zdx-day', has_text=re.compile('^18$')).click(); g.wait_for_timeout(300)
    check('forms date picker writes back', q('c.dp.value.getDate()') == 18)
    g.locator('#slnull [role=slider]').focus(); g.keyboard.press('ArrowRight'); g.wait_for_timeout(200)
    check('forms slider writes back', q('c.slNull.value') == [1], str(q('c.slNull.value')))
    q('()=>{c.cal.setValue(null);c.dp.setValue(null);c.sl.setValue(null);c.cal.disable()}'); g.wait_for_timeout(300)
    check('forms reset to null', q(sel, '#cal') is None and 'Pick a date' in g.locator('#dp button').inner_text())
    check('forms disable reaches calendar', g.locator('#cal button.zdx-day', has_text=re.compile('^15$')).is_disabled())
    check('forms label focuses input in field', (g.locator('#field label').click(), q("document.activeElement.id"))[1] == 'name')
    check('forms no console errors', not errors, str(errors[:3]))
    browser.close()

# 5. usage guides: every import resolves and every hlm selector in the snippet comes from it
def exports(module):
    src = (ROOT / f'src/helm/{module}.ts')
    if not src.exists():
        return None
    s = src.read_text()
    selectors = ' '.join(re.findall(r"selector: '([^']+)'", s))
    return s, selectors

bad = []
for n in NAMES:
    md = (OUT / n / 'README.md').read_text()
    imports = re.findall(r"import \{ ([^}]+) \} from '@zadex/helm/([\w-]+)';", md)
    selectors = ''
    for names, module in imports:
        e = exports(module)
        if e is None:
            bad.append(f'{n}: no module {module}'); continue
        for name in names.split(','):
            if not re.search(rf'export (const|class|function) {name.strip()}\b|export \{{[^}}]*\b{name.strip()}\b', e[0]):
                bad.append(f'{n}: {module} has no {name.strip()}')
        selectors += ' ' + e[1]
    html = ' '.join(re.findall(r'```html\n(.*?)```', md, re.S))
    if not imports:
        bad.append(f'{n}: no import line')
    if re.search(r'[\s<*\[]brn[A-Z-]', html):
        bad.append(f'{n}: snippet uses brain directly')
    for token in set(re.findall(r'<(hlm-[\w-]+)', html) + re.findall(r'[\s*\[](hlm[A-Z]\w*)', html)):
        if not re.search(rf'(^|[\s\[,]){token}([\s\],:\[]|$)', selectors):
            bad.append(f'{n}: {token} not provided by its imports')
check('guides imports and selectors', not bad, '; '.join(bad))

failed = [r for r in results if not r[1]]
for name, _, detail in failed:
    print('FAIL', name, detail[:1500])
print(f'{len(results) - len(failed)}/{len(results)} checks passed')
sys.exit(1 if failed else 0)
