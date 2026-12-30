#!/usr/bin/env python3
"""Bungkus film jadi ZIP yang dirender satu perintah di laptop. Jalankan dari folder proyek setelah mix.py dan subs.py:
  python3 tools/pack.py            -> output/<nama>-render.zip
  python3 tools/pack.py --uji      lalu ekstrak ke folder kosong dan render 40 frame untuk memastikan paketnya jalan
  python3 tools/pack.py --proyek   -> output/<nama>-project.zip: seluruh proyek, untuk dilanjutkan di chat atau komputer lain"""
import json, os, shutil, subprocess, sys, tempfile, zipfile
from pathlib import Path
if '--proyek' in sys.argv:
    nama=json.load(open('project.json',encoding='utf-8'))['nama']; Z=Path(f'output/{nama}-project.zip'); Path('output').mkdir(exist_ok=True); buang={'check','output','frame','frame-preview','__pycache__','node_modules'}
    with zipfile.ZipFile(Z,'w',zipfile.ZIP_DEFLATED) as z:
        for p in sorted(Path('.').rglob('*')):
            if p.is_file() and not buang&set(p.parts) and not (p.suffix=='.wav' and p.name in('final.wav','mix_raw.wav','music.wav','sfx.wav')): z.write(p,f'{nama}-project/{p.as_posix()}')
    print(f'{Z}: {Z.stat().st_size/1e6:.1f} MB. Lanjutkan di tempat lain: ekstrak, lalu node tools/build.mjs; suara dibuat ulang dengan audio.py dan tools/mix.py'); sys.exit()
r=subprocess.run(['node','tools/build.mjs']); r.returncode and sys.exit(1)
# gerbang mutu: tanpa QC yang lolos dan review.md yang terisi, ZIP tidak dibuat. --paksa hanya kalau pemilik film sendiri yang memintanya
sys.path.insert(0,'tools'); from qc import kurang
K=kurang()
if K and '--paksa' not in sys.argv: sys.exit('✗ Belum boleh dibungkus:\n  '+'\n  '.join(K[:20]))
if K: print('! Dibungkus dengan --paksa walau QC belum lolos. Beri tahu pemilik film apa yang belum beres:\n  '+'\n  '.join(K[:20]))
F=json.load(open('film.json',encoding='utf-8')); nama=F['nama']; Z=Path(f'output/{nama}-render.zip'); Path('output').mkdir(exist_ok=True)
for p,k in(('final.wav','jalankan audio.py lalu tools/mix.py'),('web/subs.json','jalankan tools/subs.py')):
    if not Path(p).exists(): sys.exit(f'{p} belum ada: {k}')
BACA=f"""{F['judul'].upper()}: paket render

Hasilnya satu video, subtitle sudah menempel: output/{nama}.mp4

Yang dibutuhkan: Node 18+, ffmpeg, dan Google Chrome. Tidak perlu npm install.
   Mac       brew install node ffmpeg              (butuh Homebrew: https://brew.sh)
   Windows   winget install OpenJS.NodeJS.LTS
             winget install Gyan.FFmpeg            (lalu tutup dan buka lagi Terminal)

1. Ekstrak ZIP ini.
2. Buka Terminal di folder ini.
   Mac       ketik "cd " (pakai spasi), seret folder ini ke jendela Terminal, lalu Enter
   Windows   buka foldernya di Explorer, klik kolom alamat, ketik cmd, lalu Enter
3. Cek dulu versi kecilnya:

   node render.mjs --pratinjau

4. Kalau sudah cocok, render penuh:

   node render.mjs

Pilihan lain:
   node render.mjs --shot 6A,12C   render ulang shot itu saja
   node render.mjs --jendela 2     kurangi Chrome kalau laptop terasa berat (bawaan 3)

Kalau terputus, jalankan lagi perintah yang sama. Frame yang sudah jadi tidak diulang.
Folder "frame" dan "frame-preview" boleh dihapus setelah videonya jadi.
"""
subprocess.run(['ffmpeg','-v','error','-y','-i','final.wav','-c:a','aac','-b:a','256k','audio.m4a'],check=True)
R=f'{nama}-render/'; n=0
with zipfile.ZipFile(Z,'w',zipfile.ZIP_DEFLATED) as z:
    z.writestr(R+'README.txt',BACA); z.write('tools/render.mjs',R+'render.mjs'); z.write('film.json',R+'film.json'); z.write('audio.m4a',R+'audio.m4a')
    for p in sorted(Path('web').rglob('*')):
        if p.is_file() and p.suffix in('.js','.html','.json','.ttf','.jpg','.png'): z.write(p,R+str(p.as_posix()))
print(f'{Z}: {Z.stat().st_size/1e6:.1f} MB, {len(zipfile.ZipFile(Z).namelist())} berkas')
if '--uji' in sys.argv:
    t=Path(tempfile.mkdtemp(prefix='pack-test-')); zipfile.ZipFile(Z).extractall(t); d=t/R; q=subprocess.run(['node','render.mjs','--pratinjau','--rentang','0-39'],cwd=d); m=len(list((d/'frame-preview').glob('*.jpg'))); shutil.rmtree(t,ignore_errors=True)
    print('✓ paket jalan dari folder kosong' if q.returncode==0 and m==40 else f'✗ paket gagal: {m}/40 frame'); sys.exit(q.returncode or m!=40)
