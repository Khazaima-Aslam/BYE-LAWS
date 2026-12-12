import json,re,glob,os,sys,subprocess
sys.path.insert(0,'/tmp/build')
from docs_meta import DOCS,CDA
OUT='/tmp/repo/data'; os.makedirs(OUT+'/text',exist_ok=True)
def clean(s):
    s=s.replace('\x0c','')
    s=re.sub(r'[ \t]{2,}',' ',s)
    s=re.sub(r'\n\s*\n\s*\n+','\n\n',s)
    return s.strip()
docs=[]
for (id,title,short,cats,year,file,kind,ocr,summary) in DOCS:
    pdf='/tmp/pdfs/'+file
    pages=int(subprocess.run(['pdfinfo',pdf],capture_output=True,text=True).stdout.split('Pages:')[1].split()[0])
    words=0
    if kind=='ocr':
        txt=[clean(open(f).read()) for f in sorted(glob.glob(f'/tmp/ocr/{ocr}/txt/*.txt'))]
    elif kind=='text':
        raw=subprocess.run(['pdftotext','-layout',pdf,'-'],capture_output=True,text=True).stdout
        txt=[clean(p) for p in raw.split('\f')][:pages]
    else:
        txt=None
    if txt:
        json.dump(txt,open(f'{OUT}/text/{id}.json','w'),ensure_ascii=False,separators=(',',':'))
        words=sum(len(p.split()) for p in txt)
    if id=='property-tax-1991': title='Cabinet Division notification regarding property tax areas, S.R.O. 805(I)/91'
    docs.append(dict(id=id,title=title,short=short,cats=cats,year=year,pdf=CDA+file,pages=pages,words=words,source=kind,hasText=bool(txt),summary=summary))
    print(id,pages,words,kind)
g=json.load(open('/tmp/build/glossary.json'))
fix={'Eloor':'Floor','Elue':'Flue','Eootings':'Footings','Erame Building':'Frame Building','Eunctional Plan':'Functional Plan','Imposed Lead':'Imposed Load','Left':'Loft','Que window Operation (OWO)':'One Window Operation (OWO)','Rain Water Pine':'Rain Water Pipe','Floor. Area':'Floor Area'}
gl=[]
for o in g:
    t=fix.get(o['term'],o['term']); d=o['def']
    if t in ('Modular Plot',): continue
    d=re.split(r'\s\*\s*means|\s[A-Z][a-z]+(?: [A-Z][a-z]+)?‘ in relation|Damp-Proof Cour|Part II\]|2539\(\d+\)',d)[0].strip(' ;,_*.|')
    d=d.replace('overlookinga','overlooking a').replace('desi gned','designed').replace('ari existin','an existin').replace('adj acent','adjacent').replace('bya ','by a ').replace('ofa ','of a ').replace('i is ','is ').replace('imperious','impervious')
    gl.append({'term':t,'def':d[0].upper()+d[1:]+'.','src':'bcr-2020-amended-2023'})
gl.append({'term':'Setback (Yard)','def':'A space compulsorily required to be left open between the building and the plot line without any obstruction. Measured as the horizontal distance between the plot line and the building.','src':'bcr-2020-amended-2023'})
notes=[
 {'term':'FAR (Floor Area Ratio)','def':'Total floor area on all floors divided by plot area. FAR 1:4 on a 4,000 sq yd plot allows 16,000 sq yd of floor area. Basements, vaults and chajjas within limits are not counted as floor area under the BCR definition.','src':None},
 {'term':'Ground coverage','def':'The share of the plot the building footprint may cover, as a percentage. The BCR calls it plot coverage. For houses in sectors, Schedule-1 gives no percentage: the block left after the compulsory setbacks may be covered.','src':None},
 {'term':'Mumty (stair tower)','def':'The covered stair head on the roof. In houses it may be up to 10 ft high and may hold a small washroom and a room, within the area Schedule-1 allows (1/3 or 1/4 of the ground floor permissible block area).','src':'bcr-2020-amended-2023'},
 {'term':'AGR','def':'Annual Ground Rent, the yearly rent CDA charges on leased land. Rates are set by land use; see the 2025 revision.','src':'agr-rates-2025'},
 {'term':'Zones 1 to 5','def':'The five zones of the ICT Zoning Regulation 1992. Each zone allows different uses: for example private housing schemes are permitted in parts of Zones 2, 4 and 5.','src':'zoning-1992'},
]
for n in notes: n['plain']=True
gl=sorted(gl+notes,key=lambda o:o['term'].lower())
open(f'{OUT}/docs.js','w').write('window.CODEBOOK_DOCS='+json.dumps(docs,ensure_ascii=False,indent=1)+';\nwindow.CODEBOOK_GLOSSARY='+json.dumps(gl,ensure_ascii=False,indent=1)+';\n')
print(len(gl),'glossary')
