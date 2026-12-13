#!/bin/bash
# Gabungkan sumber Try Out per subtes (src/toN/*.js) menjadi assets/data/toN.js lalu cek format soal.
# Jalankan dari folder repo: bash tools/build-to.sh
set -e
cd "$(dirname "$0")/.."
for d in src/to*/; do
  n=$(basename $d | sed 's/to//')
  out=assets/data/to$n.js
  { echo "/* Try Out $n — Learning Camp Salman. JANGAN diedit langsung: ubah src/to$n/*.js lalu jalankan tools/build-to.sh */"
    echo "(function () { const T = window.TO_DATA[$n] = { W: {}, Q: {} };"
    for s in PU PPU PBM PK LBI LBE PM; do [ -f $d/$s.js ] && { echo "{"; cat $d/$s.js; echo "}"; }; done
    echo "})();"; } > $out
  node -e "global.window={TO_DATA:{}};require('./$out');const T=window.TO_DATA[$n];let bad=0;for(const[s,L]of Object.entries(T.Q)){L.forEach((q,i)=>{const k=q.k||'pg';if(k==='pg'&&!(q.o&&q.o[q.a]!==undefined)){console.log('BAD key',s,i+1);bad++}if(k==='bs'&&q.st.length!==q.a.length){console.log('BAD bs',s,i+1);bad++}if(q.w&&!T.W[q.w]){console.log('BAD w',s,i+1,q.w);bad++}if(!q.e){console.log('no e',s,i+1)}});}console.log('TO$n',Object.entries(T.Q).map(([s,L])=>s+':'+L.length).join(' '),bad?'ERR':'ok');if(bad)process.exit(1)"
done
