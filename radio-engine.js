// The composer and the synthesised band of the user's "Christmas Radio" artifact, copied as they are
// (its engine script). web.html plays them; nothing here knows about the page around it.
/* ===== Composer: pure compose(id) → notes ===== */
const Engine=(()=>{
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const mod=(a,n)=>((a%n)+n)%n;
const MAJ=[0,2,4,5,7,9,11],MIN=[0,2,3,5,7,8,10];
// chord: d root degree, a altered degrees, s seventh
const CH={I:{d:0},ii:{d:1},iii:{d:2},IV:{d:3},V:{d:4},V7:{d:4,s:1},vi:{d:5},
 'V/V':{d:1,a:{3:1},s:1},'V/ii':{d:5,a:{0:1},s:1},'V/vi':{d:2,a:{4:1},s:1},'V/IV':{d:0,a:{6:-1},s:1},ivm:{d:3,a:{5:-1}},dim:{d:3,a:{3:1,2:-1},s:1},
 i:{d:0},iv:{d:3},v7:{d:4,a:{6:1},s:1},VI:{d:5},VII:{d:6},III:{d:2},Ip:{d:0,a:{2:1}}};
const P={
 major:{open:['I|vi|IV|V','I|IV|I|V','I|V7|vi|V','I vi|ii V7|I V/V|V','I iii|IV I|ii|V7','I|I|IV|V7'],
  close:['I|IV|V7|I','I V/IV|IV|I V7|I','I V/vi|vi ivm|I V7|I','I vi|ii V7|I V7|I'],cad:['IV V7|I','ii V7|I','V7|I','I V7|I'],
  bopen:['IV|I|V/V|V7','IV ivm|I V/ii|V/V|V7','vi|iii|IV|V7','IV|I|ii|V7'],bclose:['IV|I|ii V7|I','IV ivm|I vi|ii V7|I','vi|IV|I V7|I'],intro:'I vi|ii V7',last:'I'},
 jazz:{open:['I vi|ii V7|iii V/ii|ii V7','I V/IV|IV ivm|I vi|ii V7','I V/vi|vi V/IV|IV dim|ii V7'],
  close:['I vi|ii V7|I V7|I','I V/IV|IV dim|I V7|I','I V/vi|vi V/V|ii V7|I'],cad:['ii V7|I','V/V V7|I','ivm V7|I'],
  bopen:['ii|V7|I|vi','IV|ivm|iii V/ii|ii V7','V/vi|vi|V/V|V7'],bclose:['IV|ivm|I V7|I','ii|V7|I V7|I'],intro:'I vi|ii V7',last:'I'},
 minor:{open:['i|i|iv|v7','i|VII|VI|v7','i|iv|VII|III','i|VI|iv|v7'],close:['i|iv|v7|i','i|VI|iv v7|i','i VII|VI|v7|i'],cad:['iv v7|i','v7|i','VI v7|i'],
  bopen:['III|VII|i|v7','iv|VII|III|v7','VI|III|iv|v7'],bclose:['III|VII|iv v7|i','VI|VII|v7|i'],intro:'i|v7',last:'Ip'}};
const ST={
 d:{L:'B',name:'Bells',one:'Bells',bar:4,bpm:[164,196],p:'major',motor:.42,leads:['celesta','flute','glock'],
  cells:[[1,1,2],[1,1,1,1],[1.5,.5,1,1],[1,1,.5,.5,1],[2,1,1]],b:[[1,1,1,1],[2,2],[1.5,.5,2],[1,1,2]]},
 k:{L:'L',name:'Lullabies',one:'Lullaby',bar:3,bpm:[84,102],p:'major',motor:.12,leads:['box','flute','strings'],
  cells:[[1.5,.5,1],[2,1],[1,1,1],[1,.5,.5,1]],b:[[2,1],[1.5,.5,1],[3],[1,1,1]]},
 s:{L:'S',name:'Folk',one:'Ukrainian folk carol',bar:3,bpm:[140,164],p:'minor',motor:.22,leads:['celesta','choir','pluck'],
  cells:[[.5,.5,1,1],[1,.5,.5,1],[1,1,1],[1,1,.5,.5]],b:[[2,1],[1,1,1],[1.5,.5,1]]},
 h:{L:'H',name:'Hymns',one:'Hymn',bar:4,bpm:[88,104],p:'major',motor:.14,leads:['choir','organ','strings'],
  cells:[[1,1,1,1],[2,1,1],[1.5,.5,1,1],[1,1,2]],b:[[2,2],[1,1,1,1],[1,.5,.5,2]]},
 j:{L:'W',name:'Swing',one:'Swing',bar:4,bpm:[108,132],p:'jazz',motor:.2,leads:['vibes','piano','flute'],
  cells:[[1.5,.5,1,1],[.5,.5,1,2],[1,.5,.5,2],[1.5,.5,2],[1,1,1,.5,.5]],b:[[2,1.5,.5],[2,2],[1,1,1.5,.5]]}};
const LET=Object.fromEntries(Object.entries(ST).map(([k,s])=>[s.L,k]));
const PCF=['C','D♭','D','E♭','E','F','G♭','G','A♭','A','B♭','B'],PCS=['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'];
function compose(id){
 const [L,num]=id.split('-'),k=LET[L],S=ST[k],R=rng(Math.imul(+num+17,2654435761)^k.charCodeAt(0)*7919);
 for(let i=0;i<5;i++)R();
 const pick=a=>a[Math.floor(R()*a.length)],pr=P[S.p],minor=S.p==='minor',SC=minor?MIN:MAJ,B=S.bar;
 const tonic=62+Math.floor(R()*8),bpm=Math.round(S.bpm[0]+R()*(S.bpm[1]-S.bpm[0]));
 R();R();R(); // keeps older melody numbers sounding the same

 const PCN=(minor?[1,4,6,8,9,11]:[2,4,7,9,11]).includes(tonic%12)?PCS:PCF;
 // --- harmony ---
 const split=2;
 const parse=str=>str.split('|').flatMap((b,i)=>{const c=b.split(' ');return c.length>1?[{t:i*B,d:split,n:c[0]},{t:i*B+split,d:B-split,n:c[1]}]:[{t:i*B,d:B,n:c[0]}]});
 const open=pick(pr.open),Achords=open+'|'+(R()<.6?open.split('|').slice(0,2).join('|')+'|'+pick(pr.cad):pick(pr.close));
 const Bchords=pick(pr.bopen)+'|'+pick(pr.bclose);
 const pitch=(deg,c)=>{const m=mod(deg,7);return SC[m]+12*Math.floor(deg/7)+((c.a&&c.a[m])||0)};
 const isT=(deg,c)=>{const r=mod(deg-c.d,7);return r===0||r===2||r===4||(c.s&&r===6)};

 // --- motifs: rhythm + contour ---
 const W=()=>{const x=R();if(x<S.motor)return 0;const y=R(),m=y<.62?1:y<.88?2:y<.95?3:4;return R()<.5?m:-m};
 const motif=cells=>{const r=pick(cells);let iv;do iv=r.slice(1).map(W);while(iv.length>1&&iv.every(v=>v===0)&&k!=='d');return{r,iv}};
 const diff=(cells,m)=>{let q,i=0;do q=motif(cells);while(q.r.join()===m.r.join()&&i++<9);return q};
 const pickup=R()<.45;
 const cadence=B===4?(pickup?[3,1]:pick([[4],[2,2],[3,-1]])):(pickup?[2,1]:[3]);
 const plan=(cells)=>{const a=motif(cells),b=diff(cells,a),c=diff(cells,b);
  return pick([[a,b,a,0,a,b,c,1],[a,a,b,0,a,a,b,1],[a,b,c,0,a,b,a,1],[a,a,a,0,b,a,c,1]])};

 // --- melody: Viterbi finds the most singable path through the harmony ---
 function melodize(pl,chStr,hi){
  const ch=parse(chStr),at=t=>ch.find(c=>t>=c.t&&t<c.t+c.d-1e-6),N=[];
  pl.forEach((m,b)=>{let t=b*B;
   if(typeof m==='number'){cadence.forEach((d,i)=>{if(d>0)N.push({t,d,cad:cadence.length===2&&d===2&&cadence[1]===2?(i?m+1:0):(i?0:m+1),iv:null,str:i?1:3});t+=Math.abs(d)})}
   else m.r.forEach((d,i)=>{const x=t-b*B;N.push({t,d,iv:i?m.iv[i-1]:null,str:x===0?3:x===2&&B===4?2.2:x%1?.5:1.2});t+=d})});
  const lo=-3,n=12,tot=8*B,cost=[],back=[];
  N.forEach((o,j)=>{const c=CH[at(o.t).n],u=(o.t%(4*B))/(4*B),target=(hi?5:2.5)+3*Math.sin(Math.PI*u)-(o.cad===2?1:0);cost[j]=[];back[j]=[];o.c=c;
   for(let x=0;x<n;x++){const deg=x+lo;let l=.16*Math.abs(deg-target);
    if(!isT(deg,c)){const r=mod(deg-c.d,7);l+=(o.str+(o.d>=1.5?2:0))*((S.p==='jazz'&&(r===1||r===6||r===5))?.7:1.7)}
    if(o.cad===2&&mod(deg,7)!==0)l+=200;if(o.cad===1&&!isT(deg,c))l+=200;
    if(!j){cost[j][x]=l+(isT(deg,c)?0:4);continue}
    let best=1e9,bi=0;const q=N[j-1];
    for(let y=0;y<n;y++){const h=y+lo,kk=deg-h,a=Math.abs(kk),semi=Math.abs(pitch(deg,c)-pitch(h,q.c));
     let v=[.6,0,.5,1.1,1.9,2.6,4.5,3][a]??9;
     if(o.iv!=null)v=v*.35+1.5*Math.min(4,Math.abs(kk-o.iv));
     if(a===1&&semi===3)v+=5;if(semi===6)v+=4;
     if(a>1&&!isT(h,q.c))v+=3;
     if(mod(h,7)===6&&c.d===0&&q.c.d===4&&kk!==1)v+=1.5;
     v+=cost[j-1][y];if(v<best){best=v;bi=y}}
    cost[j][x]=l+best;back[j][x]=bi}});
  let x=cost.at(-1).indexOf(Math.min(...cost.at(-1)));
  for(let j=N.length-1;j>=0;j--){const o=N[j];o.deg=x+lo;o.p=pitch(o.deg,o.c);x=back[j][x]}
  return{notes:N,ch,tot};
 }
 const A=melodize(plan(S.cells),Achords,0),Bs=melodize(plan(S.b.concat([S.cells[0]])),Bchords,1);

 // --- form and arrangement ---
 const up=!minor&&k!=='k'&&R()<.5?(R()<.5?2:1):0,ls=R()<.5?S.leads:[S.leads[0],S.leads[2],S.leads[1]];
 const form=[['A',0,0],['A',1,0],['B',2,0],['A',2,0],...(k==='d'||k==='s'?[['B',1,0],['A',2,0]]:[]),...(up?[['T',0,up]]:[]),['B',3,up],['A',3,up]];
 const E=[],mel=[],secs=[],chords=[],add=(t,d,p,v,i)=>E.push({t,d,p,v,i});
 let pos=0,pv=null;
 const voice=(c,tr)=>{ // closest inversion to the previous chord
  const degs=c.s&&S.p==='jazz'?[2,4,6]:c.s?[0,2,6]:S.p==='jazz'?[2,4,1]:[0,2,4];
  const pcs=degs.map(x=>mod(tonic+tr+pitch(c.d+x,c),12));let best,bs=1e9;
  for(let base=50;base<63;base++)if(pcs.includes(base%12)){const v=pcs.map(q=>base+mod(q-base,12)).sort((a,b)=>a-b);
   const s=pv?v.reduce((a,x,i)=>a+Math.abs(x-pv[i]),0)+Math.abs(v[1]-60)*.3:Math.abs(v[1]-60);if(s<bs){bs=s;best=v}}
  return pv=best};
 const bass=(c,x,tr)=>40+mod(tonic+tr+pitch(c.d+x,c)-40,12);
 function comp(ch,o,lv,tr,total){
  ch.forEach((q,ci)=>{const c=CH[q.n],v=voice(c,tr),t=o+q.t,r=bass(c,0,tr),f=bass(c,4,tr),nx=ch[ci+1];
   chords.push({t,n:PCN[mod(tonic+tr+pitch(c.d,c),12)]+(q.n==='dim'?'°7':(mod(pitch(c.d+2,c)-pitch(c.d,c),12)===3?'m':'')+(c.s?'7':''))});
   if(k==='d'){for(let b=0;b<q.d;b+=2){add(t+b,.9,b?f:r,.7,'bass');v.forEach(p=>add(t+b+1,.35,p,.42,'pluck'))}
    if(lv>1)v.forEach(p=>add(t,q.d,p,.34,'strings'))}
   if(k==='k'){add(t,q.d,r,.6,'bass');const ar=[r+12,...v,v[2],v[1]];for(let b=0;b<q.d*2;b++)add(t+b/2,1.2,ar[(b+(q.t%B)*2)%ar.length],b?.3:.4,'harp');
    if(lv>0)v.forEach(p=>add(t,q.d,p,lv>1?.36:.24,'strings'))}
   if(k==='s'){add(t,q.d,r,.65,'bass');for(let b=0;b<q.d;b++)(b||q.t%B?v.slice(1):v).forEach(p=>add(t+b,.4,p,b?.26:.4,'pluck'));
    if(lv>0)v.forEach(p=>add(t,q.d,p,.3,lv>2?'choir':'strings'));
    if(lv>1)for(let b=0;b<q.d*2;b++)add(t+b/2,.5,v[[2,1,2,0,2,1][(b+(q.t%B)*2)%6]]+12,.2,'celesta')}
   if(k==='h'){for(let b=0;b<q.d;b+=2)add(t+b,Math.min(2,q.d-b),b?bass(c,2,tr):r,.6,lv>1?'organ':'bass');
    v.forEach(p=>add(t,q.d,p,.36,lv===0?'choir':lv===2?'strings':'organ'));if(lv>2)v.forEach(p=>add(t,q.d,p,.3,'choir'))}
   if(k==='j'){const nr=nx?bass(CH[nx.n],0,tr):r,walk=q.d===4?[r,bass(c,2,tr),f,nr+(R()<.5?1:-1)]:[r,R()<.5?f:nr+(nr>r?-1:1)];
    walk.slice(0,q.d).forEach((p,b)=>add(t+b,.95,p,b?.6:.72,'bass'));
    (q.d===4?pick([[0,1.5],[1.5,3],[0,2.5]]):[pick([0,.5,1.5])]).forEach(b=>v.forEach(p=>add(t+b,.7,p,.32,'piano')));
    if(lv>1)v.forEach(p=>add(t,q.d,p,.24,'strings'))}
  });
  const sl=k==='d'?.5:k==='s'?(lv>0?.34:0):k==='k'?(lv>2?.16:0):k==='j'?(lv>1?.26:0):(lv>2?.2:0);
  if(sl)for(let b=0;b<total;b+=(k==='d'?.5:1))add(o+b,.2,0,sl*(b%1?.45:b%2&&B===4?.7:1),'sleigh');
  if(k==='j')for(let b=0;b<total;b++){add(o+b,.2,0,b%2?.42:.26,'brush');if(b%2)add(o+b+.5,.1,0,.18,'brush')}
 }
 // intro: last four bars of the theme on bells
 const iOff=4*B;
 secs.push({t:0,n:'Intro'});
 if(k==='h')add(0,4,tonic-12,.6,'tub');
 A.notes.filter(n=>n.t>=iOff).forEach(n=>add(n.t-iOff,n.d,tonic+n.p+12,.42,k==='j'?'vibes':'box'));
 {const c2=A.ch.filter(c=>c.t>=iOff);c2.forEach(q=>{const c=CH[q.n],v=voice(c,0);chords.push({t:q.t-iOff,n:PCN[mod(tonic+pitch(c.d,c),12)]+(mod(pitch(c.d+2,c)-pitch(c.d,c),12)===3?'m':'')+(c.s?'7':'')});v.forEach((p,i)=>add(q.t-iOff+i*.06,q.d,p,.3,k==='h'?'organ':'harp'));add(q.t-iOff,q.d,bass(c,0,0),.4,'bass')})}
 if(k==='d')for(let b=2*B;b<iOff;b++)add(b,.2,0,.4,'sleigh');
 pos=iOff;let tn=0;
 form.forEach(([s,lv,tr],fi)=>{
  if(s==='T'){secs.push({t:pos,n:'Bridge'});const ch=parse(pr.intro);comp(ch,pos,2,tr,2*B);
   for(let b=0;b<4*B;b++)add(pos+b/2,.5,tonic+tr+pitch([0,2,4,7,9,11,14,11][b%8]%7+7*Math.floor([0,2,4,7,9,11,14,11][b%8]/7)+(b*.5<B?0:1),CH.V7),0,'none');
   pos+=2*B;return}
  const X=s==='A'?A:Bs,last=fi===form.length-1;secs.push({t:pos,n:s==='A'?(tn++?'Theme '+tn:'Theme'):'Chorus'});
  const lead=ls[s==='B'?1:lv===0?0:lv===1?(R()<.5?0:2):lv===2?2:0],oct=i=>({celesta:12,box:12,glock:12}[i]||0);
  comp(X.ch,pos,lv,tr,X.tot);
  X.notes.forEach((n,i)=>{const p=tonic+tr+n.p,v=(n.str>2?.78:.66)+R()*.06,t=pos+n.t;
   if(last&&n.t>X.tot-1.01&&n.cad===0)return; // no pickup at the end
   add(t,n.d,p+oct(lead),v,lead);mel.push({t,d:n.d,p});
   if(lv>2){const l2=k==='j'?'piano':k==='h'?'strings':'celesta';if(l2!==lead)add(t,n.d,p+(l2==='celesta'?12:0),.34,l2)}
   if(lv>1&&(n.str>1||n.d>=1)){let g=n.deg-2;while(!isT(g,n.c)&&g>n.deg-6)g--;add(t,n.d,tonic+tr+pitch(g,n.c),.3,lead==='choir'?'choir':'flute')}
   if(lv>1&&n.d>=2&&k!=='h'){const ups=[0,2,4,7].map(z=>tonic+tr+12+pitch(n.c.d+z,n.c));ups.forEach((q,z)=>add(t+n.d/2+z*.25,.5,q>90?q-12:q,.2,k==='j'?'vibes':'glock'))}
  });
  if(k==='h'&&lv>2)add(pos,4,tonic+tr-12,.5,'tub');
  pos+=X.tot});
 // coda
 const tr=up,c=CH[pr.last],v=voice(c,tr);secs.push({t:pos,n:'Ending'});const rit=pos-2*B;
 [0,2,4,7,9,11,14].forEach((z,i)=>add(pos+i*.5,2,tonic+tr+pitch(z,c),.36,k==='j'?'vibes':'celesta'));
 v.forEach(p=>add(pos,6,p,.34,k==='h'?'choir':'strings'));add(pos,5,bass(c,0,tr),.6,'bass');add(pos+3.5,4,tonic+tr+12+(minor?0:0),.4,k==='h'?'tub':'glock');
 if(k==='d'||k==='s')[0,3.5].forEach(b=>add(pos+b,.3,0,.5,'sleigh'));
 const end=pos+6,spb=60/bpm;
 const sec=b=>{const f=b%1;if(k==='j'&&f>.45&&f<.8)b+=.13*(1-Math.abs(f-.5)*3);let s=b*spb;if(b>rit){const e=b-rit;s+=e*e*.028*spb}return s};
 const ev=E.filter(e=>e.i!=='none').map(e=>{const j=(R()-.5)*(k==='d'?.008:.014),t=Math.max(0,sec(e.t)+j);return{t,d:Math.max(.08,sec(e.t+e.d)-sec(e.t)),p:e.p,v:e.v*(.94+R()*.12),i:e.i}}).sort((a,b)=>a.t-b.t);
 const m2=mel.map(n=>({t:sec(n.t),d:(sec(n.t+n.d)-sec(n.t))*.94,p:n.p}));
 return{id,k,style:S.one,bpm,key:PCN[tonic%12]+(minor?' minor':' major'),events:ev,mel:m2,secs:secs.map(s=>({t:sec(s.t),n:s.n})),chords:chords.map(x=>({t:sec(x.t),n:x.n})),dur:sec(end)+1.5};
}

/* ===== Endless jazz: a stream that improvises four bars at a time, forever ===== */
const Q={ // chord quality: t strong tones, s scale, v rootless voicing, n symbol
 M:{t:[4,7,11,2,9],s:[0,2,4,6,7,9,11],v:[4,7,11,14],n:'maj7'},m:{t:[3,7,10,2,0],s:[0,2,3,5,7,9,10],v:[3,7,10,14],n:'m7'},
 d:{t:[4,10,2,9,7],s:[0,2,4,5,7,9,10],v:[4,9,10,14],n:'7'},a:{t:[4,10,1,8,3],s:[0,1,3,4,6,8,10],v:[4,8,10,15],n:'7alt'},
 s:{t:[4,10,2,6,9],s:[0,2,4,6,7,9,10],v:[4,6,10,14],n:'7♯11'},h:{t:[3,6,10,0],s:[0,2,3,5,6,8,10],v:[3,6,10,12],n:'m7♭5'},
 o:{t:[0,3,6,9],s:[0,2,3,5,6,8,9,11],v:[3,6,9,12],n:'°7'}};
// four-bar harmonic moves, in semitones above the key
const MOVES=['0M 9m|2m 7d|4m 9a|2m 7d','0M|5M|4m 9a|2m 7d','0M 1o|2m 3o|4m 9a|2m 7a','5M|5m 10d|0M 9a|2m 7d','5M 6o|4m 9a|2d|2m 7d','11h 4a|9m|2d|2m 7d','2m|1s|0M|0M 9a','2m 7d|0M 5M|11h 4a|9m 9a','4d|9d|2d|7d','6h 11a|4m 9a|2m 1s|0M','0M|0M|5s|5s','2m|7d|4m|9a','9m|2d|2m|1s','0M 10d|9a|2m 8s|7d','5M|4m|2m|0M'];
const FEEL={ballad:{n:'Ballad',bpm:[64,78]},swing:{n:'Swing',bpm:[112,136]},bossa:{n:'Bossa',bpm:[116,132]},up:{n:'Up-tempo',bpm:[172,198]}};
const NEAR={ballad:['swing','bossa'],swing:['bossa','up','ballad','swing'],bossa:['swing','ballad'],up:['swing','swing','bossa']};
const SOLO={piano:[62,87,'Piano'],vibes:[60,84,'Vibraphone'],sax:[52,76,'Saxophone'],trumpet:[58,80,'Muted trumpet'],guitar:[53,77,'Guitar'],flute:[65,87,'Flute'],rhodes:[60,84,'Electric piano']};
function jazz(seed,mood){
 const R=rng(seed|0),pick=a=>a[Math.floor(R()*a.length)],rnd=(a,b)=>a+R()*(b-a);
 const z={key:Math.floor(R()*12),feel:mood||pick(['swing','ballad','bossa']),last:70,bass:40,keyLeft:2,leadLeft:3,feelLeft:5,idea:null,lead:pick(Object.keys(SOLO)),end:0,bar:0,pv:null,move:''};
 z.bpm=z.goal=rnd(...FEEL[z.feel].bpm);z.sw=z.feel==='bossa'?.5:.64;z.comp=z.lead==='piano'?'guitar':'piano';
 const harmony=()=>{let m;do m=pick(MOVES);while(m===z.move);z.move=m;const k0=z.key,bars=m.split('|').map(b=>b.split(' ').map(x=>({r:mod(k0+parseInt(x),12),q:x.at(-1)})));
  if(--z.keyLeft<=0){z.keyLeft=1+Math.floor(R()*4);z.key=mod(z.key+pick([5,5,7,3,8,10,2,4,1,9]),12);bars[3]=pick(['2m 7d','2m 7a','2h 7a','2m 1s']).split(' ').map(x=>({r:mod(z.key+parseInt(x),12),q:x.at(-1)}))}
  const o=[];bars.forEach((b,i)=>b.forEach((c,j)=>o.push({...c,t:i*4+j*2,d:4/b.length})));o.key=k0;return o};
 z.plan=harmony();
 // --- ideas: rhythm [start,length,triplet?] plus contour in semitones ---
 const step=()=>(R()<.5?-1:1)*pick([1,2,2,3,3,4,5,5,7,9]);
 function fresh(){
  const r=[],slow=z.feel==='ballad';let t=pick([0,.5,.5,1,1.5]);const end=t+(slow?rnd(3.5,6.5):rnd(3,6.2));
  while(t<end){const x=R(),whole=t%1===0;
   if(whole&&x<(slow?.3:.12)){for(let i=0;i<3;i++)r.push([t+i/3,1/3,1]);t+=1}
   else if(slow&&whole&&x<.5){[.5,.25,.25].forEach(d=>{r.push([t,d]);t+=d})}
   else{const d=pick(slow?[.5,.5,1,1.5]:[.5,.5,.5,.5,1,1,1.5]);r.push([t,d]);t+=d}}
  r.at(-1)[1]=pick([.5,1,1.5,2]);return{r,c:r.map(step),run:0}}
 function run(){const n0=6+Math.floor(R()*8),t=pick([0,.5,.5,1]),h=z.feel==='ballad'&&R()<.5?.25:.5;const n=h<.5?n0+7:n0;let dir=R()<.5?1:-1;
  const c=[];for(let i=0;i<n;i++){if(R()<.2)dir=-dir;c.push(dir*(dir>0?pick([2,3,3,4]):pick([1,1,2,2])))}
  const r=c.map((_,i)=>[t+i*h,h]);r.at(-1)[1]=pick([.5,1,1.5]);return{r,c,run:1}}
 function grow(o){ // the next idea is a relative of the last one
  let r=o.r.map(x=>[...x]),c=[...o.c];const w=R();
  if(w<.2)c=c.map(x=>-x);
  else if(w<.4&&!r.some(x=>x[2])){const s=r[0][0]>=.5?-.5:.5;r=r.map(([t,d])=>[t+s,d])}
  else if(w<.6&&r.length>4){const n=2+Math.floor(R()*(r.length-3));r=r.slice(0,n);c=c.slice(0,n);r.at(-1)[1]=1.5}
  else if(w<.85){let t=r.at(-1)[0]+.5;t=Math.ceil(t*2)/2;r.at(-1)[1]=Math.max(.25,t-r.at(-1)[0]);for(let i=0;i<3&&t<6.5;i++){r.push([t,.5]);c.push(step());t+=.5}r.at(-1)[1]=1}
  else{const i=1+Math.floor(R()*(c.length-1));if(c.length>1)c[i]=step()}
  return{r,c,run:o.run}}
 // --- cheapest singable path through the changes ---
 function solve(N,lo,hi,from){
  const n=hi-lo+1,co=[],bk=[],mid=(lo+hi)/2,IC=[1.7,.45,.6,.1,.25,.5,2.4,.7,1.3,1.6,2.8,5,1.4];
  N.forEach((o,j)=>{co[j]=[];bk[j]=[];const q=Q[o.c.q],hard=(o.t%1===0&&!o.fast)||o.d>=1||j===N.length-1;
   for(let x=0;x<n;x++){const p=x+lo,pc=mod(p-o.c.r,12),T=q.t.includes(pc),S=q.s.includes(pc);
    let l=R()*.9+.05*Math.abs(p-mid)+(T?0:S?(hard?1.5:.25):hard?7:1.5);if(j===N.length-1&&!T)l+=3;
    let best=1e9,bi=0;
    if(!j)best=.18*Math.abs(p-from)+(p===from?.6:0);
    else for(let y=Math.max(0,x-14);y<Math.min(n,x+15);y++){const k=x-y,a=Math.abs(k),pq=N[j-1].c;let v=(IC[a]??9)+.5*Math.min(8,Math.abs(k-o.iv));
     if(!a&&o.run)v+=4;if(a!==1&&!Q[pq.q].s.includes(mod(y+lo-pq.r,12)))v+=6;
     v+=co[j-1][y];if(v<best){best=v;bi=y}}
    co[j][x]=l+best;bk[j][x]=bi}});
  let x=co.at(-1).indexOf(Math.min(...co.at(-1)));for(let j=N.length-1;j>=0;j--){N[j].p=x+lo;x=bk[j][x]}return N}
 const setFeel=f=>{z.feel=f;z.goal=rnd(...FEEL[f].bpm);z.feelLeft=4+Math.floor(R()*5)};
 return{cut(t){z.end=t},next(mood,shake){
  z.rush=!!shake||(z.rush&&Math.abs(z.goal-z.bpm)>3);
  if(shake){z.idea=null;z.leadLeft=z.keyLeft=0;if(!mood)z.feelLeft=0}
  let turn=false;
  if(mood&&mood!==z.feel){setFeel(mood);turn=true}else if(!mood&&--z.feelLeft<=0){const f=z.feel;setFeel(pick(NEAR[f]));turn=f!==z.feel}
  if(--z.leadLeft<=0){const was=z.lead;do z.lead=pick(Object.keys(SOLO));while(z.lead===was);z.leadLeft=2+Math.floor(R()*4);
   z.comp=z.lead==='piano'||z.lead==='rhodes'?'guitar':R()<.7?'piano':'rhodes'}
  const ch=z.plan;z.plan=harmony();const nx=z.plan[0],all=[...ch,{...nx,t:16,d:4}],F=z.feel,at=t=>all.find(c=>t>=c.t&&t<c.t+c.d)||ch[0];
  const E=[],mel=[],add=(t,d,p,v,i,st)=>E.push({t,d,p,v,i,st});
  const [lo,hi]=SOLO[z.lead];
  // solo: two ideas per phrase, with room to breathe
  for(let h=0;h<2;h++){const w=R();
   z.idea=!z.idea?fresh():w<.52?grow(z.idea):w<.8?run():fresh();
   if(R()<.07)continue;
   const N=z.idea.r.filter(x=>x[0]<7.6).map(([t,d,tr],i)=>{const T=t+h*8;return{t:T,d,tr,iv:i?z.idea.c[i-1]:0,run:z.idea.run,fast:d<.4&&t%.5!==0,c:at(T%1===.5&&d>=1?T+.5:T)}});
   solve(N,lo,hi,Math.min(hi-3,Math.max(lo+3,z.last)));z.last=N.at(-1).p;
   const block=(z.lead==='piano'||z.lead==='guitar'||z.lead==='vibes')&&!z.idea.run&&R()<.3;
   N.forEach((n,i)=>{const e=i===N.length-1,v=(n.t%1===.5&&F!=='bossa'?.74:.64)+(e?.08:0)+(n.d>=1?.05:0)+R()*.08;
    add(n.t,n.d*(e?.95:n.d<=.5?.92:.96),n.p,v,z.lead,n.tr);mel.push({t:n.t,d:n.d,p:n.p,tr:n.tr});
    if(block&&n.d>=.5){let g=n.p-3,c=0;while(c<2&&g>n.p-11){if(Q[n.c.q].t.includes(mod(g-n.c.r,12))){add(n.t,n.d*.9,g,v*.55,z.lead,n.tr);c++;g-=2}g--}}
    else if(n.d>=1&&R()<.22&&'piano vibes guitar rhodes'.includes(z.lead))add(n.t-.09,.09,n.p-1,.3,z.lead,1)});
   const free=8-(N.at(-1).t-h*8+N.at(-1).d);
   if(free>2.4&&R()<.4){const s=(h+1)*8-Math.floor(free*2)/2+.5,A=Array.from({length:3+Math.floor(R()*2)},(_,i)=>({t:s+i*.5,d:.5,iv:step(),run:1,c:at(s+i*.5)}));
    solve(A,64,82,72).forEach(n=>add(n.t,.5,n.p,.4,z.comp))}}
  // comping: rootless voicings, smallest movement between chords
  const voice=c=>{const pcs=Q[c.q].v.map(x=>mod(c.r+x,12));let b,bs=1e9;for(let s=52;s<64;s++)if(pcs.includes(s%12)){const v=pcs.map(q=>s+mod(q-s,12)).sort((a,b)=>a-b),k=z.pv?v.reduce((a,x,i)=>a+Math.abs(x-z.pv[i]),0)+Math.abs(v[1]-61)*.4:Math.abs(v[1]-61);if(k<bs){bs=k;b=v}}return z.pv=b};
  const CP={ballad:[[[0,3.6]],[[0,1.8],[2,1.8]],[[0,2],[2.5,1.2]]],swing:[[[0,.4],[1.5,.5]],[[1.5,.4]],[[.5,.4],[2.5,1]],[[1,.3],[3.5,.8]],[[0,1.2],[2.5,.4]],[[2,.6]]],bossa:[[[0,.8],[1.5,.4],[3,.8]],[[.5,.4],[2,.8],[3.5,.5]],[[0,1.2],[2.5,1]]],up:[[[1.5,.4]],[[0,.4],[2.5,.4]],[[3.5,.6]],[[0,1.5]],[]]}[F];
  for(let b=0;b<4;b++){const pat=pick(CP);let hits=pat.map(x=>[...x]);if(F==='ballad'&&ch.some(c=>c.t===b*4+2)&&hits.length<2)hits=[[0,1.9],[2,1.9]];
   hits.forEach(([t,d])=>{const T=b*4+t,c=at(t===3.5?T+.5:T);voice(c).forEach((p,i)=>add(T+(F==='ballad'?i*.03:0),d,p,(F==='ballad'?.32:.29)+R()*.06,z.comp,F==='ballad'))})}
  if(F==='ballad')ch.forEach(c=>voice(c).forEach(p=>add(c.t,c.d,p,.2,'strings')));
  // bass
  const near=(pc,ref)=>{let b=0,s=99;for(let p=31;p<=53;p++)if(mod(p-pc,12)===0){const k=Math.abs(p-ref)+Math.abs(p-41)*.25;if(k<s){s=k;b=p}}return b};
  ch.forEach((c,i)=>{const n=all[i+1],root=z.bass=near(c.r,z.bass),five=near(mod(c.r+(c.q==='h'||c.q==='o'?6:c.q==='a'?8:7),12),root+4),goal=near(n.r,root);
   if(F==='swing'||F==='up'){for(let b=0;b<c.d;b++){let p=root;if(b){const left=c.d-b;p=left===1?goal+(R()<.6?1:-1)*(R()<.8?1:2):near(mod(c.r+pick(Q[c.q].t.slice(0,3)),12),z.bass+pick([-3,3,4]));if(p===z.bass)p=five===p?root:five}
      z.bass=p;add(c.t+b,.96,p,(b?.6:.68)+R()*.06,'bass');if(R()<.07)add(c.t+b+.5,.3,p,.4,'bass')}}
   else if(F==='ballad'){add(c.t,c.d>2?1.95:1.5,root,.66,'bass');if(c.d>2){add(c.t+2,1.4,five,.56,'bass')}if(R()<.6)add(c.t+c.d-.5,.45,goal+(R()<.5?1:-1),.44,'bass')}
   else for(let b=0;b<c.d;b+=2){const p=b?five:root;add(c.t+b,1.4,p,.66,'bass');add(c.t+b+1.5,.45,b+2>=c.d?goal:p,.5,'bass')}
   if(F!=='swing'&&F!=='up')z.bass=root});
  // drums
  const D=(t,i,v,tr)=>add(t,.2,0,v*(.85+R()*.3),i,tr);
  for(let b=0;b<16;b++){const q=b%4;
   if(F==='swing'||F==='up'){D(b,'ride',q%2?.62:.48);if(q%2&&R()<.88)D(b+.5,'ride',.34);if(q%2)D(b,'hat',.5);if(F==='swing')D(b,'kick',.12);
    if(R()<.16)D(b+.5,'brush',.5);if(R()<.05)D(b+.5,'kick',.4)}
   if(F==='ballad'){D(b,'brush',q%2?.5:.32);if(R()<.35)D(b+.5,'brush',.2);if(q%2)D(b,'hat',.26);if(q===0)D(b,'ride',.2)}
   if(F==='bossa'){D(b,'hat',.3);D(b+.5,'hat',.2);if([0,1.5,3,5,6.5].includes(b%8))D(b,'rim',.5);if([1,6].includes(b%8))D(b+.5,'rim',.5);if(q%2===0)D(b,'kick',.42);else D(b+.5,'kick',.28)}}
  if(turn||R()<.35)[0,1/3,2/3].forEach((x,i)=>D(15+x,'brush',.5+i*.15,1));
  if(turn)D(0,'ride',1);
  // time: tempo and swing glide bar by bar, so one mood melts into the next
  const bars=[];let s=z.end;for(let b=0;b<4;b++){z.bpm+=Math.max(-z.bpm*(z.rush?.3:.07),Math.min(z.bpm*(z.rush?.3:.07),z.goal-z.bpm));const g=F==='bossa'?.5:F==='up'?.59:.64;z.sw+=(g-z.sw)*.5;bars.push([s,60/z.bpm,z.sw]);s+=240/z.bpm}
  const sec=(b,st)=>{const i=Math.max(0,Math.min(3,Math.floor(b/4))),[o,q,sw]=bars[i];let x=b-i*4;if(!st){const f=x-Math.floor(x);x=Math.floor(x)+(f<.5?f*2*sw:sw+(f-.5)*2*(1-sw))}return o+x*q};
  const t0=z.end;z.end=s;z.bar+=4;
  const nm=[2,4,7,9,11].includes(ch.key)?PCS:PCF;
  const lazy=F==='up'?.004:.014;
  return{t0,end:s,bars:bars.map(b=>b[0]),
   events:E.map(e=>{const t=sec(e.t,e.st);return{t:Math.max(0,t+(e.i===z.lead?lazy:0)+(R()-.5)*.01),d:Math.max(.06,sec(e.t+e.d,e.st)-t),p:e.p,v:e.v,i:e.i}}).sort((a,b)=>a.t-b.t),
   mel:mel.map(n=>({t:sec(n.t,n.tr),d:(sec(n.t+n.d,n.tr)-sec(n.t,n.tr))*.94,p:n.p})),
   chords:ch.map(c=>({t:sec(c.t),n:nm[c.r]+Q[c.q].n})),
   info:`${FEEL[F].n}, ${SOLO[z.lead][2].toLowerCase()} solo, ${nm[ch.key]} major, ${Math.round(z.bpm)} bpm`}
 }}}

/* ===== Band: Web Audio synthesis ===== */
function band(ctx,out){
 const R=rng(5),sr=ctx.sampleRate,buf=(len,f,ch=1)=>{const b=ctx.createBuffer(ch,Math.floor(len*sr),sr);for(let c=0;c<ch;c++)f(b.getChannelData(c),c);return b};
 const conv=ctx.createConvolver();
 conv.buffer=buf(2.8,d=>{let y=0;for(let i=0;i<d.length;i++){const t=i/sr,a=.12+.75*Math.exp(-t*2.2);y+=a*((R()*2-1)-y);d[i]=y*Math.exp(-t*2.3)*Math.min(1,t/.012)}},2);
 conv.connect(out);
 const sle=[0,1,2].map(()=>buf(.32,d=>{const fs=Array.from({length:14},()=>[4200+R()*6500,R()*6.3,R()*.035]);
  for(let i=0;i<d.length;i++){const t=i/sr;let s=0;for(const[f,p,o]of fs)if(t>o)s+=Math.sin(6.283*f*t+p)*Math.exp(-(t-o)*22);d[i]=s/14+(R()*2-1)*.12*Math.exp(-t*38)}}));
 const bru=buf(.28,d=>{for(let i=0;i<d.length;i++){const t=i/sr;d[i]=(R()*2-1)*Math.min(1,t/.012)*Math.exp(-t*17)}});
 const ride=buf(1.3,d=>{const fs=Array.from({length:18},()=>[2600+R()*8000,R()*6.3]);for(let i=0;i<d.length;i++){const t=i/sr;let s=0;for(const[f,p]of fs)s+=Math.sin(6.283*f*t+p);d[i]=s/18*(.5*Math.exp(-t*3.2)+.6*Math.exp(-t*30))+(R()*2-1)*.14*Math.exp(-t*60)}}),
  hat=buf(.09,d=>{let y=0;for(let i=0;i<d.length;i++){const x=R()*2-1;d[i]=(x-y)*.5*Math.exp(-i/sr*55);y=x}}),
  rim=buf(.09,d=>{for(let i=0;i<d.length;i++){const t=i/sr;d[i]=(Math.sin(6.283*1720*t)*.6+Math.sin(6.283*830*t)*.5+(R()*2-1)*.2)*Math.exp(-t*75)}}),
  kick=buf(.3,d=>{for(let i=0;i<d.length;i++){const t=i/sr;d[i]=Math.sin(6.283*(52*t+3.2*(1-Math.exp(-t*30))/2))*Math.exp(-t*14)}}),HIT={brush:bru,ride,hat,rim,kick};
 const hz=p=>440*2**((p-69)/12);
 const wave=a=>ctx.createPeriodicWave(new Float32Array(a.length+1),new Float32Array([0,...a]));
 const PW={pluck:wave([1,.5,.32,.18,.1,.07,.04]),piano:wave([1,.42,.22,.16,.07,.05,.03,.02]),flute:wave([1,.22,.09,.03]),organ:wave([1,.7,.25,.45,.05,.12,0,.18]),bass:wave([1,.35,.12,.05]),sax:wave([1,.62,.5,.34,.28,.17,.12,.08,.05]),trumpet:wave([.4,.6,1,.9,.75,.5,.34,.2,.12,.08]),guitar:wave([1,.3,.14,.05,.03])};
 // bell partials: ratio, level, decay
 const BELL={celesta:[[1,1,1.1],[4,.22,.35],[2,.12,.7]],box:[[1,1,1.3],[3.01,.2,.4],[5.9,.12,.15]],glock:[[1,1,1.2],[2.76,.28,.45],[5.4,.1,.18]],vibes:[[1,1,1.9],[4,.2,.5],[10,.03,.08]],rhodes:[[1,1,1.5],[2,.2,.8],[7,.06,.1]],tub:[[.5,.5,4],[1,.8,3.4],[1.19,.3,2.4],[1.5,.35,2],[2,.5,1.8],[2.74,.2,1]]};
 const LV={celesta:.2,box:.2,glock:.12,vibes:.24,tub:.17,pluck:.2,piano:.21,harp:.22,flute:.17,organ:.075,strings:.055,choir:.3,bass:.34,sleigh:.6,brush:.24,rhodes:.2,sax:.24,trumpet:.3,guitar:.3,ride:.34,hat:.24,rim:.14,kick:.5};
 const SEND={celesta:.35,box:.4,glock:.45,vibes:.3,tub:.6,pluck:.22,piano:.2,harp:.4,flute:.4,organ:.45,strings:.5,choir:.6,bass:.05,sleigh:.16,brush:.12,rhodes:.25,sax:.35,trumpet:.4,guitar:.22,ride:.15,hat:.08,rim:.2,kick:.03};
 const PAN={celesta:.25,box:0,glock:.4,vibes:-.15,pluck:-.3,piano:-.25,harp:-.35,flute:.15,strings:-.1,sleigh:.35,brush:-.2,rhodes:-.2,sax:.12,trumpet:.15,guitar:.3,ride:.35,hat:-.3,rim:-.2};
 return function strip(){ // one mixer per song
  const dry=ctx.createGain(),wet=ctx.createGain(),ch={};dry.connect(out);wet.connect(conv);
  const bus=i=>{if(ch[i])return ch[i];const g=ctx.createGain(),p=ctx.createStereoPanner(),s=ctx.createGain();g.gain.value=LV[i];p.pan.value=PAN[i]||0;s.gain.value=SEND[i];
   let inp=g;
   if(i==='choir'){inp=ctx.createGain();[[520,3,1],[980,5,.7],[2600,7,.22]].forEach(([f,q,a])=>{const b=ctx.createBiquadFilter(),ag=ctx.createGain();b.type='bandpass';b.frequency.value=f;b.Q.value=q;ag.gain.value=a;inp.connect(b).connect(ag).connect(g)});
    const lp=ctx.createBiquadFilter(),l=ctx.createGain();lp.frequency.value=420;l.gain.value=.22;inp.connect(lp).connect(l).connect(g)}
   if(i==='strings'){inp=ctx.createBiquadFilter();inp.frequency.value=2100;inp.Q.value=.3;inp.connect(g)}
   g.connect(p);p.connect(dry);p.connect(s).connect(wet);return ch[i]=inp};
  const osc=(w,f,t,e,det=0)=>{const o=ctx.createOscillator();typeof w==='string'?o.type=w:o.setPeriodicWave(w);o.frequency.value=f;o.detune.value=det;o.start(t);o.stop(e);return o};
  function note({p,v,i},t,d){const to=bus(i),f=hz(p);
   if(i==='sleigh'||HIT[i]){const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=HIT[i]||sle[Math.floor(Math.random()*3)];s.playbackRate.value=.96+Math.random()*.08;g.gain.value=v;s.connect(g).connect(to);s.start(t);return}
   if(BELL[i]){for(const[m,a,dc]of BELL[i]){if(f*m>14000)continue;const k=dc*Math.min(1.3,(600/f)**.35),g=ctx.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*a,t+.003);g.gain.setTargetAtTime(0,t+.003,k*.32);osc('sine',f*m,t,t+k*2.2).connect(g).connect(to)}return}
   const g=ctx.createGain(),G=g.gain;G.setValueAtTime(0,t);g.connect(to);
   if(i==='pluck'||i==='piano'||i==='harp'||i==='bass'||i==='guitar'){
    const k={pluck:.16,piano:.5,harp:.55,bass:.6,guitar:.4}[i],hold=i==='harp'?1.6:d,lp=ctx.createBiquadFilter();lp.frequency.setValueAtTime(Math.min(9000,f*(i==='bass'?6:8)),t);lp.frequency.setTargetAtTime(f*(i==='bass'?2.2:1.8),t,.14);
    G.linearRampToValueAtTime(v,t+(i==='bass'?.012:.004));G.setTargetAtTime(0,t+.012,k);G.setTargetAtTime(0,t+Math.max(.05,hold),.07);
    osc(PW[i==='harp'?'pluck':i],f,t,t+hold+.5).connect(lp);lp.connect(g);return}
   const at={sax:.035,trumpet:.025,flute:.05,organ:.025,strings:.16,choir:.12}[i],rl={sax:.045,trumpet:.04,flute:.06,organ:.06,strings:.16,choir:.14}[i],e=t+Math.max(at+.03,d*.95);
   G.linearRampToValueAtTime(v,t+Math.min(at,d*.5));G.setTargetAtTime(v*.85,t+at,.4);G.setTargetAtTime(0,e,rl);
   const solo=i==='flute'||i==='sax'||i==='trumpet',os=solo?[osc(PW[i],f,t,e+.5)]:i==='organ'?[osc(PW.organ,f,t,e+.5),osc('sine',f*2,t,e+.5,3)]:[-8,7].concat(i==='choir'?[1]:[]).map(x=>osc('sawtooth',f,t,e+1,x));
   if(i==='sax'||i==='trumpet'){const o=os[0],lp=ctx.createBiquadFilter();if(i==='trumpet'){lp.type='bandpass';lp.frequency.value=1500;lp.Q.value=.6}else{lp.frequency.setValueAtTime(f*2.5,t);lp.frequency.linearRampToValueAtTime(Math.min(7000,f*5.5),t+.06);lp.frequency.setTargetAtTime(f*3.2,t+.08,.3)}
    o.frequency.setValueAtTime(f*.975,t);o.frequency.exponentialRampToValueAtTime(f,t+.045);o.connect(lp).connect(g)}else os.forEach(o=>o.connect(g));
   if(i!=='organ'&&d>.35){const l=osc('sine',solo?5.3:4.9,t,e+1),a=ctx.createGain();a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(solo?14:9,t+.45);l.connect(a);os.forEach(o=>a.connect(o.detune))}
  }
  return{note,kill(){const n=ctx.currentTime;[dry,wet].forEach(g=>{g.gain.setValueAtTime(g.gain.value,n);g.gain.setTargetAtTime(0,n,.12)});setTimeout(()=>{dry.disconnect();wet.disconnect()},1200)}};
 };
}
return{compose,jazz,band,ST,LET,FEEL};
})();
