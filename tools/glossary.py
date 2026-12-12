import re,glob,json,sys
txt="\n".join(open(f).read() for f in sorted(glob.glob('/tmp/ocr/bcr_b/txt/*.txt'))[1:16])
txt=re.sub(r'THE GAZETTE OF PAKISTAN.*\n','',txt)
pat=re.compile(r"(?:^|\n)\s*[‘'\"“]?([A-Z][A-Za-z0-9 /\-()&.,]{1,60}?)\s*[‘'’\"”]\s*(?:means|includes|shall mean)\s+(.*?)(?=\n\s*[‘'\"“]?[A-Z][A-Za-z0-9 /\-()&.,]{1,60}?\s*[‘'’\"”]\s*(?:means|includes|shall mean)\s|\n\s*\(?[0-9]+\.?[0-9]*\)?\s*\n\s*\n|\Z)",re.S)
out=[]
for m in pat.finditer(txt):
    t=m.group(1).strip(" .,"); d=re.sub(r'\s+',' ',m.group(2)).strip()
    d=re.sub(r'\s*\b\d{1,3}\.\s*$','',d)
    if len(d)<15 or len(t)>45: continue
    out.append({"term":t,"def":d[:700]})
seen=set();res=[]
for o in out:
    k=o['term'].lower()
    if k in seen: continue
    seen.add(k);res.append(o)
json.dump(res,open('/tmp/build/glossary.json','w'),indent=0,ensure_ascii=False)
print(len(res))
for o in res[:200]: print('-',o['term'],'|',o['def'][:90])
