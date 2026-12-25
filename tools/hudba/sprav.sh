#!/bin/bash
# vyrobí všetky skladby, prevedie ich na mp3 a zabalí do src/hudba_data.js
set -o pipefail; cd "$(dirname "$0")"; export OPENBLAS_NUM_THREADS=1
for n in menu egypt grecko rim b_egypt b_grecko b_rim b_final vitaz; do python -W ignore skladby.py $n & done; wait
python check.py
for f in von/*.wav; do ffmpeg -loglevel error -y -i $f -c:a libmp3lame -abr 1 -b:a 96k -ar 44100 ${f%.wav}.mp3 & done; wait
node zbal.mjs
