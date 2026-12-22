import os
ROOT=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import json,re,sys
from playwright.sync_api import sync_playwright
base=ROOT+'/zadex-ng/out/components/'
tok=json.load(open('project/tokens.json'));V={'light':[],'dark':[]}
def val(v): return f"var(--{v[1:-1]})" if v.startswith('{') else v
for m in V:
    for k,v in tok.items():
        if isinstance(v,dict) and 'tokens' in v:
            for x in v['tokens']: V[m].append(f"--{x['name']}:"+val(x['value'] if isinstance(x['value'],str) else x['value'][m]))
    V[m]+=[f"--font-{k}:{v}" for k,v in tok['type']['families'].items()]
css=':root{'+';'.join(V['light'])+'}'
B=open(base+'bundle.css').read();J=open(base+'bundle.js').read()
used=set(re.findall(r'var\((--[\w-]+)',B));defined={v.split(':')[0] for v in V['light']}
print('unbound',[u for u in used-defined if not u.startswith(('--cdk','--normal','--border-radius'))])
META=json.load(open(base+'meta.json'))
with sync_playwright() as p:
    b=p.chromium.launch()
    def page(n,w=760,h=520):
        q=b.new_page(viewport={'width':w,'height':h});q.errs=[]
        q.on('pageerror',lambda e:q.errs.append(str(e)));q.on('console',lambda m:m.type in('error','warning') and q.errs.append(m.text))
        q.set_content('<!doctype html><style>'+css+B+'body{margin:0}</style><body></body>');q.add_script_tag(content=J)
        q.evaluate('h=>{const d=document.createElement("div");d.innerHTML=h;document.body.append(d);d.querySelectorAll("script").forEach(s=>{const n=document.createElement("script");n.textContent=s.textContent;s.replaceWith(n)})}',open(base+n+'/preview.html').read())
        q.wait_for_timeout(500);return q
    if len(sys.argv)<2:
        for m in META:
            q=page(m['name']);r=q.evaluate('[document.querySelector("#v").scrollHeight,document.body.scrollWidth,document.querySelector("#v").innerText.length]')
            over='OVER' if r[0]>m['height'] or r[1]>760 else ''
            print(m['name'],r,m['height'],over,q.errs[:2] or '');q.screenshot(path=f"preview/ds_{m['name']}.png",clip={'x':0,'y':0,'width':760,'height':min(520,max(80,r[0]))});q.close()
    else: exec(open(sys.argv[1]).read())
    b.close()
