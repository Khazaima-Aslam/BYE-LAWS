#!/bin/bash
# usage: ocr.sh <pdf> <outdir>
pdf="$1"; out="$2"; mkdir -p "$out/img" "$out/txt"
n=$(pdfinfo "$pdf" | awk '/^Pages/{print $2}')
seq 1 $n | xargs -P 4 -I{} bash -c '
p={}; pp=$(printf "%03d" $p)
[ -s "'"$out"'/txt/$pp.txt" ] && exit 0
pdftoppm -r 300 -gray -f $p -l $p -png "'"$pdf"'" "'"$out"'/img/p$pp" >/dev/null 2>&1
img=$(ls "'"$out"'"/img/p$pp*.png | head -1)
tesseract "$img" "'"$out"'/txt/$pp" -l eng >/dev/null 2>&1
rm -f "$img"'
echo "done $pdf $n"
