#!/usr/bin/env python3
"""Gerbang mutu. Jalankan dari folder proyek sesudah semua adegan selesai, dan ulangi setiap habis mengubah kode:
  python3 tools/qc.py              periksa semua frame, buat lembar gambar yang harus dilihat, tulis check/review.md
  python3 tools/qc.py --cepat      hanya pemeriksaan otomatis (tanpa lembar gambar), untuk dipakai sambil bekerja
  python3 tools/qc.py --teliti     lembar gambarnya dari ukuran penuh (lebih lama, untuk pemeriksaan terakhir atau shot muka dan tangan yang dekat)
  python3 tools/qc.py --status     lihat apa yang masih kurang
Urutannya: build -> pose (qc-static.mjs) -> tabrakan 2D/3D (collide.mjs) -> low poly -> lembar gambar. pack.py menolak membungkus sebelum semuanya lolos dan review.md terisi.
Temuan yang memang wajar ditulis alasannya di qc.json, misalnya {"tabrak": {"3B:kursiA": "duduk di kursi"}, "diam": {"5A": "waktu berhenti"}}."""
import hashlib, json, re, subprocess, sys, time
from pathlib import Path
C=Path('check'); Q=C/'qc.json'; RV=C/'review.md'
def sidik():
    h=hashlib.sha1()
    for p in sorted(Path('web').rglob('*.js'))+[Path('film.json')]:
        if p.exists() and p.name!='three.module.js': h.update(p.name.encode()+p.read_bytes())
    return h.hexdigest()[:12]
def baca(): return json.loads(Q.read_text(encoding='utf-8')) if Q.exists() else {}
def kurang():
    """daftar hal yang belum beres. Kosong = boleh dibungkus"""
    q=baca(); L=[]
    if not q: return ['QC belum pernah dijalankan: python3 tools/qc.py']
    if q.get('sidik')!=sidik(): return ['Kode berubah sesudah QC terakhir. Jalankan lagi: python3 tools/qc.py']
    L+=[f'{n}: {v}' for n,v in q['otomatis'].items() if v!='lolos']
    if not q.get('lembar'): return L+['Lembar gambar belum dibuat: python3 tools/qc.py']
    isi=dict(re.findall(r'^\| *([^|]+?) *\| *[^|]*\| *([^|]*?) *\|$',RV.read_text(encoding='utf-8'),re.M)) if RV.exists() else {}
    salin={v for v in isi.values() if v and list(isi.values()).count(v)>2}
    for s in q['shot']:
        v=isi.get(s,'')
        if v.lower().startswith('cacat'): L.append(f'{s} masih cacat: {v}')
        elif v in salin: L.append(f'{s}: catatannya sama persis dengan shot lain. Tulis apa yang kelihatan di shot ini')
        elif not v.lower().startswith('ok') or len(v)<20: L.append(f'{s} belum dilihat. Buka lembarnya, lalu tulis di check/review.md: "ok: apa yang kelihatan di tangan, muka, kaki, dan benda"')
    return L
def main():
    if '--status' in sys.argv:
        L=kurang(); print('\n'.join('✗ '+x for x in L) if L else '✓ QC lolos, boleh dibungkus'); sys.exit(1 if L else 0)
    def jalan(nama,a,tolak=()):
        r=subprocess.run(a,capture_output=True,text=True); t=(r.stdout+r.stderr).strip(); baik=r.returncode==0 and not any(x in t for x in tolak); print(f'\n== {nama}\n'+'\n'.join(l for l in t.splitlines() if l.strip() and 'fps' not in l and not l.startswith(('Chrome','GPU')))[-3500:]); return 'lolos' if baik else 'ada temuan'
    C.mkdir(exist_ok=True); O={}
    O['build']=jalan('Rakit',['node','tools/build.mjs'])
    if O['build']!='lolos': sys.exit(1)
    O['pose']=jalan('Pose',['node','tools/qc-static.mjs']); O['tabrakan']=jalan('Tabrakan 2D dan 3D, semua frame',['node','tools/collide.mjs','2' if '--cepat' in sys.argv else '1']); O['3d']=jalan('Benda 3D',['node','tools/render.mjs','--periksa-3d'],('LOW POLY',))
    P=json.loads((C/'qc-static.json').read_text(encoding='utf-8')); lembar=[]
    if '--cepat' not in sys.argv:
        from PIL import Image, ImageDraw, ImageFont
        D=C/'qc'; F=sorted({x['f'] for v in P['lihat'].values() for x in v}); print(f'\n== Lembar gambar: {len(F)} frame',flush=True)
        subprocess.run(['node','tools/render.mjs','--cek',','.join(map(str,F)),'--ukuran','penuh' if '--teliti' in sys.argv else 'setengah','--polos','--tajam','--ke',str(D/'f')],stdout=subprocess.DEVNULL)
        fn=ImageFont.truetype('web/Fredoka_600SemiBold.ttf',22) if Path('web/Fredoka_600SemiBold.ttf').exists() else ImageFont.load_default(); W,H=300,533; baris=[]
        for s,v in P['lihat'].items():
            g=[]
            for x in v:
                p=next((D/'f'/f"{x['f']:04d}.{e}" for e in('jpg','png') if (D/'f'/f"{x['f']:04d}.{e}").exists()),None)
                if not p: continue
                m=Image.open(p).convert('RGB'); g.append((m.resize((W,H),Image.LANCZOS),f"{s} · {x['f']/30:.1f} dtk"))
                K=x['kotak']; K=K[:1]+[k for k in K[1:] if (k[3]-k[1])>.6*(K[0][3]-K[0][1]) and abs(k[0]+k[2]-K[0][0]-K[0][2])>.3]
                for k in K: # dekat: muka, bahu, dan tangan orang yang paling besar
                    a,b=m.size; l=min(a,max((k[2]-k[0])*a,(k[3]-k[1])*b*W/H,90)*1.12); t=l*H/W; x0=min(max((k[0]+k[2])/2*a-l/2,0),a-l); y0=min(max((k[1]+k[3])/2*b-t/2,0),max(b-t,0))
                    if l<a*.92: g.append((m.crop((int(x0),int(y0),int(x0+l),int(y0+t))).resize((W,H),Image.LANCZOS),'dekat'))
            for i in range(0,len(g),6): baris.append(g[i:i+6])
        for f in D.glob('lihat-*.jpg'): f.unlink()
        for n in range(0,len(baris),3):
            im=Image.new('RGB',(W*6,(H+30)*len(baris[n:n+3])),'#141418'); d=ImageDraw.Draw(im)
            for j,r in enumerate(baris[n:n+3]):
                for i,(m,t) in enumerate(r): im.paste(m,(i*W,j*(H+30)+30)); d.text((i*W+8,j*(H+30)+3),t,font=fn,fill='#ffd23a' if t!='dekat' else '#9fd0ff')
            p=D/f'lihat-{n//3+1:02d}.jpg'; im.save(p,quality=88); lembar.append(str(p))
        lama=dict(re.findall(r'^\| *([^|]+?) *\| *[^|]*\| *([^|]*?) *\|$',RV.read_text(encoding='utf-8'),re.M)) if RV.exists() else {}
        RV.write_text('# Catatan melihat gambar\n\nSatu baris per shot. Tulis `ok: ...` (sebut keadaan tangan, siku, muka, kaki, benda yang dipegang, dan sekitarnya) atau `cacat: ...`.\nIsi lama dikosongkan setiap QC diulang, karena gambarnya sudah berubah.\n\n| Shot | Detik | Yang kulihat |\n|---|---|---|\n'+'\n'.join(f"| {s} | {', '.join('%.1f'%(x['f']/30) for x in v)} |  |" for s,v in P['lihat'].items())+'\n',encoding='utf-8')
    Q.write_text(json.dumps({'sidik':sidik(),'waktu':time.strftime('%Y-%m-%d %H:%M'),'otomatis':O,'shot':list(P['lihat']),'lembar':lembar},ensure_ascii=False,indent=1),encoding='utf-8')
    b=[n for n,v in O.items() if v!='lolos']
    print('\n'+('✗ Belum lolos: '+', '.join(b)+'. Perbaiki sebabnya, bukan gejalanya, lalu cari cacat yang sama di SEMUA shot.' if b else '✓ Pemeriksaan otomatis lolos.'))
    if lembar: print('Sekarang buka satu per satu dan isi check/review.md:\n  '+'\n  '.join(lembar))
    sys.exit(1 if b else 0)

if __name__=='__main__': main()
