
const $=id=>document.getElementById(id);
const SURAT=["Putri,",
"Sebelum tahun ini berakhir, ada sesuatu yg mau aku sampaikan.",
"Terima kasih karena udah mau berusaha memahami aku, bahkan ketika kadang aku sendiri sulit menjelaskan apa yg lagi aku rasain.",
"Kita ga selalu melihat sesuatu dengan cara yg sama. Ada saatnya kita berbeda pendapat, salah paham, atau kesulitan menemukan kata-kata yg tepat.",
"Tapi, satu hal yg sangat amat aku syukuri adalah kita masih mau nyoba.",
"Bagiku, memahami seseorang bukan berarti harus selalu setuju dengannya. Kadang, yg dibutuhkan cuma ruang untuk bercerita, didengarkan, dan dimengerti tanpa buru-buru dihakimi.",
"Aku juga masih belajar. Belajar menyampaikan sesuatu dengan lebih baik, mendengarkan dengan lebih tenang, dan memahami bahwa perasaan seseorang ga selalu bisa dilihat hanya dari satu sudut pandang.",
"Terima kasih sudah menjadi bagian dari proses belajar itu.",
"— Dhika"];
/* fitur lanjutan */
const tenang=matchMedia('(prefers-reduced-motion: reduce)');
const tampil=id=>{const ganti=()=>{document.querySelectorAll('section').forEach(s=>s.classList.toggle('aktif',s.id===id));const s=$(id);s.tabIndex=-1;s.focus({preventScroll:true})};
  document.startViewTransition&&!tenang.matches?document.startViewTransition(ganti):ganti()};
let p=0,i=0,el,jalan=true,jam;
function ketik(){
  if(!jalan)return;
  if(p>=SURAT.length)return selesai();
  if(!el){el=document.createElement('p');$('teks').append(el)}
  el.textContent=SURAT[p].slice(0,++i);$('kertas').scrollTop=$('kertas').scrollHeight;
  if(i>=SURAT[p].length){p++;i=0;el=null;jam=setTimeout(ketik,700)}else jam=setTimeout(ketik,28);
}
function selesai(){$('akhir').style.display='block';$('jeda').hidden=$('semua').hidden=true;$('kertas').scrollTo({top:$('kertas').scrollHeight})}
$('b1').onclick=()=>{tampil('sampul')};
$('b2').onclick=()=>{$('b2').classList.add('buka');$('b2').disabled=true;setTimeout(putar,1700)};
$('jeda').onclick=()=>{jalan=!jalan;$('jeda').textContent=jalan?'Jeda':'Lanjut';clearTimeout(jam);if(jalan)ketik()};
$('semua').onclick=()=>{clearTimeout(jam);jalan=false;$('teks').replaceChildren(...SURAT.map(t=>Object.assign(document.createElement('p'),{textContent:t})));selesai()};
/* separuh tulip */
const x=$('gambar').getContext('2d');
const KIRI=[[240,450],[240,320],[190,305],[155,260],[148,190],[170,95],[208,135],[240,68]];
const garis=s=>{x.beginPath();KIRI.forEach(([a,b],k)=>x[k?'lineTo':'moveTo'](240+(a-240)*s,b));x.stroke()};
const titik=[];for(let k=1;k<KIRI.length;k++)for(let t=0;t<1;t+=.12){const[a,b]=KIRI[k-1],[c,d]=KIRI[k],X=480-(a+(c-a)*t),Y=b+(d-b)*t;if(Math.abs(X-240)>12)titik.push({x:X,y:Y,kena:false})}
x.lineWidth=9;x.lineCap=x.lineJoin='round';x.strokeStyle='#8a2438';garis(1);
x.lineWidth=4;x.setLineDash([2,14]);garis(-1);x.setLineDash([]);x.lineWidth=9;
let lama=null,jadi=false;
const pos=e=>{const r=$('gambar').getBoundingClientRect();return[(e.clientX-r.left)*480/r.width,(e.clientY-r.top)*480/r.height]};
$('gambar').onpointerdown=e=>{lama=pos(e);$('gambar').setPointerCapture(e.pointerId)};
$('gambar').onpointerup=$('gambar').onpointercancel=()=>lama=null;
$('gambar').onpointermove=e=>{
  if(!lama||jadi)return;const b=pos(e);
  x.beginPath();x.moveTo(...lama);x.lineTo(...b);x.stroke();
  for(let t=0;t<=1;t+=.1){const a=lama[0]+(b[0]-lama[0])*t,c=lama[1]+(b[1]-lama[1])*t;titik.forEach(q=>{if(Math.hypot(q.x-a,q.y-c)<28)q.kena=true})}
  lama=b;
  if(titik.filter(q=>q.kena).length>titik.length*.75)mekar();
};
/* tulip seperti di animasi: digambar halus lalu dijadikan mozaik kotak kecil */
function hujan(){
  for(let k=0;k<50;k++){const d=document.createElement('i');d.className='kelopak';d.style.left=Math.random()*100+'vw';d.style.animationDuration=3+Math.random()*4+'s';d.style.animationDelay=Math.random()*2+'s';document.body.append(d);setTimeout(()=>d.remove(),9500)}
}
function mozaik(tujuan){
  const N=80,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d');g.scale(N/480,N/480);
  const isi=(warna,d)=>{g.fillStyle=warna;g.fill(new Path2D(d))};
  isi('#4f7d3c','M232 300H250L246 455H236Z');
  isi('#3f6b32','M238 455C150 420 130 340 140 270C175 340 225 370 238 455Z');
  isi('#5f9148','M242 455C330 425 355 345 345 255C310 340 255 370 242 455Z');
  const lapis=(d,dalam,tepi)=>{const w=g.createRadialGradient(240,290,10,240,200,170);w.addColorStop(0,'#b51f45');w.addColorStop(.55,dalam);w.addColorStop(1,tepi);isi(w,d);g.strokeStyle='#8c1c3a';g.lineWidth=5;g.stroke(new Path2D(d))};
  lapis('M240 320C190 250 190 130 240 68C290 130 290 250 240 320Z','#c93458','#ef8aa0');
  lapis('M240 325C150 320 120 190 170 95C235 140 285 240 240 325Z','#dc4b68','#f7b9c2');
  lapis('M240 325C330 320 360 190 310 95C245 140 195 240 240 325Z','#dc4b68','#f7b9c2');
  lapis('M240 328C185 300 175 205 240 145C305 205 295 300 240 328Z','#e45d77','#fbd0d3');
  const d=g.getImageData(0,0,N,N).data,t=tujuan.getContext('2d'),k=tujuan.width/N;
  t.clearRect(0,0,tujuan.width,tujuan.height);
  for(let y=0;y<N;y++)for(let X=0;X<N;X++){const i=(y*N+X)*4;if(d[i+3]<120)continue;
    const n=((X*7+y*13)%5-2)*7;t.fillStyle=`rgb(${d[i]+n},${d[i+1]+n},${d[i+2]+n})`;t.fillRect(X*k,y*k,k*.9,k*.9)}
}
document.querySelectorAll('.mini').forEach(mozaik);
function mekar(){
  if(jadi)return;$('bantu').hidden=true;
  $('terus').style.display='block';
  jadi=true;x.globalCompositeOperation='source-over';
  $('gambar').animate([{opacity:1},{opacity:0},{opacity:1}],{duration:900});
  setTimeout(()=>mozaik($('gambar')),450);
  $('ket').textContent='Sekarang tulipnya utuh, karena ada kamu.';
  hujan();
}
const buka=html=>{$('isipop').innerHTML=html;$('pop').showModal()};
[1,3,2,4,5].forEach(k=>{const b=document.createElement('button'),g=new Image();b.innerHTML='<i>♡</i>';b.setAttribute('aria-label','Foto '+k);
  g.alt='Foto '+k;g.onload=()=>b.querySelector('i').replaceWith(g);g.src=`assets/images/0${k}.jpg`;
  b.onclick=()=>{if(g.naturalWidth)buka(`<img src="${g.src}" alt="Foto ${k}">`)};$('foto').append(b)});
$('terus').onclick=()=>tampil('lanjut');
$('bantu').onclick=mekar;
$('pop').onclick=e=>{if(e.target===$('pop'))$('pop').close()};
$('rahasia').onclick=()=>buka('<p>Semoga di antara banyak hal yg berubah, kita tetap menemukan alasan untuk saling memahami.</p>');
/* musik kotak lagu, dibuat langsung oleh browser */
let ac,ulang,n=0;const NADA=[523,659,784,880,784,659,587,698,880,1047,880,698];
function not_(){const o=ac.createOscillator(),v=ac.createGain(),t=ac.currentTime;o.type='sine';o.frequency.value=NADA[n++%NADA.length];
  v.gain.setValueAtTime(.09,t);v.gain.exponentialRampToValueAtTime(.001,t+1.6);o.connect(v).connect(ac.destination);o.start(t);o.stop(t+1.7)}
const lagu=new Audio('assets/music/lagu.mp3');lagu.loop=true;let pakaiBerkas=true,main=false;
const kotak=hidup=>{clearInterval(ulang);ulang=null;if(hidup){ac=ac||new AudioContext();ac.resume();not_();ulang=setInterval(not_,520)}};
const setel=hidup=>{main=hidup;if(pakaiBerkas){hidup?lagu.play().catch(()=>{pakaiBerkas=false;kotak(main)}):lagu.pause()}else kotak(hidup);
  $('musik').setAttribute('aria-pressed',hidup);$('musik').textContent=hidup?'❚❚ Musik':'♪ Musik'};
$('musik').onclick=()=>setel(!main);
document.addEventListener('visibilitychange',()=>{if(main&&document.hidden)setel(false)});
/* hitung mundur mengikuti jam perangkat */
let meledak=false;
function waktu(){const d=Math.ceil((new Date(2027,0,1)-Date.now())/1000);
  if(d>0){$('hitung').textContent=[d/3600,d%3600/60,d%60].map(v=>String(v|0).padStart(2,'0')).join(':');return}
  $('satuan').hidden=true;$('hitung').textContent='Sudah 2027. Selamat tahun baru!';
  if(!meledak&&$('lanjut').classList.contains('aktif')){meledak=true;hujan();pesta()}}
waktu();setInterval(waktu,1000);
$('ulang').onclick=()=>location.reload();
/* buket mekar dengan teks yg berganti */
const KATA=[[0,'Sebentar, my love…'],[2.2,'aku mau kasih kamu sesuatu.'],[5,'Bunga yg nggak akan layu,'],[8,'mekar cuma buat kamu.'],[11.5,'Selamat datang, 2027.'],[13.5,'Petik satu tulipnya.']];
function putar(){tampil('buket');const f=$('film');
  const siap=()=>$('baca').style.display='block';
  setTimeout(siap,12000);
  f.ontimeupdate=()=>{const k=KATA.filter(a=>a[0]<=f.currentTime).pop();if(k&&$('kata').textContent!==k[1])$('kata').textContent=k[1];if(f.currentTime>9)siap()};
  f.onerror=()=>{$('kata').textContent='Buketnya belum bisa diputar.';siap()};
  f.play().catch(()=>{$('kata').textContent='Sentuh layar untuk memutar.';$('buket').onclick=()=>f.play()})}
$('baca').onclick=()=>{$('film').pause();tampil('surat');ketik()};
/* bagian muncul saat digulir */
const amati=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('lihat')}),{threshold:.15});
document.querySelectorAll('.bab').forEach(b=>amati.observe(b));
/* sentuh di mana saja: tumbuh tulip */
$('lanjut').addEventListener('click',e=>{if(e.target.closest('button,textarea,nav,a')||!e.clientX)return;
  const c=document.createElement('canvas');c.className='mekar';c.width=c.height=200;mozaik(c);c.style.left=e.clientX+'px';c.style.top=e.clientY+'px';document.body.append(c);setTimeout(()=>c.remove(),1800)});
/* kelopak pelan di latar */
setInterval(()=>{if(document.hidden||$('buket').classList.contains('aktif'))return;const d=document.createElement('i');d.className='kelopak';d.style.left=Math.random()*100+'vw';d.style.opacity=.55;d.style.animationDuration=7+Math.random()*5+'s';document.body.append(d);setTimeout(()=>d.remove(),12000)},900);
/* navigasi, kembali ke atas, bintang */
const L=$('lanjut');
L.addEventListener('scroll',()=>{$('nav').classList.toggle('padat',L.scrollTop>40);$('atas').hidden=L.scrollTop<600});
$('atas').onclick=()=>L.scrollTo({top:0});
$('nav').onclick=e=>{const a=e.target.closest('a');if(a){e.preventDefault();$(a.hash.slice(1)).scrollIntoView()}};
for(let k=0;k<30;k++){const b=document.createElement('i');b.className='bintang';b.style.cssText=`left:${Math.random()*100}vw;top:${Math.random()*100}vh;animation-delay:${Math.random()*5}s`;document.body.prepend(b)}

/* interaktif */
$('b1').onclick=()=>{$('b1').disabled=true;setel(true);$('kado').classList.add('lepas');hujan();setTimeout(()=>tampil('sampul'),tenang.matches?0:900)};
/* tahan segel */
const bukaAmplop=$('b2').onclick,segel=document.querySelector('.segel');let awal=0;
const lepas=()=>{awal=0;$('b2').classList.remove('tahan');segel.style.setProperty('--t','0%')};
function isiSegel(w){if(!awal)return;const n=Math.min((w-awal)/800,1);segel.style.setProperty('--t',n*100+'%');
  if(n<1)return requestAnimationFrame(isiSegel);lepas();navigator.vibrate&&navigator.vibrate(60);bukaAmplop()}
$('b2').onclick=e=>{if(e.detail===0)bukaAmplop()};
$('b2').onpointerdown=()=>{if($('b2').classList.contains('buka'))return;awal=performance.now();$('b2').classList.add('tahan');requestAnimationFrame(isiSegel)};
$('b2').onpointerup=$('b2').onpointerleave=$('b2').onpointercancel=lepas;
$('b2').oncontextmenu=e=>e.preventDefault();
/* kartu terima kasih bisa dibalik */
document.querySelectorAll('div.terima').forEach(k=>{const n=k.querySelector('small').textContent,j=k.querySelector('b').textContent,isi=k.lastChild.textContent;
  const b=document.createElement('button');b.className='terima';b.setAttribute('aria-pressed','false');
  b.innerHTML=`<span class="sisi depan"><small>${n}</small><b>${j}</b><small>ketuk untuk membalik</small></span><span class="sisi belakang" aria-hidden="true">${isi}</span>`;
  b.onclick=()=>{const v=b.classList.toggle('balik');b.setAttribute('aria-pressed',v);b.children[0].setAttribute('aria-hidden',v);b.children[1].setAttribute('aria-hidden',!v)};k.replaceWith(b)});
/* miring mengikuti sentuhan */
document.querySelectorAll('.foto button,blockquote').forEach(el=>{el.onpointermove=e=>{if(tenang.matches)return;const r=el.getBoundingClientRect();
  el.style.transform=`perspective(600px) rotateY(${((e.clientX-r.left)/r.width-.5)*18}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*18}deg) scale(1.04)`};
  el.onpointerleave=el.onpointercancel=()=>el.style.transform=''});
/* kutipan: kata muncul bergiliran, ketuk untuk memutar ulang */
const q=document.querySelector('blockquote');
q.innerHTML='<i class="dua-cahaya" aria-hidden="true"></i>'+q.textContent.trim().split(' ').map((w,k)=>`<span class="${k>=11&&k!==14?'emas':''}" style="--d:${k*.22}s">${w}</span>`).join(' ')+'<svg viewBox="0 0 200 20" aria-hidden="true"><path pathLength="1" d="M5 12C50 2 90 20 130 9S180 6 195 11"/></svg>';
q.onclick=()=>{q.classList.add('ulang');void q.offsetWidth;q.classList.remove('ulang')};
L.addEventListener('scroll',()=>$('nav').style.setProperty('--p',L.scrollTop/(L.scrollHeight-L.clientHeight)));
/* kembang api */
const C=document.createElement('canvas');C.id='langit';document.body.append(C);const g=C.getContext('2d');let serpih=[];
function ledak(px,py){if(tenang.matches)return;if(!serpih.length){C.width=innerWidth;C.height=innerHeight;requestAnimationFrame(gambarApi)}
  const warna=['#f0d9a8','#f08ba3','#fbf8f1','#a9c49a'][Math.random()*4|0];
  for(let k=0;k<60;k++){const s=Math.random()*6.283,v=1+Math.random()*4;serpih.push({x:px,y:py,vx:Math.cos(s)*v,vy:Math.sin(s)*v,u:1,warna})}}
function gambarApi(){g.clearRect(0,0,C.width,C.height);serpih=serpih.filter(a=>a.u>0);
  serpih.forEach(a=>{a.x+=a.vx;a.y+=a.vy;a.vy+=.05;a.vx*=.98;a.u-=.014;g.globalAlpha=Math.max(a.u,0);g.fillStyle=a.warna;g.fillRect(a.x,a.y,3,3)});
  if(serpih.length)requestAnimationFrame(gambarApi)}
const pesta=()=>{for(let k=0;k<6;k++)setTimeout(()=>ledak(innerWidth*(.15+Math.random()*.7),innerHeight*(.15+Math.random()*.4)),k*350)};
$('api').onclick=pesta;$('rahasia').addEventListener('click',pesta);
/* draf harapan tersimpan di browser ini */
try{$('balas').value=localStorage.getItem('harapan')||''}catch(e){}
$('balas').oninput=()=>{$('status').textContent='';try{localStorage.setItem('harapan',$('balas').value)}catch(e){}};
/* lampion harapan */
$('lampion').onclick=()=>{const t=$('balas').value.trim();if(!t){$('status').textContent='Tulis harapanmu dulu.';$('balas').focus();return}
  const l=document.createElement('div');l.className='lampion';l.textContent=t.slice(0,80);document.body.append(l);setTimeout(()=>l.remove(),6200);$('status').textContent='Harapanmu sudah terbang.'};

/* tulip dipetik: semua gambar dirender dari kode buket, jadi tangkainya utuh dan buket tidak berlubang */
const PESAN=['Terima kasih karena sudah mau berusaha memahami aku.','Satu hal yg sangat kusyukuri adalah kita masih mau mencoba.','Semoga kita ga berhenti mencoba.','Terima kasih sudah menjadi bagian dari tahun ini.','Semoga di antara banyak hal yg berubah, kita tetap menemukan alasan untuk saling memahami.','yg ini buat kamu simpan, ya.'];
const RENDER={"box":[103,158,575,687],"t":[{"x":238,"y":205,"kotak":[210,144,367,834],"luas":2870},{"x":273,"y":274,"kotak":[233,216,367,834],"luas":9032},{"x":479,"y":450,"kotak":[353,342,567,834],"luas":15925},{"x":303,"y":377,"kotak":[263,312,394,834],"luas":10947},{"x":153,"y":310,"kotak":[113,282,367,834],"luas":2274},{"x":371,"y":504,"kotak":[300,414,437,834],"luas":14859}]};
let diambil=0,sibuk=false,petikan=0;
const lapis=new Image();lapis.id='sisa';lapis.alt='';lapis.hidden=true;$('buket').insertBefore(lapis,$('kata'));
const gambar=m=>`assets/petik/b${m}.webp`,gudang=[];
const skala=()=>{const r=$('buket').getBoundingClientRect(),s=Math.min(r.width/720,r.height/1280);return{r,s,ox:(r.width-720*s)/2,oy:(r.height-1280*s)/2}};
const tombolTulip=RENDER.t.map((t,k)=>{const b=document.createElement('button');b.className='titik';b.hidden=true;b.setAttribute('aria-label','Petik tulip '+(k+1));$('buket').append(b);return b});
function letakkan(){const{s,ox,oy}=skala(),[x0,y0,x1,y1]=RENDER.box;
  Object.assign(lapis.style,{left:ox+x0*s+'px',top:oy+y0*s+'px',width:(x1-x0)*s+'px',height:(y1-y0)*s+'px'});
  tombolTulip.forEach((b,k)=>{const t=RENDER.t[k],d=Math.max(100*s,40);Object.assign(b.style,{left:ox+t.x*s-d/2+'px',top:oy+t.y*s-d/2+'px',width:d+'px',height:d+'px'})})}
addEventListener('resize',letakkan);
$('film').addEventListener('play',()=>{if(!gudang.length)for(let m=0;m<64;m++){const g=new Image();g.src=gambar(m);gudang.push(g)}},{once:true});
$('film').addEventListener('ended',()=>{const g=new Image();g.onload=()=>{lapis.src=g.src;letakkan();lapis.hidden=false;tombolTulip.forEach((b,k)=>b.hidden=!!(diambil>>k&1))};g.src=gambar(diambil)});
tombolTulip.forEach((b,k)=>{let el=null,dx=0,dy=0;
  const ambil=e=>{if(sibuk)return;sibuk=true;const t=RENDER.t[k],[x0,y0,x1,y1]=t.kotak,{r,s,ox,oy}=skala();
    el=new Image();el.src=`assets/petik/t${k}.webp`;el.alt='';el.className='dipetik';
    Object.assign(el.style,{left:r.left+ox+x0*s+'px',top:r.top+oy+y0*s+'px',width:(x1-x0)*s+'px',height:(y1-y0)*s+'px'});document.body.append(el);
    dx=e?e.clientX:0;dy=e?e.clientY:0;diambil|=1<<k;lapis.src=gambar(diambil);b.hidden=true;navigator.vibrate&&navigator.vibrate(30)};
  const lepas=()=>{if(!el)return;const c=el;el=null;const r=c.getBoundingClientRect(),z=Math.min(innerHeight*.8/r.height,innerWidth*.8/r.width);
    c.animate([{transform:c.style.transform||'none'},{transform:`translate(${innerWidth/2-r.left-r.width/2+(parseFloat(c.dataset.x)||0)}px,${innerHeight/2-r.top-r.height/2+(parseFloat(c.dataset.y)||0)}px) scale(${z})`}],{duration:tenang.matches?1:900,easing:'ease-in-out',fill:'forwards'}).onfinish=()=>{
      hujan();setTimeout(()=>{c.remove();buka(`<p>${PESAN[petikan++%PESAN.length]}</p>`);sibuk=false},tenang.matches?0:1100)}};
  b.onpointerdown=e=>{ambil(e);if(el)b.releasePointerCapture(e.pointerId)};
  addEventListener('pointermove',e=>{if(el){el.dataset.x=e.clientX-dx;el.dataset.y=e.clientY-dy;el.style.transform=`translate(${el.dataset.x}px,${el.dataset.y}px)`}});
  addEventListener('pointerup',lepas);addEventListener('pointercancel',lepas);
  b.onclick=e=>{if(e.detail===0){ambil();lepas()}}});

/* tulip pembuka: huruf-huruf berkumpul membentuk bunga */
(()=>{const C=$('aksara'),g=C.getContext('2d'),bentuk=document.createElement('canvas');bentuk.width=50;bentuk.height=60;
  const b=bentuk.getContext('2d'),isi=(w,d)=>{b.fillStyle=w;b.fill(new Path2D(d))};
  isi('#6f9c4f','M23.5 34H26.5L26 60H24Z');isi('#4f7d3c','M25 59C10 55 6 43 8 33C13 44 22 48 25 59Z');isi('#7aa85a','M25 59C40 55 45 42 42 32C37 44 28 48 25 59Z');
  isi('#f2a0b2','M25 36C9 35 7 16 14 4C21 10 30 22 25 36Z');isi('#f2a0b2','M25 36C41 35 43 16 36 4C29 10 20 22 25 36Z');isi('#d63f62','M25 36C16 27 16 10 25 1C34 10 34 27 25 36Z');
  const d=b.getImageData(0,0,50,60).data,H='mylove2027♡',titik=[];
  for(let y=0;y<60;y++)for(let x=0;x<50;x++){const i=(y*50+x)*4;if(d[i+3]>150)titik.push({x:x*12+6,y:y*12+6,sx:Math.random()*600,sy:Math.random()*720,t:Math.random()*.7,h:H[(x+y*3)%H.length],w:`rgb(${d[i]},${d[i+1]},${d[i+2]})`})}
  g.font='bold 15px monospace';g.textAlign='center';g.textBaseline='middle';
  let awal;function gambarAksara(now){awal=awal||now;const s=(now-awal)/1000;g.clearRect(0,0,600,720);
    if($('kado').classList.contains('aktif')){for(const p of titik){const n=tenang.matches?1:Math.min(Math.max((s-p.t)/1.6,0),1),e=1-(1-n)**3,goy=n===1&&!tenang.matches?Math.sin(s*1.4+p.y/90)*3*(1-p.y/720):0;
      g.globalAlpha=.25+.75*e;g.fillStyle=p.w;g.fillText(p.h,p.sx+(p.x-p.sx)*e+goy,p.sy+(p.y-p.sy)*e)}
      requestAnimationFrame(gambarAksara)}}
  requestAnimationFrame(gambarAksara)})();
