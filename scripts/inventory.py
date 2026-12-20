from pathlib import Path
import zipfile,unicodedata,re,hashlib,json,shutil,collections,xml.etree.ElementTree as E
root=Path('resources')
dirs=['01-brand/'+x for x in ['brandbook','logos','fonts','icons','pictograms','graphic-elements']]+['02-design/'+x for x in ['references','wireframes','mockups']]+['03-content/'+x for x in ['accueil','association','bureau-2027','rennes-2028','actions','actualites','evenements','partenaires','nous-rejoindre']]+['04-media/photos','04-media/videos','05-documentation/jcef','05-documentation/projet']
for d in dirs: (root/d).mkdir(parents=True,exist_ok=True)
def slug(s): return re.sub(r'[^a-z0-9.]+','-',unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode().lower()).strip('-')
manifest=[]; hashes=collections.defaultdict(list)
for p in sorted(Path('ressources').rglob('*')):
 if not p.is_file(): continue
 digest=hashlib.sha256(p.read_bytes()).hexdigest(); hashes[digest].append(str(p))
 if p.name=='.DS_Store': dest=None
 else:
  rel=p.relative_to('ressources'); folder='01-brand/pictograms' if 'picto' in str(p).lower() else '01-brand/fonts' if 'police' in str(p) else '02-design/mockups' if p.suffix=='.pptx' else '01-brand/logos'
  dest=root/folder/Path(*[slug(x) for x in rel.parts]); dest.parent.mkdir(parents=True,exist_ok=True);shutil.copy2(p,dest)
 manifest.append({'original':str(p),'workingCopy':str(dest) if dest else None,'sha256':digest,'bytes':p.stat().st_size,'format':p.suffix,'publication':'internal-review' if p.suffix=='.pptx' else 'not-reviewed' if p.name=='.DS_Store' else 'brand-resource'})
for p in Path('ressources').glob('*.pptx'):
 out=root/'02-design/references'/slug(p.stem);out.mkdir(parents=True,exist_ok=True)
 with zipfile.ZipFile(p) as z:
  text=[]
  for n in z.namelist():
   if n.startswith('ppt/media/'):
    target=out/'media'/Path(n).name;target.parent.mkdir(exist_ok=True);target.write_bytes(z.read(n))
   elif n.startswith('ppt/slides/slide') and n.endswith('.xml'):
    r=E.fromstring(z.read(n));text.append(n+'\n'+' | '.join(x.text or '' for x in r.iter() if x.tag.endswith('}t')))
  (out/'extraction-interne.txt').write_text('\n\n'.join(text))
Path('docs/RESOURCE_MANIFEST.json').write_text(json.dumps({'originalRoot':'ressources','workingRoot':'resources','resources':manifest,'exactDuplicates':[v for v in hashes.values() if len(v)>1]},ensure_ascii=False,indent=2))
Path('docs/RESOURCE_INVENTORY.md').write_text(f'''# JCE-000 — Inventaire, 20 décembre 2026
{len(manifest)} fichiers inspectés récursivement. Formats : {dict(collections.Counter(p['format'] for p in manifest))}. Originaux intacts dans `ressources/`, copies normalisées dans `resources/`. {len([v for v in hashes.values() if len(v)>1])} groupes de doublons exacts SHA-256 ; aucun fichier supprimé.

Les deux PPTX ont été ouverts comme archives ZIP : extraction intégrale des textes des diapositives et médias, sans exécution. Aucun PDF, Word ou brandbook autonome fourni. Les XML ne prouvent pas le rendu exact des diapositives ; LibreOffice absent. Médias à examiner visuellement avant sélection. Le manifeste relie chaque original à sa copie.

La présentation du bureau est une LISTE CANDIDATE et comporte des données personnelles et budgétaires internes. Ne jamais copier le document ni ses extractions vers public/. La maquette du congrès contient des rôles provisoires et du texte de remplissage : aucune liste nominative publiée.

Les pictogrammes sont inventoriés par format et doublon ; leur signification individuelle n'est pas validée. Logos SVG fournis en quatre variantes. Polices Plus Jakarta Sans et Arvo avec licences OFL conservées. Pas de partenariat confirmé par les seules ressources. Les droits photographiques restent à confirmer avant publication.
''')
print('Inventaire terminé',len(manifest),'doublons',len([v for v in hashes.values() if len(v)>1]))
# Traçabilité des médias extraits, y compris les doublons avec les originaux.
extracted=[]
for archive in Path('ressources').glob('*.pptx'):
 with zipfile.ZipFile(archive) as z:
  for entry in z.namelist():
   if entry.startswith('ppt/media/'):
    data=z.read(entry)
    extracted.append({'originalArchive':str(archive),'archiveEntry':entry,'workingCopy':str(root/'02-design/references'/slug(archive.stem)/'media'/Path(entry).name),'bytes':len(data),'sha256':hashlib.sha256(data).hexdigest(),'publication':'internal-review'})
manifest_path=Path('docs/RESOURCE_MANIFEST.json')
document=json.loads(manifest_path.read_text())
document['extractedResources']=extracted
all_hashes=collections.defaultdict(list)
for item in manifest: all_hashes[item['sha256']].append(item['original'])
for item in extracted: all_hashes[item['sha256']].append(item['originalArchive']+'!'+item['archiveEntry'])
document['duplicatesIncludingArchiveMedia']=[v for v in all_hashes.values() if len(v)>1]
manifest_path.write_text(json.dumps(document,ensure_ascii=False,indent=2))
print('Médias extraits tracés',len(extracted),'groupes doublons avec archives',len(document['duplicatesIncludingArchiveMedia']))
