from pathlib import Path
from PIL import Image
from fontTools.ttLib import TTFont
import shutil,json
for name,out in [('couleurs','jci-rennes'),('blanc','jci-rennes-white'),('noir','jci-rennes-navy')]:
 shutil.copy2(f'ressources/LOGOS-JCEL_2026_{name}-38.svg',f'public/assets/brand/logos/{out}.svg')
font=TTFont('ressources/police/Plus Jakarta Sans - police officielle/PlusJakartaSans-VariableFont_wght.ttf');font.flavor='woff2';font.save('public/assets/brand/fonts/plus-jakarta-sans.woff2')
shutil.copy2('ressources/police/Plus Jakarta Sans - police officielle/OFL.txt','public/assets/brand/fonts/OFL.txt')
source=Path('resources/02-design/references/visuel-page-jce-coc28/media'); outputs=[]
for file,dest,widths in [('image3.jpg','association/collectif-breton',[640,1280,1920]),('image1.jpeg','association/rencontre-collective',[700,1400]),('image6.jpg','rennes-2028/embleme-provisoire',[600])]:
 im=Image.open(source/file).convert('RGB')
 for w in widths:
  image=im.copy();image.thumbnail((w,10000));p=Path(f'public/images/{dest}-{w}.webp');image.save(p,'WEBP',quality=84);outputs.append({'original':str(source/file),'production':str(p),'dimensions':image.size,'bytes':p.stat().st_size,'rights':'local-preview-only; confirmation required'})
Path('docs/PRODUCTION_ASSETS.json').write_text(json.dumps(outputs,indent=2))
print(outputs)
# Variantes légères pour les affichages réduits ; source et version complète conservées.
im=Image.open(source/'image3.jpg').convert('RGB')
crop_width=round(im.height*.6); left=round((im.width-crop_width)*.62)
mobile=im.crop((left,0,left+crop_width,im.height))
mobile.thumbnail((768,1280))
p=Path('public/images/association/collectif-breton-mobile.webp');mobile.save(p,'WEBP',quality=78)
outputs.append({'original':str(source/'image3.jpg'),'production':str(p),'dimensions':mobile.size,'bytes':p.stat().st_size,'rights':'local-preview-only; confirmation required','crop':'matches existing mobile CSS object-position 62%; full source retained'})
im=Image.open(source/'image6.jpg').convert('RGB');im.thumbnail((320,320));p=Path('public/images/rennes-2028/embleme-provisoire-320.webp');im.save(p,'WEBP',quality=80)
outputs.append({'original':str(source/'image6.jpg'),'production':str(p),'dimensions':im.size,'bytes':p.stat().st_size,'rights':'local-preview-only; confirmation required'})
Path('docs/PRODUCTION_ASSETS.json').write_text(json.dumps(outputs,indent=2))
print('Variants mobile and emblem',mobile.size,p.stat().st_size)
