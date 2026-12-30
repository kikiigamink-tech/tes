# lanjutkan frame genap, satu blok
a=$(python3 -c "import os;i=0
while os.path.exists('f15/%04d.jpg'%i): i+=2
print(i)")
[ $a -gt 5306 ] && { echo SELESAI; exit; }
b=$((a+379)); [ $b -gt 5306 ] && b=5306
timeout 285 node tools/render.mjs --cek $a-$b --langkah 2 --ukuran setengah --ke f15 2>&1 | grep -E "Galat|✗"
ls f15/*.jpg | wc -l
