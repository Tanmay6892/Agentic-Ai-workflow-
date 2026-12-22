import json,re,glob,collections,os
T=json.load(open('../zadex/project/tokens.json'))
names=set()
def walk(o):
    if isinstance(o,dict):
        if isinstance(o.get('name'),str) and ('value' in o or 'fontSize' in o or 'family' in o): names.add(o['name'])
        for v in o.values(): walk(v)
    elif isinstance(o,list):
        for v in o: walk(v)
walk(T); print('token names',len(names),'sections',[k for k in T])
css={f.split('/')[-1]:re.sub(r'/\*.*?\*/','',open(f).read(),flags=re.S) for f in glob.glob('src/styles/*.css') if not f.endswith('demo.css')}
local=set()
for c in css.values(): local|=set(re.findall(r'(--[\w-]+)\s*:',c))
used=collections.Counter(); undefined=collections.defaultdict(set); lit=collections.defaultdict(list)
for f,c in css.items():
    for v in re.findall(r'var\(\s*(--[\w-]+)',c):
        used[v]+=1
        if v[2:] not in names and v not in local: undefined[v].add(f)
    for prop,val in re.findall(r'([\w-]+)\s*:\s*([^;{}]+)(?=[;}])',c):
        if prop.startswith('--'): continue
        bare=re.sub(r'var\((?:[^()]|\([^()]*\))*\)','T',val)
        if re.search(r'#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(|\b(white|black|red|blue|grey|gray)\b',bare): lit['colour'].append((f,prop,val))
        elif prop.startswith(('font','line-height','letter')) and re.search(r'\d',bare) : lit['type'].append((f,prop,val))
        elif re.match(r'(padding|margin|gap|row-gap|column-gap)',prop) and re.search(r'[1-9]\d*(px|rem|em)',bare): lit['spacing'].append((f,prop,val))
        elif 'radius' in prop and re.search(r'[1-9]\d*(px|rem|em)',bare): lit['radius'].append((f,prop,val))
        elif 'shadow' in prop and re.search(r'[1-9]\d*px',bare): lit['shadow'].append((f,prop,val))
        elif prop.startswith(('border','outline')) and re.search(r'[1-9][\d.]*px',bare): lit['border/outline width'].append((f,prop,val))
        elif re.match(r'(transition|animation)',prop) and re.search(r'[\d.]+m?s\b',bare): lit['motion'].append((f,prop,val))
        elif re.match(r'(min-|max-)?(width|height)$',prop) and re.search(r'[1-9]\d*(px|rem)',bare): lit['size'].append((f,prop,val))
        elif prop in('opacity','z-index') and val.strip() not in('0','1'): lit[prop].append((f,prop,val))
print('var refs',sum(used.values()),'distinct',len(used))
print('UNDEFINED',{k:sorted(v) for k,v in undefined.items()})
for k,v in lit.items():
    print('==',k,len(v),collections.Counter(x[2].strip() for x in v).most_common(12))
    print('   files',dict(collections.Counter(x[0] for x in v)))
print('== inline in TS')
for f in glob.glob('src/helm/*.ts'):
    for m in re.findall(r'(#[0-9a-fA-F]{6}\b|rgba?\([^)]*\)|style="[^"]*"|\[style[^=]*\]="[^"]*")',open(f).read()): print(f,m)
