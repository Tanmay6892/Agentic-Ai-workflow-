import os
ROOT=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import json
from playwright.sync_api import sync_playwright
M=json.load(open(ROOT+'/zadex-ng/out/components/meta.json'))
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1200,'height':900});errs=[];g.on('pageerror',lambda e:errs.append(str(e)));g.on('console',lambda m:m.type=='error' and errs.append(m.text))
    g.goto('file://'+ROOT+'/zadex/preview/index.html')
    ids=g.eval_on_selector_all('.app>nav [data-page]','e=>e.map(x=>x.dataset.page)')
    bad=[]
    for i in ids:
        g.click(f'.app>nav [data-page="{i}"]');g.wait_for_timeout(250)
        w=g.evaluate('document.documentElement.scrollWidth')
        empty=g.evaluate('!!document.querySelector("#live") && !document.querySelector("#live").innerHTML.includes("zdx")')
        if w>1200 or empty: bad.append((i,w,empty))
    print('pages',len(ids),'bad',bad)
    for i in ['chart','combobox','message','dialog','table']:
        g.click(f'.app>nav [data-page="{i}"]');g.wait_for_timeout(400);g.screenshot(path=f'preview/p_{i}.png')
    g.click('.app>nav [data-page="tabs"]');g.wait_for_timeout(300);g.select_option('[data-prop=variant]','line');g.wait_for_timeout(200);print('line',g.get_attribute('.zdx-tabs-list','data-variant'))
    g.click('[data-tab=docs]');g.screenshot(path='preview/p_docs.png')
    g.click('.app>nav [data-page="breadcrumb"]');g.locator('.zdx-breadcrumb a').first.click();g.wait_for_timeout(300);print('after link',g.locator('h1').first.inner_text())
    g.set_viewport_size({'width':390,'height':800});o=[]
    for i in ids:
        g.evaluate(f'location.hash="{i}"');g.wait_for_timeout(120)
        w=g.evaluate('document.documentElement.scrollWidth')
        if w>390:o.append((i,w))
    print('mobile overflow',o);print('errors',errs[:5]);b.close()
