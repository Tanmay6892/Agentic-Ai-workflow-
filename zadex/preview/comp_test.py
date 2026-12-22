import os
ROOT=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import json,re
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1200,'height':900});errs=[];g.on('pageerror',lambda e:errs.append(str(e)));g.on('console',lambda m:m.type=='error' and errs.append(m.text))
    g.goto('file://'+ROOT+'/zadex/preview/index.html')
    g.click('nav [data-page=button]');g.wait_for_timeout(600)
    print('buttons',g.locator('#live .zdx-btn').count(),g.locator('[data-view] .zdx-btn').count())
    g.select_option('[data-prop=variant]','destructive');g.check('[data-prop=loading]');g.wait_for_timeout(200)
    print('live',g.eval_on_selector('#live .zdx-btn','e=>[e.dataset.variant,e.disabled,!!e.querySelector(".zdx-spinner"),getComputedStyle(e).height]'))
    g.uncheck('[data-prop=loading]');g.screenshot(path='preview/c_button.png')
    g.click('[data-tab=docs]');g.screenshot(path='preview/c_docs.png')
    g.click('nav [data-page=dropdown-menu]');g.wait_for_timeout(600)
    t=g.get_by_role('button',name='Account')
    t.focus();g.keyboard.press('Enter');g.wait_for_timeout(250)
    f=lambda:g.evaluate('document.activeElement.textContent.trim()')
    print('open',g.locator('.zdx-menu').count(),'focus',f())
    g.keyboard.press('ArrowDown');g.keyboard.press('ArrowDown');g.keyboard.press('ArrowRight');g.wait_for_timeout(250);print('sub',g.locator('.zdx-menu').count(),f())
    g.screenshot(path='preview/c_menu.png')
    g.keyboard.press('Escape');g.wait_for_timeout(150);g.keyboard.press('Escape');g.wait_for_timeout(150);print('closed',g.locator('.zdx-menu').count(),'returned',f())
    g.get_by_role('button',name='View options').click();g.wait_for_timeout(200)
    g.get_by_role('menuitemcheckbox',name='Activity bar').click();g.wait_for_timeout(150)
    g.get_by_role('menuitemradio',name='Compact').click();g.wait_for_timeout(150)
    print('checks',g.eval_on_selector_all('.zdx-menu [aria-checked=true]','e=>e.map(x=>x.textContent.trim())'))
    g.screenshot(path='preview/c_check.png');g.keyboard.press('Escape')
    g.get_by_role('button',name='Row actions').click();g.get_by_role('menuitem',name='Delete').click();g.wait_for_timeout(150);print(g.locator('#live [role=status]').inner_text(),g.locator('.zdx-menu').count())
    g.click('nav [data-page=overview]');g.wait_for_timeout(200)
    # design-system previews
    base=ROOT+'/zadex-ng/out/components/'
    tok=json.load(open('project/tokens.json'))
    vars=[]
    for k,v in tok.items():
        if isinstance(v,dict) and 'tokens' in v:
            for x in v['tokens']:
                val=x['value'] if isinstance(x['value'],str) else x['value']['light']
                vars.append(f"--{x['name']}:"+(f"var(--{val[1:-1]})" if val.startswith('{') else val))
    vars+=[f"--font-{k}:{v}" for k,v in tok['type']['families'].items()]
    css=':root{'+';'.join(vars)+'}'
    used=set(re.findall(r'var\((--[\w-]+)\)',open(base+'bundle.css').read()));defined={v.split(':')[0] for v in vars}
    print('unbound',[u for u in used-defined if not u.startswith('--cdk')])
    for n in ['Button','DropdownMenu']:
        q=b.new_page(viewport={'width':720,'height':400});q.on('pageerror',lambda e:errs.append(str(e)))
        q.set_content('<style>'+css+open(base+'bundle.css').read()+'body{margin:0}</style>');q.add_script_tag(content=open(base+'bundle.js').read())
        q.evaluate('h=>{const d=document.createElement("div");d.innerHTML=h;document.body.append(d);d.querySelectorAll("script").forEach(s=>{const n=document.createElement("script");n.textContent=s.textContent;s.replaceWith(n)})}',open(base+n+'/preview.html').read())
        q.wait_for_timeout(900);print(n,q.locator('.zdx-btn').count(),q.evaluate('document.body.scrollHeight'));q.screenshot(path=f'preview/ds_{n}.png')
    print('errors',errs);b.close()
