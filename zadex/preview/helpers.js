
const inline=t=>esc(t).replace(/`([^`]+)`/g,'<code>$1</code>');
function md(src){let h='';const L=src.split('\n');for(let i=0;i<L.length;i++){const l=L[i];
if(l.startsWith('```')){const b=[];while(!L[++i].startsWith('```'))b.push(L[i]);const t=b.join('\n');h+='<section class="code"><header>'+l.slice(3).toUpperCase()+'<button class="copy" data-copy="'+esc(t)+'">Copy</button></header><pre>'+esc(t)+'</pre></section>'}
else if(l.startsWith('## '))h+='<h3>'+inline(l.slice(3))+'</h3>';
else if(l.startsWith('|')){const r=[];for(;i<L.length&&L[i].startsWith('|');i++)r.push(L[i]);i--;h+='<table>'+r.filter(x=>!/^\|[-| ]+\|$/.test(x)).map((x,j)=>'<tr>'+x.slice(1,-1).split('|').map(c=>j?'<td>'+inline(c.trim())+'</td>':'<th>'+inline(c.trim())+'</th>').join('')+'</tr>').join('')+'</table>'}
else if(l.startsWith('- ')){const r=[];for(;i<L.length&&L[i].startsWith('- ');i++)r.push('<li>'+inline(L[i].slice(2))+'</li>');i--;h+='<ul>'+r.join('')+'</ul>'}
else if(l.trim())h+='<p>'+inline(l)+'</p>'}return h}
let mounted=[];
const ctl=k=>k.type==='flag'?'<label><input type="checkbox" data-prop="'+k.name+'"> '+k.name+'</label>':k.type==='text'?'<label>'+k.name+' <input type="text" data-prop="'+k.name+'" value="'+k.value+'"></label>':'<label>'+k.name+' <select data-prop="'+k.name+'">'+k.options.map(v=>'<option>'+v+'</option>').join('')+'</select></label>';
function component(id){const c=C[id],btn=id==='button';const[intro,...rest]=c.md.split('\n## ');
const controls=c.controls.map(ctl).join('');
main.innerHTML='<div class="eyebrow">Components · '+c.group+'</div><h1>'+c.label+'</h1><p class="lead">'+inline(intro.trim())+'</p><div class="tabs" role="tablist"><button role="tab" aria-selected="true" data-tab="play">Preview</button><button role="tab" aria-selected="false" data-tab="docs">Guidelines and code</button></div><div data-panel="play">'+card('<div class="stage" style="min-height:'+c.height+'px" id="live"></div>'+(controls?'<div class="controls">'+controls+'</div>':''))+(btn?['variants','sizes','states'].map(v=>'<h3>'+v+'</h3>'+card('<div class="stage" data-view="'+v+'"></div>')).join(''):'')+'</div><div class="doc" data-panel="docs" hidden>'+md('## '+rest.join('\n## '))+'</div>';
const live=window.Zadex.mount(document.getElementById('live'),c.name,{});mounted.push(live);
main.querySelectorAll('[data-view]').forEach(e=>mounted.push(window.Zadex.mount(e,c.name,{view:e.dataset.view})));
if(controls)main.querySelector('.controls').oninput=e=>{const t=e.target;live.then(h=>h.set({[t.dataset.prop]:t.type==='checkbox'?t.checked:t.value}))};
main.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{main.querySelectorAll('[data-tab]').forEach(x=>x.setAttribute('aria-selected',x===b));main.querySelectorAll('[data-panel]').forEach(x=>x.hidden=x.dataset.panel!==b.dataset.tab)})}
