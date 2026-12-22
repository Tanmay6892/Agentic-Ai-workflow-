def shot(q,n): q.screenshot(path=f'preview/j_{n}.png')
def W(q,t=350): q.wait_for_timeout(t)
def run(n,fn,h=520):
    try:
        q=page(n,760,h);r=fn(q);print(n,r,q.errs[:2] or '');q.close()
    except Exception as e: print(n,'FAIL',str(e).split('\n')[0][:200])
def opts(q): return q.get_by_role('option').count()
def ac(q):
    q.locator('#ac').click();q.locator('#ac').type('Fr');W(q);shot(q,'ac');n=opts(q);q.keyboard.press('ArrowDown');q.keyboard.press('Enter');W(q);return (n,q.locator('#ac').input_value(),opts(q))
def cb(q):
    q.get_by_role('button',name='Show options').click();W(q);shot(q,'cb');n=opts(q);q.get_by_role('option',name='Sketch').click();W(q);return (n,q.locator('.d-note').last.inner_text(),q.locator('#cb').input_value())
def otp(q):
    q.locator('.zdx-otp-input').focus();q.keyboard.type('123456');W(q);shot(q,'otp');return q.locator('.d-note').inner_text()
def sl(q):
    q.get_by_role('slider').first.focus();q.keyboard.press('ArrowRight');W(q);shot(q,'slider');return q.locator('.d-note').first.inner_text()
def tg(q):
    q.get_by_role('button',name='Board').click();W(q);return q.locator('.d-note').inner_text()
def tog(q):
    b=q.get_by_role('button',name='Bold');b.click();W(q);return b.get_attribute('aria-pressed')
def cal(q):
    q.get_by_role('button',name='Next month').click();W(q);h=q.locator('[brncalendarheader]').inner_text();q.locator('.zdx-day',has_text='15').first.click();W(q);return (h,q.locator('.d-note').inner_text())
def dp(q):
    q.locator('#dp').click();W(q);shot(q,'dp');q.locator('.zdx-day',has_text='18').first.click();W(q);return (q.locator('#dp').inner_text(),q.locator('.zdx-calendar').count())
def qn(q):
    q.get_by_role('button',name='Next').click();W(q);e=q.locator('.zdx-error:visible').all_inner_texts();q.get_by_text('Designer').click();q.get_by_role('button',name='Next').click();W(q);q.get_by_text('Audit a product').click();shot(q,'qn');q.get_by_role('button',name='Send answers').click();W(q);return (e,q.locator('[role=status]').all_inner_texts())
def modal(label,role,name):
    def f(q):
        q.get_by_role('button',name=label).click();W(q,600);shot(q,name);n=q.get_by_role(role).count();q.keyboard.press('Escape');W(q,600);return (n,q.get_by_role(role).count())
    return f
def hc(q):
    q.get_by_role('button',name='@asha').hover();W(q,900);shot(q,'hover');return q.locator('.zdx-popover').count()
def cmd(q):
    i=q.get_by_role('combobox') if q.get_by_role('combobox').count() else q.locator('[brncommandinput]');i.fill('inv');W(q);v=q.locator('.zdx-command-item:visible').all_inner_texts();q.keyboard.press('Enter');W(q);shot(q,'cmd');return (v,q.locator('[role=status]').last.inner_text())
def ctx(q):
    q.locator('.zdx-context-area').click(button='right');W(q);shot(q,'ctx');n=q.get_by_role('menuitem').count();q.get_by_role('menuitem',name='Duplicate').click();W(q);return (n,q.locator('[role=status]').inner_text())
def mb(q):
    q.get_by_role('menuitem',name='File').click();W(q);q.keyboard.press('ArrowRight');W(q);shot(q,'mb');return q.locator('.zdx-menu').count()
def nav(q):
    q.get_by_role('button',name='Product').click();W(q,700);shot(q,'nav');return q.locator('.zdx-popover a').all_inner_texts()
def car(q):
    q.get_by_role('button',name='Next slide').click();W(q,800);shot(q,'car');return q.locator('.zdx-carousel-controls span').inner_text()
def dt(q):
    q.get_by_role('button',name='Files').click();W(q);first=q.locator('tbody tr').first.inner_text();q.get_by_role('checkbox',name='Select all on this page').click();W(q);a=q.locator('[role=status]').inner_text();q.get_by_role('button',name='Next').click();W(q);shot(q,'dt');return (first,a,q.locator('tbody tr').count())
def col(q):
    b=q.get_by_role('button',name='Toggle files');b.click();W(q);return (b.get_attribute('aria-expanded'),q.locator('.zdx-box:visible').count())
def rz(q):
    h=q.locator('[brnresizehandle]');w=lambda:q.locator('[brnresizablepanel]').first.evaluate('e=>e.offsetWidth');a=w();b=h.bounding_box();q.mouse.move(b['x']+2,b['y']+50);q.mouse.down();q.mouse.move(b['x']+80,b['y']+50,steps=5);q.mouse.up();W(q);c=w();h.focus();q.keyboard.press('ArrowLeft');W(q);return (a,c,w(),h.get_attribute('role'),h.get_attribute('tabindex'))
def ms(q):
    v=q.locator('.zdx-scroller-viewport');v.evaluate('e=>e.scrollTo(0,0)');W(q,500);shot(q,'ms');b=q.locator('.zdx-scroll-button');x=b.get_attribute('data-active');b.click();W(q,900);return (x,v.evaluate('e=>Math.round(e.scrollHeight-e.scrollTop-e.clientHeight)'))
def tr(q):
    b=q.get_by_role('button',name=re.compile('Worked'));b.click();W(q);return (b.get_attribute('aria-expanded'),q.locator('.zdx-trace-step:visible').count())
for n,f in [('Autocomplete',ac),('Combobox',cb),('InputOtp',otp),('Slider',sl),('ToggleGroup',tg),('Toggle',tog),('Calendar',cal),('DatePicker',dp),('Questionnaire',qn),('AlertDialog',modal('Remove member','alertdialog','alert')),('Sheet',modal('Open right','dialog','sheet')),('Drawer',modal('Open bottom','dialog','drawer')),('HoverCard',hc),('Command',cmd),('ContextMenu',ctx),('Menubar',mb),('NavigationMenu',nav),('Carousel',car),('DataTable',dt),('Collapsible',col),('Resizable',rz),('MessageScroller',ms),('Trace',tr)]: run(n,f)
