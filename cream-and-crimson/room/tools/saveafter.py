import json,re,sys
ep, dbdir, prevmd, out = sys.argv[1:5]
d=json.load(open(f'{dbdir}/saves/canon.json'))
def _unpack(x):
    import base64,gzip
    if isinstance(x,dict) and 'gzParts' in x:
        gz=''
        for i in range(int(x['gzParts'])):
            import os
            fp=f'{dbdir}/saves/canon~p{i}.json'
            if not os.path.exists(fp): fp=f'{dbdir}/saves/canon@p{i}.json'
            pd=json.load(open(fp))
            pd=pd.get('data',pd) if isinstance(pd,dict) else pd
            assert pd.get('updatedAt')==x.get('updatedAt'), f'part {i} is stale'
            gz+=pd['gz']
        return json.loads(gzip.decompress(base64.b64decode(gz)).decode())
    if isinstance(x,dict) and 'gz' in x: return json.loads(gzip.decompress(base64.b64decode(x['gz'])).decode())
    if isinstance(x,dict) and 'packed' in x: return json.loads(x['packed'])
    return x
if isinstance(d,dict) and 'data' in d and isinstance(d['data'],dict): d['data']=_unpack(d['data'])
else: d=_unpack(d)
prev=open(prevmd).read()
pst={}
for m in re.finditer(r'^- ([\w.]+): (-?\d+|None)', prev.split('## Stats')[1].split('\n## ')[0], re.M):
    pst[m.group(1)]=m.group(2)
pf=set(re.findall(r'^- `?([\w.]+)`?\s*[:=]', prev.split('## Flags')[1], re.M)) if '## Flags' in prev else set()
pfv={}
if '## Flags' in prev:
    for m in re.finditer(r'^- `?([\w.]+)`?\s*[:=]\s*(.*)$', prev.split('## Flags')[1], re.M): pfv[m.group(1)]=re.sub(r'\s*\((was |NEW).*$','',m.group(2).strip())
L=[f"# Canon save after {ep.upper()} (read from the shared DB, saves/canon, version {d['version']})\n",
   "Completed: "+", ".join(d['completed'])+"\n", f"## {ep.upper()} choices (in order)"]
for h in d['history']:
    if h.get('ep')!=ep: continue
    if h.get('choiceId'):
        L.append(f"- `{h['choiceId']}` ({h.get('scene')}) option {h.get('option')} [{h.get('tag','')}]: {h.get('text','')}  — log: {h.get('log')}")
    else: L.append(f"- (event) {json.dumps({k:v for k,v in h.items()},ensure_ascii=False)}")
L.append("\n## Stats (end of %s; S3 caps: romance 30, others 20, wes.want -12..+12)"%ep.upper())
for k in sorted(d['stats']):
    v=d['stats'][k]; p=pst.get(k)
    L.append(f"- {k}: {v}"+("" if p is not None and str(p)==str(v) else f" (was {p})"))
L.append("\n## Flags")
for k in sorted(d['flags']):
    v=json.dumps(d['flags'][k],ensure_ascii=False)
    tag="" if pfv.get(k)==v else (" (NEW)" if k not in pfv else f" (was {pfv.get(k)})")
    L.append(f"- {k}: {v}{tag}")
open(out,'w').write("\n".join(L)+"\n")
