import sys,json; sys.path.insert(0,'tools'); import sounds; D=176.9; sounds.mulai(D); from sounds import *
E=json.load(open('ev.json'))['t']
# musik malam tipis, tegang saat sidang, mars kecil saat menang
place(M,pad([45,52,57],E['sidang']-1,600),0,.2)
bas(E['sidang'],E['stopmus'],[40,40,43,39],.6,.14); riff(E['sidang'],E['stopmus'],.3,[64,0,0,67,0,0,63,0],.08)
place(M,pad([45,52,60],E['menang']-E['stopmus'],600),E['stopmus'],.16)
stab([(E['menang'],(57,61,64,69),.5),(E['menang']+.6,(62,66,69,74),.9)],.2)
place(M,pad([45,51,57,60],D-E['menang']-3,700),E['menang']+2,.2)
[P(cricket(),t,.12) for t in [i*1.7+.3 for i in range(int(D/1.7))]]
P(angin(9),0,.12); [P(tok(),E['ketuk']+i*.55,.6) for i in range(3)]
P(boom(),E['hening'],.4); P(rewind(.5),E['scratch'],.5); P(paper(.5),E['semak'],.6); P(krek(),E['semak']+.6,.5)
[P(whisp(.8),E['bisik']+i*.7,.3) for i in range(3)]; P(paper(.6),E['pulpen'],.4)
[P(tick(),E['ketik']+i*.14,.3) for i in range(5)]; P(beep(400,.25),E['gagal'],.4)
P(klik(),E['klik'],.6); P(ting(84,.8),E['nyala'],.3); P(ting(91,.8),E['nyala']+.18,.35); P(thunk(),E['gayung'],.4)
simpan([0,E['sidang'],E['stopmus'],E['menang'],D],{0:.7})
