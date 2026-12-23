import fs from 'fs';
const t=JSON.parse(fs.readFileSync('project/tokens.json'));
const css=[];
for(const c of t.color.tokens){const v=typeof c.value==='string'?c.value:c.value.light;css.push(`--${c.name}:${v.startsWith('{')?`var(--${v.slice(1,-1)})`:v}`)}
for(const k of ['spacing','radius','borderWidth','shadowWidth','iconSize','breakpoint','fontWeight','opacity','controlHeight','fontSize','lineHeight','shadow','animation','size'])for(const x of t[k].tokens)css.push(`--${x.name}:${x.value}`);
css.push(`--font-sans:${t.type.families.sans}`,`--font-mono:${t.type.families.mono}`);
const data={color:t.color.tokens.map(c=>({n:c.name,u:c.usage,v:typeof c.value==='string'?c.value:c.value.light})),all:Object.entries(t).flatMap(([k,f])=>(f?.tokens||[]).map(x=>({name:x.name,value:typeof x.value==='string'?x.value:x.value.light,usage:x.usage}))),
 icons:Object.fromEntries(fs.readdirSync('icons').map(f=>[f.slice(0,-4),fs.readFileSync('icons/'+f,'utf8').replace('#293239','currentColor')])),type:t.type.groups,
 ...Object.fromEntries(['spacing','radius','borderWidth','shadowWidth','iconSize','breakpoint','fontWeight','opacity','controlHeight','fontSize','lineHeight','shadow','animation','size'].map(k=>[k,t[k].tokens]))};
const R=f=>fs.readFileSync('../zadex-ng/out/components/'+f,'utf8');
const meta=JSON.parse(R('meta.json'));const comps=Object.fromEntries(meta.map(m=>[m.id,{...m,md:R(m.name+'/README.md')}]));
const bundleCss=R('bundle.css'),bundleJs=R('bundle.js');
const html=`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Zadex Design System Preview</title>
<meta name="claude:search" content="A light-mode, Storybook-style browser for the Zadex design system. Pick a token group in the side navigation to see previews, values and code snippets on the right.">
<style>:root{color-scheme:light;${css.join(';')}}
*{box-sizing:border-box}body{margin:0;background:var(--color-grey-100);color:var(--color-text-default);font:400 14px/20px var(--font-sans);-webkit-font-smoothing:antialiased}
.app{display:grid;grid-template-columns:248px minmax(0,1fr);min-height:100vh}
.app>nav{background:var(--color-white);border-right:1px solid var(--color-border-subtle);padding:24px 16px;position:sticky;top:0;height:100vh;overflow:auto}
.brand{display:flex;align-items:center;gap:12px;font:600 18px/24px var(--font-sans);padding:0 8px 8px}
.brand i{width:28px;height:28px;border-radius:var(--radius-lg);background:linear-gradient(90deg,var(--color-blue-700) 50%,var(--color-kale-900) 50%)}
.brand small{margin-left:auto;font:500 12px/16px var(--font-sans);color:var(--color-text-subtle);border:1px solid var(--color-border-default);border-radius:99px;padding:1px 8px}
.app>nav h2{font:600 12px/16px var(--font-sans);color:var(--color-text-subtle);margin:24px 8px 8px}
.app>nav button{display:block;width:100%;text-align:left;border:0;background:none;font:inherit;color:var(--color-grey-800);padding:6px 12px;border-radius:var(--radius-lg);cursor:pointer}
.app>nav button:hover{background:var(--color-grey-100)}.app>nav button[aria-current=page]{background:var(--color-blue-100);color:var(--color-text-action);font-weight:600}
.app>nav .soon{display:flex;justify-content:space-between;padding:6px 12px;color:var(--color-text-subtle)}.app>nav .soon span{font-size:12px}
main{padding:48px;max-width:1040px;width:100%;margin:0 auto}
.eyebrow{font:600 12px/16px var(--font-sans);color:var(--color-text-action);margin-bottom:8px}
h1{font:600 36px/44px var(--font-sans);letter-spacing:-.02em;margin:0 0 8px}
main>h3,[data-panel]>h3{font:600 14px/20px var(--font-sans);margin:32px 0 12px;text-transform:capitalize}
.lead{color:var(--color-text-subtle);margin:0 0 8px;max-width:60ch;font-size:14px}
.card{background:var(--color-white);border:1px solid var(--color-border-subtle);border-radius:12px;overflow:hidden}
.row{display:grid;grid-template-columns:200px 72px minmax(0,1fr);gap:16px;align-items:center;padding:16px 20px}
.row+.row{border-top:1px solid var(--color-border-subtle)}
.row code,.val{font:12px/16px var(--font-mono)}.row code{cursor:pointer;overflow-wrap:anywhere}.val{color:var(--color-text-subtle)}
.row code:hover{color:var(--color-text-action)}
.sem{grid-template-columns:32px minmax(0,1fr) auto;padding:10px 20px}
.dot{width:32px;height:32px;border-radius:var(--radius-lg);box-shadow:inset 0 0 0 1px rgba(10,13,14,.08)}
.ramps{padding:8px 20px 16px}.ramp{display:grid;grid-template-columns:72px repeat(12,minmax(0,1fr));gap:4px;align-items:center;margin-top:8px}
.ramp b{font:500 12px/16px var(--font-sans);text-transform:capitalize}.ramp span{font:11px/16px var(--font-mono);color:var(--color-text-subtle);text-align:center}
.ramp button{height:36px;border:0;padding:0;border-radius:6px;box-shadow:inset 0 0 0 1px rgba(10,13,14,.06);cursor:pointer}
.ramp button:hover{transform:scale(1.12)}
.hero{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px;margin-top:24px}
.stat{text-align:left;font:inherit;color:inherit;cursor:pointer;background:var(--color-white);border:1px solid var(--color-border-subtle);border-radius:12px;padding:20px}
.stat:hover{border-color:var(--color-blue-600)}.stat strong{display:block;font:600 26px/32px var(--font-sans)}.stat span{color:var(--color-text-subtle)}
.flow{display:flex;flex-wrap:wrap;align-items:center;gap:12px;padding:24px}.chip{font:12px/16px var(--font-mono);border:1px solid var(--color-border-default);border-radius:99px;padding:6px 12px}
.code{margin-top:32px;border:1px solid var(--color-border-subtle);border-radius:12px;background:var(--color-white);overflow:hidden}
.code header{display:flex;justify-content:space-between;align-items:center;padding:8px 12px 8px 20px;border-bottom:1px solid var(--color-border-subtle);font:600 12px/16px var(--font-sans)}
pre{margin:0;padding:16px 20px;font:12px/20px var(--font-mono);white-space:pre-wrap;background:var(--color-white)}
.copy{border:1px solid var(--color-border-default);background:var(--color-white);border-radius:6px;padding:4px 12px;font:inherit;font-weight:500;cursor:pointer}.copy:hover{background:var(--color-grey-100)}
:focus-visible{outline:var(--border-width-md) solid var(--color-blue-600);outline-offset:1px}
#toast{position:fixed;right:20px;bottom:20px;background:var(--color-grey-900);color:var(--color-white);padding:8px 16px;border-radius:var(--radius-lg);opacity:0;pointer-events:none}#toast.on{opacity:1}
@media(max-width:767px){.app{display:block}.app>nav{position:static;height:auto;max-height:40vh}main{padding:20px}.row{grid-template-columns:1fr auto}.row>:last-child{grid-column:1/-1}.sem{grid-template-columns:32px minmax(0,1fr) auto}.sem>:last-child{grid-column:auto}.hero{grid-template-columns:1fr 1fr}.ramp{grid-template-columns:repeat(6,minmax(0,1fr))}.ramp b{grid-column:1/-1}.ramp.head{display:none}}.note{color:var(--color-text-subtle);font-size:12px;line-height:16px;margin-top:2px}
.icons{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:8px}
.icons button{display:flex;flex-direction:column;align-items:center;gap:8px;padding:16px 4px;background:var(--color-white);border:1px solid var(--color-border-subtle);border-radius:12px;font:11px/16px var(--font-mono);color:var(--color-text-default);cursor:pointer}
.icons button:hover{border-color:var(--color-blue-600)}.icons svg{width:26px;height:26px}.sized{display:inline-block}.sized svg{width:100%;height:100%;display:block}
.tabs{display:flex;gap:4px;margin:24px 0 16px;border-bottom:1px solid var(--color-border-default)}
.tabs button{border:0;background:none;font:inherit;padding:8px 12px;cursor:pointer;border-bottom:2px solid transparent;color:var(--color-text-subtle)}.tabs button[aria-selected=true]{color:var(--color-text-action);border-color:var(--color-text-action);font-weight:600}
.stage{padding:32px 24px;background:var(--color-white);overflow-x:auto}.stage.tall{min-height:320px}
.controls{display:flex;flex-wrap:wrap;gap:16px;padding:12px 20px;border-top:1px solid var(--color-border-subtle);background:var(--color-grey-100);font-size:12px}
.controls select,.controls input[type=text]{font:inherit;padding:4px 8px;border:1px solid var(--color-border-strong);border-radius:4px;background:var(--color-white)}
.doc>h3{text-transform:none}.doc table{width:100%;border-collapse:collapse;background:var(--color-white);border:1px solid var(--color-border-subtle)}.doc td,.doc th{text-align:left;padding:8px 12px;border-bottom:1px solid var(--color-border-subtle);vertical-align:top}
.doc li{margin-bottom:4px}
</style><style>${bundleCss}</style></head><body>
<div class="app"><nav aria-label="Design system"></nav><main></main></div><div id="toast" role="status"></div>
<script>${bundleJs}</script>
<script>const D=${JSON.stringify(data)};const C=${JSON.stringify(comps).replace(/</g,'\\u003c')};
const NAV=[['Start',[['overview','Overview'],['ai','AI usage rules']]],['Color',[['semantic','Semantic colors'],['primitives','Primitive colors']]],['Foundations',[['typography','Typography'],['spacing','Spacing'],['radius','Radius'],['borders','Borders'],['elevation','Elevation'],['icons','Icons'],['breakpoints','Breakpoints'],['weights','Font weights'],['opacity','Opacity'],['animation','Motion'],['sizes','Sizes']]]];
['Forms','Feedback','Navigation','Data and content','Conversation'].forEach(g=>NAV.push([g,Object.entries(C).filter(([,c])=>c.group===g).map(([id,c])=>[id,c.label])]));
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const snip=s=>'<section class="code"><header>CSS<button class="copy" data-copy="'+esc(s)+'">Copy</button></header><pre>'+esc(s)+'</pre></section>';
const resolve=v=>v.startsWith('{')?v.slice(1,-1):v;
const card=h=>'<div class="card">'+h+'</div>';
const sem=l=>card(l.map(c=>'<div class="row sem"><div class="dot" style="background:var(--'+c.n+')"></div><div><code data-copy="var(--'+c.n+')">--'+c.n+'</code><div class="note">'+esc(c.u.split(/ (light|dark) on/)[0])+'</div></div><span class="val">'+resolve(c.v)+'</span></div>').join(''));
const rows=(list,demo)=>card(list.map(x=>'<div class="row"><code data-copy="var(--'+x.name+')">--'+x.name+'</code><span class="val">'+x.value+'</span><div>'+demo(x)+'</div></div>').join(''));
const box=s=>'<div style="'+s+'"></div>';
const isPrim=c=>/-\\d+$/.test(c.n)||c.n==='color-white'||c.n==='color-black';
const PAGES={
overview:['Zadex Design System','A light, minimal foundation for product interfaces. Version 0.5, adapted from Zendesk Garden (Apache 2.0).',()=>'<div class="hero">'+[['semantic',D.color.filter(c=>!isPrim(c)).length,'Semantic colors'],['primitives',D.color.filter(isPrim).length,'Primitive colors'],['typography',D.type.reduce((a,g)=>a+g.styles.length,0),'Text styles'],['spacing',D.spacing.length,'Spacing tokens'],['button',Object.keys(C).length,'Components']].map(([p,n,l])=>'<button class="stat" data-page="'+p+'"><strong>'+n+'</strong><span>'+l+'</span></button>').join('')+'</div><h3>How tokens connect</h3>'+card('<div class="flow"><span class="chip">Link component</span>→<span class="chip">--color-text-action</span>→<span class="chip">--color-blue-700</span><div class="dot" style="background:var(--color-text-action)"></div></div>')+snip('.link {\\n  color: var(--color-text-action);\\n  font-size: 14px;\\n  padding: var(--space-4);\\n}')],
ai:['AI usage rules','How an AI agent, or a teammate, should read and pick tokens.',()=>card(['Use only defined tokens. No raw hex or off-scale sizes.','Pick colour by purpose: background, text or border.','Do not use primitive colours directly in UI.','Text on a strong fill is --color-text-on-strong.','If no token fits, say so. Do not invent one.'].map((r,i)=>'<div class="row sem"><b>'+(i+1)+'</b><span>'+r+'</span><span></span></div>').join(''))+'<h3>Naming grammar</h3>'+card('<div class="flow"><span class="chip">color</span><span class="chip">background</span><span class="chip">danger</span><span class="chip">subtle</span>→<span class="chip">--color-background-danger-subtle</span></div>')+'<h3>Machine-readable export</h3><p class="lead">Every token with its light value and usage note.</p><button class="copy" data-copy="'+esc(JSON.stringify(D.all,null,1))+'">Copy JSON</button>'],
semantic:['Semantic colors','Named by purpose. Components should use these.',()=>[['color-background-','Background'],['color-text-','Text and icon'],['color-border-','Border'],['color-shadow-','Shadow']].map(([p,h])=>'<h3>'+h+'</h3>'+sem(D.color.filter(c=>c.n.startsWith(p)))).join('')+snip('.alert-danger {\\n  background: var(--color-background-danger-subtle);\\n  color: var(--color-text-danger);\\n  border: 1px solid var(--color-border-danger-subtle);\\n}')],
primitives:['Primitive colors','Seventeen hues in twelve steps. Select a swatch to copy its variable.',()=>{const hues=[...new Set(D.color.filter(c=>/-\\d+$/.test(c.n)&&isPrim(c)).map(c=>c.n.replace(/-\\d+$/,'')))];const ramp=h=>'<div class="ramp"><b>'+h.replace('color-','')+'</b>'+D.color.filter(c=>c.n.replace(/-\\d+$/,'')===h&&isPrim(c)).map(c=>'<button style="background:var(--'+c.n+')" data-copy="var(--'+c.n+')" title="'+c.n+' '+c.v+'" aria-label="Copy '+c.n+'"></button>').join('')+'</div>';const head='<div class="ramp head"><b></b>'+Array.from({length:12},(_,i)=>'<span>'+(i+1)*100+'</span>').join('')+'</div>';return [['Core',hues.slice(0,6)],['Extended',hues.slice(6)]].map(([t,l])=>'<h3>'+t+'</h3>'+card('<div class="ramps">'+head+l.map(ramp).join('')+'</div>')).join('')+'<h3>Base</h3>'+sem(D.color.filter(c=>c.n==='color-white'||c.n==='color-black'))}],
typography:['Typography','System font stack, so nothing to load. Regular 400 for text, semibold 600 for headings.',()=>D.type.map(g=>'<h3>'+g.name+'</h3>'+card(g.styles.map(s=>'<div class="row"><code data-copy="font-size: '+s.fontSize+'; line-height: '+s.lineHeight+'; font-weight: '+s.fontWeight+';">'+s.name+'</code><span class="val">'+parseInt(s.fontSize)+' / '+parseInt(s.lineHeight)+'</span><div style="font:'+s.fontWeight+' '+s.fontSize+'/'+s.lineHeight+' var(--font-'+g.family+')">Design with intent, ship with clarity</div></div>').join(''))).join('')+snip('.body {\\n  font-family: var(--font-sans);\\n  font-size: 14px;\\n  line-height: 20px;\\n}')],
spacing:['Spacing','4px base unit. Includes 2, 6 and 10px steps for Vega controls.',()=>rows(D.spacing,x=>box('height:12px;width:'+x.value+';background:var(--color-blue-600)'))+snip('.stack { display: grid; gap: var(--space-12); }')],
radius:['Radius','Vega style: lg for controls and menus, xl for cards.',()=>rows(D.radius,x=>box('width:72px;height:48px;background:var(--color-blue-100);border:1px solid var(--color-blue-700);border-radius:'+x.value))+snip('.control { border-radius: var(--radius-lg); }')],
borders:['Borders','Solid borders. Use border-emphasis on input and control edges.',()=>rows(D.borderWidth,x=>box('height:40px;border:'+x.value+' solid var(--color-border-strong);border-radius:var(--radius-md)'))+snip('.input { border: var(--border-width-sm) solid var(--color-border-strong); }')],
elevation:['Elevation','Ring widths and shadow colors. Offset and blur get set per component; the sample below uses illustrative ones.',()=>rows(D.shadowWidth,x=>box('height:40px;width:120px;border-radius:var(--radius-md);box-shadow:0 0 0 '+x.value+' var(--color-blue-400)'))+'<h3>Sample drop shadow</h3>'+box('height:88px;width:220px;border-radius:var(--radius-lg);box-shadow:0 16px 24px 0 var(--color-shadow-lg)')+snip('.focus { box-shadow: 0 0 0 var(--ring-width-md) var(--color-blue-400); }')],
icons:['Icons','Phosphor Icons, regular weight. Select an icon to copy its React name.',()=>'<div class="icons">'+Object.entries(D.icons).map(([n,s])=>{const r=n.split('-').map(w=>w[0].toUpperCase()+w.slice(1)).join('');return '<button data-copy="'+r+'" title="Copy '+r+'">'+s+'<span>'+n+'</span></button>'}).join('')+'</div><h3>Sizes</h3>'+rows(D.iconSize,x=>'<span class="sized" style="width:'+x.value+';height:'+x.value+'">'+D.icons.bell+'</span>')+snip('/* React: import { Bell } from "@phosphor-icons/react"; <Bell size={16} /> */\\n.icon { width: var(--icon-size-md); height: var(--icon-size-md); }')],
breakpoints:['Breakpoints','Minimum viewport widths, shown to scale against 1200px.',()=>rows(D.breakpoint,x=>box('height:12px;background:var(--color-kale-600);width:'+(parseInt(x.value)/12)+'%'))+snip('/* CSS variables do not work inside media queries */\\n@media (min-width: 768px) { }')],
weights:['Font weights','The full scale. Stick to 400 and 600 for most UI.',()=>rows(D.fontWeight,x=>'<div style="font-size:18px;line-height:24px;font-weight:'+x.value+'">Zadex</div>')+snip('.title { font-weight: var(--font-weight-semibold); }')],
animation:['Motion','Durations and easing. Reduced-motion settings switch animation off.',()=>rows(D.animation,x=>box('height:12px;width:12px'))+snip('.control { transition: background var(--duration-fast); }')],
sizes:['Sizes','Fixed widths and heights used by panels, lists and media.',()=>rows(D.size,x=>box('height:12px;width:'+x.value+';background:var(--color-blue-600)'))+snip('.panel { width: var(--size-280); }')],
opacity:['Opacity','Twelve alpha steps.',()=>rows(D.opacity,x=>box('height:24px;background:var(--color-blue-700);opacity:'+x.value))+snip('.scrim { background: var(--color-grey-1200); opacity: var(--opacity-48); }')]};
${fs.readFileSync('preview/helpers.js','utf8')}
const nav=document.querySelector('nav'),main=document.querySelector('main');
nav.innerHTML='<div class="brand"><i></i>Zadex<small>v0.5</small></div>'+NAV.map(([h,l])=>'<h2>'+h+'</h2>'+l.map(([id,n])=>'<button data-page="'+id+'">'+n+'</button>').join('')).join('');
function show(){const k=location.hash.slice(1),id=PAGES[k]||C[k]?k:'overview';if(id===shown)return;shown=id;mounted.splice(0).forEach(m=>m.then(h=>h.destroy()));nav.querySelectorAll('button').forEach(b=>b.dataset.page===id?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));scrollTo(0,0);if(C[id])return component(id);const[h,l,f]=PAGES[id];const group=NAV.find(([,l])=>l.some(x=>x[0]===id))[0];main.innerHTML='<div class="eyebrow">'+group+'</div><h1>'+h+'</h1><p class="lead">'+l+'</p>'+f();nav.querySelectorAll('button').forEach(b=>b.dataset.page===id?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));scrollTo(0,0)}
var shown;let timer;var shown;function toast(m){const e=document.getElementById('toast');e.textContent=m;e.className='on';clearTimeout(timer);timer=setTimeout(()=>e.className='',1600)}
document.addEventListener('click',e=>{const p=e.target.closest('[data-page]');if(p){location.hash=p.dataset.page;show();return}const c=e.target.closest('[data-copy]');if(c)navigator.clipboard.writeText(c.dataset.copy).then(()=>toast('Copied'),()=>toast('Copy blocked. Select the text instead.'))});
addEventListener('hashchange',show);show();</script></body></html>`;
fs.writeFileSync('preview/index.html',html);
