rm -rf check/c; F=$(python3 -c "import json;D=json.load(open('web/data.json'));S=D['SH'];B=[x[1] for x in S]+[D['TOTAL']];print(','.join(str((B[i]+B[i+1])//2) for i in range(int('$1'),int('$2'))))")
timeout 280 node tools/render.mjs --cek $F --ukuran kecil --ke check/c --tajam | grep -E "^!|Galat|Error|selesai|LOW"; python3 - <<'P'
from PIL import Image,ImageDraw
import glob
L=sorted(glob.glob('check/c/*.jpg')); W,H=270,480
S=Image.new('RGB',(W*6,H*((len(L)+5)//6)))
for i,p in enumerate(L):
    im=Image.open(p).convert('RGB').resize((W,H)); ImageDraw.Draw(im).text((5,5),p[-8:-4],fill='yellow'); S.paste(im,(i%6*W,i//6*H))
S.save('check/s.jpg')
P
