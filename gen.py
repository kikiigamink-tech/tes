import json,re,subprocess,shutil,numpy as np
# peta waktu rekaman asli -> versi berjeda
src=open('/home/claude/s/k.py').read().replace("print(len(a)/SR","json.dump(M,open('/home/claude/film/peta.json','w'));print(len(a)/SR").replace("out=[];last=0;add=0","out=[];last=0;add=0;M=[];import json").replace("last=i; add+=ex","last=i; add+=ex; M.append((c,ex))")
exec(compile(src,'k','exec'),{})
M=json.load(open('peta.json')); T=lambda t:round(t+sum(e for c,e in M if c<t),2)
shutil.copy('/mnt/user-data/outputs/narasi_wifi_pos_ronda_jeda_3menit.mp3','voice.mp3')
TOTAL=int(np.ceil(176.9*30))
# (id shot, mulai asli, kamera, keadaan)
S="""0 0 LANGIT -
1 2.3 ATAS -
2 4.3 WIDE3 -
3 8.0 PINTU ketuk
4 10.2 OTS_A -
5 12.9 CU_A ngantuk
6 14.35 CU_G hormat
7 17.3 CU_A bingung
8 18.55 CU_G -
9 19.55 KOSONG curiga
10 22.2 SAMPING -
11 26.0 OTS_A hormat
12 28.7 CU_A santai
13 31.55 CU_G -
14 33.5 OTS_G -
15 36.3 DEKAT_G bentak
16 38.05 DEKAT_A marah
17 40.4 WIDE hening
18 41.75 CU_A bingung
19 44.4 SAMPING -
20 48.3 OTS_G kesal
21 53.6 CU_A curiga
22 54.95 DEKAT_G -
23 58.8 CU_A kaget
24 60.45 OTS_A hp
25 64.9 CU_A malu
26 67.1 SAMPING hp
27 72.4 SEMAK rustle
28 74.45 SEMAK rt
29 76.95 OTS_RT kaget
30 78.6 SEMAK rt
31 81.15 SIDANG_W sidang
32 85.9 SIDANG_B sidang
33 92.1 CU_RT sidang
34 94.9 CU_A2 jelas
35 102.1 CU_RT sidang
36 103.15 CU_A2 pelan
37 106.2 CU_G2 sidang
38 108.7 SIDANG_B sidang
39 110.7 BISIK bisik
40 115.55 CU_G2 bangga
41 117.4 CU_A2 panik
42 120.65 SIDANG_W hpRT
43 126.4 CU_G2 gagal
44 130.4 CU_RT kesal
45 131.4 COLOK cabut
46 134.5 CU_RT malu
47 137.3 COLOK nyala
48 139.2 CU_G2 siap
49 141.6 ATAS -
50 146.3 SIDANG_B nyala
51 149.0 PULANG pulang
52 150.65 PATROLI patroli
53 157.0 MANDI gayung"""
SH=[]
for l in S.split('\n'):
    i,t,c,st=l.split(); SH.append(['s'+i,0 if i=='0' else int(round((T(float(t))-.1)*30)),c,st])
# ucapan: siapa, mulai, selesai, subtitle
L="""N|0|3.76|PUKUL 03.17 / SELURUH KOMPLEK *TIDUR*
N|4.35|7.65|KECUALI TIGA ORANG YANG MERASA / INI *SANGAT PENTING*
G|10.23|11.9|SELAMAT PAGI, / *BANG ANDY*
A|13.02|14.22|INI MASIH *MALAM*
G|14.4|17.08|SIAP. SELAMAT MALAM, BANG. / *KOREKSI DITERIMA*
A|17.33|18.4|KAMU SAMA / *SIAPA?*
G|18.6|19.36|*SENDIRI*, BANG
A|19.57|22.04|TERUS TEMPAT KOSONG ITU / BUAT *SIAPA?*
G|22.26|24.86|BUAT JAGA-JAGA. KALAU / ADA YANG MAU *IKUT*
G|26.08|28.52|BANG ANDY DIMINTA MENGHADAP / *PAK RT* SEKARANG
A|28.77|31.45|KALAU BEGITU TUNGGULAH, / SAYA *MANDI* DULU
G|31.6|33.32|SEBAIKNYA TIDAK USAH / *MANDI*, BANG
A|33.55|36.22|PALING TIDAK CUCI MUKA TOH, / DAN *BERPAKAIAN*
G|36.37|37.95|TIDAK USAH / *BERPAKAIAN*, BANG!
A|38.07|40.11|LANCANG KALIAN! / TAHU *APA* KALIAN!
A|41.8|44.23|KENAPA SAYA NGOMONGNYA / KAYAK *ORANG LAMA?*
G|44.44|47.01|TIDAK APA-APA, BANG. / TERDENGAR *BERWIBAWA*
G|47.23|48.1|KAMI *TAHU*, BANG
A|48.32|50.41|KAMI SIAPA? / KAMU *SENDIRI*
G|50.56|53.43|SAYA, BANG. TAPI BIAR / TERDENGAR *RESMI*
A|53.63|54.81|TAHU APA / *MEMANGNYA?*
G|54.98|58.52|PASSWORD *WIFI* POS RONDA / BANG ANDY GANTI
A|58.85|60.25|...SIAPA YANG / *BOCORIN?*
G|60.48|63.88|BANG ANDY SENDIRI. / TULIS DI *STATUS WA*
A|64.98|66.97|ITU BUAT / *KALANGAN SENDIRI*
G|67.13|72.26|SAYA JUGA BISA LIHAT. NOMOR SAYA / DISIMPAN *TETANGGA SEBELAH*
R|74.51|76.78|SAYA SUDAH DI SINI / *DARI TADI*, NDY
A|77.01|78.48|PAK RT NGAPAIN / DI *SEMAK?*
R|78.65|80.87|NUNGGU MOMEN YANG TEPAT / BUAT *MUNCUL*
N|81.22|85.67|RAPAT DARURAT DIMULAI. / TIDAK ADA YANG *MANDI*
N|85.93|91.87|TIDAK ADA YANG BERPAKAIAN RAPI. / SUPAYA TIDAK ADA *PENCITRAAN*
R|92.15|94.76|NDY. ROUTER INI SUDAH / 12 MENIT *TIDAK HIJAU*
A|94.93|99.58|DEMI KEAMANAN, PAK RT. ANAK KOS / SEBELAH NUMPANG *WIFI*
A|99.76|102|SEKALI DOWNLOAD / *40 GIGA*
R|102.12|103|DOWNLOAD *APA?*
A|103.2|106.08|SAYA TIDAK BERANI TANYA. / JUDULNYA *PANJANG*
G|106.24|107.71|SIAP, *PANJANG*, / PAK RT
R|108.74|110.44|TERUS PASSWORD / *BARUNYA* APA?
A|110.72|112.87|SAYA BISIKKAN / KE *PAK RT* SAJA
G|115.58|117.15|SIAP, SUDAH / *DIAMANKAN*, PAK RT
A|117.44|120.57|ITU BUKAN DIAMANKAN, LANG. / ITU *DIUMUMKAN*
R|120.68|126.25|SUDAH, YANG PENTING WIFI NYALA LAGI. / COBA *SAMBUNGKAN*
G|128.66|130.2|MASIH TIDAK BISA, / *PAK RT*
R|130.45|131.16|*KENAPA?*
A|131.43|132.85|LISTRIKNYA / BAPAK *CABUT*
R|134.56|136.55|...INI JUGA DEMI / *KEAMANAN*
G|139.28|139.9|*SIAP!*
N|141.72|148.51|PUKUL 03.42. KRISIS SELESAI. / WIFI POS RONDA *MENYALA*
N|149|153.57|PAK RT PULANG. / GILANG LANJUT *PATROLI*
N|153.7|156.16|TETAP MENYISAKAN / TEMPAT *KOSONG*
N|159.17|161.95|DAN ANDY... / *TIDAK JADI MANDI*"""
U=[]; sub=[]
for l in L.split('\n'):
    w,a,b,t=l.split('|'); A,B=T(float(a)),T(float(b)); U.append([w,A,B]); sub.append(f'{A:.2f}-{B+.25:.2f} | {t} | y=0.8')

R=[]
for l in sub:
    r,t,y=l.split(' | '); a,b=map(float,r.split('-'))
    w=t.replace(' / ',' ').split(); n=1 if len(t.replace('*',''))<=30 else 2
    k=(len(w)+1)//2
    parts=[w] if n==1 else [w[:k],w[k:]]
    for i,p in enumerate(parts):
        txt=' '.join(p)
        if txt.count('*')%2: txt=txt.replace('*','')
        h=(len(p)+1)//2
        if len(txt.replace('*',''))>16 and len(p)>1:
            l1,l2=' '.join(p[:h]),' '.join(p[h:])
            if l1.count('*')%2: l1,l2=l1.replace('*',''),l2.replace('*','')
            txt=l1+' / '+l2
        R.append([a+(b-a)*i/len(parts),a+(b-a)*(i+1)/len(parts),txt])
for i in range(len(R)-1): R[i][1]=min(R[i][1],R[i+1][0]-.02)
open('subs.txt','w').write(''.join(f'{a:.2f}-{b:.2f} | {t} | y=0.8\n' for a,b,t in R)); open('script.txt','w').write('\n'.join(re.sub(r'[*/]','',l.split('|')[3]) for l in L.split('\n')))
# mulut dari kerasnya suara
x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','voice.mp3','-ac','1','-ar','9000','-f','f32le','-'],capture_output=True).stdout,np.float32)
r=np.array([np.sqrt(np.mean(x[i*300:(i+1)*300]**2)) if len(x[i*300:(i+1)*300]) else 0 for i in range(TOTAL)]); r/=np.percentile(r,95)
MOUTH={k:''.join(str(int(min(4,r[f]*4))) if any(w==k and a<=f/30<=b for w,a,b in U) else '0' for f in range(TOTAL)) for k in 'AGR'}
json.dump({'TOTAL':TOTAL,'SH':SH,'MOUTH':MOUTH},open('web/data.json','w'))
open('web/data.js','w').write('export default '+open('web/data.json').read()+';')
json.dump({'t':{k:T(v) for k,v in dict(ketuk=8.3,hening=40.4,scratch=58.6,semak=72.6,sidang=81.0,bisik=113.2,pulpen=114.5,stopmus=120.6,ketik=126.6,gagal=127.5,klik=137.0,nyala=137.6,menang=140.1,gayung=162.2).items()}},open('ev.json','w'))
