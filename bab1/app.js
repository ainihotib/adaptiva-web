'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const AS=p=>(window.ASSETS&&ASSETS[p])||'assets/'+p, IMG=n=>AS('img/'+n+(n==='warnai'?'.png':'.webp'));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS={g(k,d){try{return JSON.parse(localStorage.getItem('paq2b1_'+k))??d}catch(e){return d}},s(k,v){try{localStorage.setItem('paq2b1_'+k,JSON.stringify(v))}catch(e){}}};
const acak=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
/* ---------- suara ---------- */
const au=new Audio();let auBtn=null,AC=null,bisu=false; /* senyap hanya berlaku sampai halaman dibuka lagi */
try{localStorage.removeItem('paq2b1_bisu')}catch(e){}
const usai=()=>{tandai(null);const f=au._f;au._f=null;f&&f()};au.onended=usai;
const konteks=()=>AC=AC||new (window.AudioContext||webkitAudioContext)();
/* Web Audio: suara didekode di memori, tanpa pemutar media bawaan. Dipakai untuk berkas offline (penting di Android) dan sebagai cadangan. */
let wa=null;
function henti(){au.pause();if(wa){const w=wa;wa=null;w.onended=null;try{w.stop()}catch(e){}}}
const sedang=()=>!!wa||(!au.paused&&au.readyState>2);
const isiData=u=>{const b=atob(u.slice(u.indexOf(',')+1)),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a.buffer};
async function lewatWA(isi,n){const c=konteks();
 if(c.state!=='running'){const j=c.resume();if(navigator.userActivation&&!navigator.userActivation.hasBeenActive){j.catch(()=>{});throw new DOMException('belum disentuh','NotAllowedError')}await Promise.race([j,new Promise(r=>setTimeout(r,2000))]);if(c.state!=='running')throw new DOMException('tertahan','NotAllowedError')}
 const d=await new Promise((y,t)=>{const j=c.decodeAudioData(isi,y,t);j&&j.catch(t)});if(n!==au._n)return;
 const w=c.createBufferSource();w.buffer=d;w.connect(c.destination);w.onended=()=>{if(wa===w){wa=null;usai()}};wa=w;w.start()}
function tandai(b){if(auBtn){auBtn.innerHTML=auBtn._h}auBtn=b;if(b){b._h=b.innerHTML;b.innerHTML='⏸️ Berhenti'}}
function putar(p,b,sesudah){if(b&&auBtn===b&&sedang()){stopSuara();return Promise.resolve()}tandai(null);henti();au.muted=false;au.volume=1;au._f=sesudah||null;const u=AS('audio/'+p+'.mp3'),n=au._n=(au._n||0)+1,off=u.startsWith('data:');if(b){if(bisu)suara(true);tandai(b)}
 const biasa=()=>{au.src=u;return au.play()},gagal=e=>{if(n===au._n)gagalSuara(b,e);throw e};
 if(off)return lewatWA(isiData(u),n).catch(e=>{if(n!==au._n)return;if(e.name==='NotAllowedError')throw e;return biasa()}).catch(gagal);
 return biasa().catch(e=>{if(e.name==='AbortError'||n!==au._n)return;if(e.name==='NotAllowedError')throw e;
  /* berkas di simpanan peramban rusak atau jaringan putus: ambil langsung dari situs */
  return fetch(u+'?ulang='+Date.now(),{cache:'reload'}).then(r=>{if(!r.ok)throw Error('http '+r.status);return r.arrayBuffer()}).then(x=>{if(n===au._n)return lewatWA(x,n)})}).catch(gagal)}
function gagalSuara(b,e){tandai(null);if(!b)return;$('#gs')?.remove();const d=document.createElement('div');d.id='gs';d.setAttribute('role','alert');d.textContent=e.name==='NotAllowedError'?'Ketuk tombol suara sekali lagi, ya.':window.ASSETS?'Suara belum bisa diputar. Buka berkas ini dengan Google Chrome.':'Suara belum bisa dimuat. Periksa internet, lalu coba lagi.';document.body.append(d);setTimeout(()=>d.remove(),4000)}
function suara(nyala){bisu=!nyala;atas()}
function stopSuara(){au._n=(au._n||0)+1;henti();au._f=null;tandai(null)}
const ucap=(p,f)=>{if(bisu){f&&f();return}putar('n/'+p,null,f).catch(()=>{})};
function nada(fs,d=.12,t='triangle',v=.16){if(bisu)return;try{konteks();if(AC.state!=='running')AC.resume();fs.forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain(),s=AC.currentTime+i*d;o.type=t;o.frequency.value=f;g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+d*1.7);o.connect(g).connect(AC.destination);o.start(s);o.stop(s+d*1.8)})}catch(e){}}
const SFX={ok:()=>nada([523,659,784,1047]),no:()=>nada([311,233],.17,'sine'),tik:()=>nada([660],.05,'sine',.09),pop:()=>nada([900,300],.05,'square',.07),menang:()=>nada([523,659,784,1047,784,1047,1319],.13),dadu:()=>nada([300,420,360,480,400],.06,'square',.05)};
/* ---------- lafaz ---------- */
const polos=t=>t.replace(/[{}]/g,''),warna=t=>esc(t).replace(/\{/g,'<b>').replace(/\}/g,'</b>');
const sumber=id=>{const q=QINFO[id];if(!q)return'';const[s,a]=q.ref.split(':');return(q.mirip?'Kata serupa: ':'')+'QS '+SURAH[s]+': '+a};
const btnDgr=(id,cls='')=>`<button class="btn s b ${cls}" data-q="${id}">🔊 Dengarkan ayat</button>`;
function kartuL(id,o={}){const[t,j,l]=L[id];return`<div class="lz ${j[0]} ${o.main?'main':''}"><div class="ar">${warna(t)}</div>${o.lat===false?'':`<div class="lat" ${o.sembunyi?'hidden':''}>${esc(l)}</div>`}<div class="sr">${sumber(id)}</div>${btnDgr(id)}<div class="ar fr" data-fr="${id}" hidden></div></div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(b){e.stopPropagation();const id=b.dataset.q;putar('q/'+id,b).catch(()=>{});const f=b.parentElement&&$('[data-fr]',b.parentElement);if(f&&QINFO[id]){f.textContent=QINFO[id].frag;f.hidden=false}return}
 const n=e.target.closest('[data-n]');if(n){putar('n/'+n.dataset.n,n).catch(()=>{})}
 const z=e.target.closest('[data-zoom]');if(z){const d=document.createElement('div');d.className='zoom';d.innerHTML=`<img alt="" src="${IMG(z.dataset.zoom)}">`;d.onclick=()=>d.remove();document.body.append(d)}});
const btnN=(n,t='Bacakan')=>`<button class="btn s p" data-n="${n}">🔈 ${t}</button>`;
function teks(s){return esc(s).replace(/\{ay:(\w+):([^}]+)\}/g,(m,id,t)=>`<span class="ayat"><span class="ar">${t}</span>${btnDgr(id)} <span class="kecil">${sumber(id)}</span></span>`)
 .replace(/\{(\w+)\}/g,(m,id)=>`<span class="chip"><span class="ar">${polos(L[id][0])}</span><button class="btn s b" data-q="${id}" aria-label="Dengarkan">🔊</button></span>`).replace(/[\u0600-\u06ff][\u0600-\u06ff\s]*[\u0600-\u06ff]/g,m=>`<span class="ar" style="font-size:1.35em">${m}</span>`).replace(/(<span class="ar">)<span class="ar" style="font-size:1.35em">([^<]*)<\/span>/g,'$1$2')}
/* ---------- akun & data ---------- */
const API='https://zlpqwctqrkvrrsixajjt.supabase.co/rest/v1/rpc/',KEY='sb_publishable_LpbqyrFMnLwKsxYj0_DQQg_9I5lpFVa';
async function rpc(f,b){const c=new AbortController(),t=setTimeout(()=>c.abort(),9000);try{const r=await fetch(API+f,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify(b),signal:c.signal});if(!r.ok)throw Error('http '+r.status);return await r.json()}finally{clearTimeout(t)}}
const KOSONG=()=>({v:1,game:{},form:{a:{}},sum:{a:{}},cek:{},ref:{},baca:{},tab:'mulai',t:0});
let U=null,S=KOSONG(),simpanT=null;
const kunciU=(n,k,s)=>[n.trim().replace(/\s+/g,' '),k.trim().toUpperCase(),s.trim().replace(/\s+/g,' ')].join('|').toLowerCase();
function gabung(a,b){a={...KOSONG(),...a};b={...KOSONG(),...b};const[lama,baru]=(a.t||0)<(b.t||0)?[a,b]:[b,a],r={...lama,...baru};
 r.game={};for(const k of new Set([...Object.keys(a.game),...Object.keys(b.game)])){r.game[k]={};for(const l of[1,2,3]){const m=Math.max(a.game[k]?.[l]??-1,b.game[k]?.[l]??-1);if(m>=0)r.game[k][l]=m}}
 for(const k of['cek','baca','ref'])r[k]={...lama[k],...baru[k]};
 for(const k of['form','sum']){r[k]=a[k].ok&&!b[k].ok?a[k]:b[k].ok&&!a[k].ok?b[k]:a[k].ok?(a[k].w<=b[k].w?a[k]:b[k]):{...lama[k],...baru[k],a:{...lama[k].a,...baru[k].a}}}return r}
function simpan(){S.t=Math.max(Date.now(),(S.t||0)+1);if(U){U.data=S;U.tunda=1; /* dilepas setelah nilai terkirim */const a=LS.g('murid',{});a[U.kunci]=U;LS.s('murid',a);clearTimeout(simpanT);simpanT=setTimeout(kirim,1200)}atas()}
/* Simpan ke rekap guru. Bila perangkat lain sudah menyimpan lebih dulu, datanya digabung dulu. */
async function setor(u){const r=await rpc('paq2_masuk',{p_nama:u.nama,p_kelas:u.kelas,p_sekolah:u.sekolah,p_pin:null});if(!r.ok)return false;u.token=r.token;if((r.data.t||0)!==(u.dasar||0))terima(u,r.data);
 const t=u.data.t||0,h=await rpc('paq2_simpan',{p_token:u.token,p_data:u.data});if(!h.ok)return false;u.dasar=t;if((u.data.t||0)===t){delete u.tunda;delete u.pinT;delete u.ph}return true}
function terima(u,d){u.dasar=d.t||0;const g=gabung(u.data,d);g.t=Math.max(Date.now(),u.dasar+1);u.data=g;if(u===U)S=g}
let sdgKirim=false,ulangi=false;
async function kirim(){if(!U)return;if(sdgKirim){ulangi=true;return}sdgKirim=true;const u=U;let ok;try{ok=await setor(u);status(ok?'☁️':'⚠️')}catch(e){status('📴')}
 const a=LS.g('murid',{});a[u.kunci]=u;LS.s('murid',a);sdgKirim=false;if(ulangi){ulangi=false;ok!==undefined&&kirim()}}
let stIkon='';function status(i){stIkon=i;const e=$('#stat');if(e){e.textContent=i;e.title={'☁️':'Tersimpan di rekap guru','📴':'Tersimpan di perangkat ini. Akan dikirim saat ada internet.','⚠️':'Belum terkirim ke rekap. Silakan masuk ulang.'}[i]||''}}
addEventListener('online',()=>{kirim();kirimTertunda()});
async function kirimTertunda(){const a=LS.g('murid',{});for(const k in a){const u=a[k];if((U&&u.kunci===U.kunci)||!(u.tunda||u.pinT))continue;try{await setor(u);const z=LS.g('murid',{});z[k]=u;LS.s('murid',z)}catch(e){return}}}
async function masuk(nama,kelas,sekolah){const k=kunciU(nama,kelas,sekolah),semua=LS.g('murid',{}),lok=semua[k];let r=null;
 try{r=await rpc('paq2_masuk',{p_nama:nama,p_kelas:kelas,p_sekolah:sekolah,p_pin:null})}catch(e){}
 if(r&&!r.ok)return{isian:'Periksa lagi nama dan kelasmu.',penuh:'Daftar murid sudah penuh. Beri tahu guru.',ulang:'Coba tekan Masuk sekali lagi.'}[r.sebab]||'Belum berhasil masuk.';
 U={kunci:k,nama:nama.trim().replace(/\s+/g,' '),kelas:kelas.trim().toUpperCase(),sekolah:sekolah.trim(),token:r?r.token:lok?.token||null,dasar:r?r.data.t||0:lok?.dasar||0};
 S=gabung(lok?lok.data:KOSONG(),r?r.data:KOSONG());const lama=S.t>0;if(S.t<=U.dasar)S.t=U.dasar;LS.s('akhir',{nama:U.nama,kelas:U.kelas,sekolah:U.sekolah});status(r?'☁️':'📴');
 $('#sampul').hidden=true;$('#app').hidden=false;stopSuara();simpan();buka(S.tab||'mulai');ucap(lama?'lanjut':'baru');return''}
/* ---------- nilai ---------- */
const bin=s=>s>=100?3:s>=80?2:s>=60?1:0;
const binGame=d=>Object.values(d.game||{}).reduce((a,g)=>a+Object.values(g).reduce((x,y)=>x+bin(y),0),0);
const bintang=d=>binGame(d)+Object.keys(d.baca||{}).length+(d.form?.ok?Math.round(d.form.n/20):0)+(d.sum?.ok?Math.round(d.sum.n/10):0)+(d.ref?.ok?1:0);
const nGame=d=>{const v=Object.values(d.game||{}).map(g=>Math.max(...Object.values(g)));return v.length?Math.round(v.reduce((a,b)=>a+b)/v.length):null};
const nSum=(d,eg)=>d.sum?.ok?(eg==null?d.sum.n:d.sum.obj+Number(eg)):null;
const siapSer=()=>S.form.ok&&S.sum.ok&&S.ref.ok&&Object.keys(S.game).length>=3;
/* ---------- sampul ---------- */
function sampul(){const p=LS.g('sampul',1),a=LS.g('akhir',{}),kl=['2A','2B','2C','2D','2E','2F','2G','2H'];
 $('#sampul').innerHTML=`<div class="buku ${p===2?'dua':''}"><img class="oa" src="${IMG('ombak_atas')}" alt=""><div class="lg">SD Islam Al Azhar</div><h1>Pendidikan Al-Qur’an</h1><div class="kl">Kelas 2</div>
 ${p===2?`<div class="duo"><img src="${IMG('putra2')}" alt="Murid putra membaca Al-Qur’an"><img src="${IMG('putri2')}" alt="Murid putri membaca Al-Qur’an"></div>`:`<img class="gb" src="${IMG('hero')}" alt="Murid putra dan putri membaca Al-Qur’an">`}
 <div class="jd">Bab 1<br>Membaca Alif Lam, Wawu, dan Ya</div><img class="ob" src="${IMG('ombak_bawah')}" alt=""></div>
 <div><div class="pilihsampul" role="group" aria-label="Pilih sampul"><button data-s="1" aria-pressed="${p===1}">📘 Sampul 1</button><button data-s="2" aria-pressed="${p===2}">📗 Sampul 2</button></div>
 <form class="masuk"><h1>Selamat Datang! 🌟</h1><button type="button" class="btn k" id="samb" style="width:100%">🔊 Dengar sambutan</button>
 <label for="fn">Nama lengkap</label><input id="fn" list="dn" autocomplete="off" maxlength="60" required value="${esc(a.nama)}"><datalist id="dn">${[...new Set(Object.values(LS.g('murid',{})).map(u=>u.nama))].map(n=>`<option value="${esc(n)}">`).join('')}</datalist>
 <label for="fk">Kelas</label><select id="fk">${kl.map(k=>`<option ${a.kelas===k?'selected':''}>${k}</option>`).join('')}</select>
 <label for="fs">Sekolah</label><input id="fs" maxlength="80" value="${esc(a.sekolah??'SD Islam Al Azhar')}">
 <p class="pesan" role="alert"></p><button class="btn" style="width:100%">▶️ Mulai belajar</button>
 <p class="kecil">Tulis nama lengkap dan kelas yang sama setiap kali masuk, agar belajarmu berlanjut.</p></form></div>`;
 $$('[data-s]').forEach(b=>b.onclick=()=>{const v={fn:$('#fn').value,fk:$('#fk').value,fs:$('#fs').value};LS.s('sampul',+b.dataset.s);stopSuara();sampul();for(const k in v)$('#'+k).value=v[k]});
 $('#samb').onclick=e=>{sudahSamb=true;e.currentTarget.classList.remove('denyut');putar('sambutan',e.currentTarget).catch(()=>{})};
 $('.masuk').onsubmit=async e=>{e.preventDefault();const m=$('.pesan'),b=$('.masuk .btn:not(#samb)');if($('#fn').value.trim().length<2){m.textContent='Tulis nama lengkapmu dulu.';return}
  b.disabled=true;m.textContent='Sebentar ya …';const r=await masuk($('#fn').value,$('#fk').value,$('#fs').value);b.disabled=false;m.textContent=r}}
let sudahSamb=false;
function cobaSambutan(){putar('sambutan',$('#samb')).then(()=>sudahSamb=true).catch(()=>{$('#gs')?.remove();$('#samb').classList.add('denyut');const E=['pointerup','keydown'],f=e=>{if($('#sampul').hidden||sudahSamb||e.target.closest?.('#samb,form .btn:not(#samb)')){if($('#sampul').hidden||sudahSamb)E.forEach(x=>removeEventListener(x,f,true));return}
 putar('sambutan',$('#samb')).then(()=>{sudahSamb=true;$('#samb').classList.remove('denyut');E.forEach(x=>removeEventListener(x,f,true))}).catch(()=>{$('#gs')?.remove()})};E.forEach(x=>addEventListener(x,f,true))})}
/* ---------- menu ---------- */
const TAB=[["mulai","🏠","Mulai"],["pemantik","💡","Pemantik"],["aktivitas","📖","Aktivitasku"],["rangkuman","📌","Rangkuman"],["formatif","📝","Formatif"],["game","🎮","Game"],["sumatif","🏆","Sumatif"],["refleksi","💭","Refleksi"],["sertifikat","🎖️","Sertifikat"],["bintang","⭐","Bintangku"],["rekap","📊","Rekap Guru"]];
function atas(){if(!U)return;$('#atas').innerHTML=`<span class="nm">${esc(U.nama)} · ${esc(U.kelas)}</span><span id="stat"></span><span class="bt">⭐ ${bintang(S)}</span><button class="btn s ${bisu?'k':'p'}" id="bisu" aria-pressed="${bisu}" title="Suara otomatis">${bisu?'🔇':'🔊'} <span class="lb">Suara</span> ${bisu?'mati':'nyala'}</button><button class="btn s p" id="keluar">Keluar</button>`;status(stIkon);
 $('#bisu').onclick=()=>{stopSuara();suara(bisu);if(!bisu)SFX.ok()};$('#keluar').onclick=async()=>{stopSuara();clearTimeout(simpanT);await kirim();U=null;S=KOSONG();$('#app').hidden=true;$('#sampul').hidden=false;sampul();scrollTo(0,0)}}
function buka(t){if(!TAB.some(x=>x[0]===t))t='mulai';S.tab=t;simpan();stopSuara();$('#nav').innerHTML=TAB.map(x=>`<button data-t="${x[0]}" aria-current="${x[0]===t}"><span>${x[1]}</span>${x[2]}</button>`).join('');$$('#nav button').forEach(b=>b.onclick=()=>buka(b.dataset.t));
 const c=$('#nav [aria-current=true]');innerWidth<=860&&c.scrollIntoView({inline:'center',block:'nearest'});$('#isi').innerHTML='';HAL[t]($('#isi'));scrollTo({top:0,behavior:'instant'})}
const kepala=(j,k,img)=>`<div class="kepala"><div><h1>${j}</h1><p>${k}</p></div><img src="${IMG(img)}" alt=""></div>`;
const lanjut=(t,n)=>`<div class="baris tengah"><button class="btn" data-ke="${t}">${n} ➡️</button></div>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-ke]');b&&buka(b.dataset.ke)});
const HAL={
mulai(r){r.innerHTML=`<section class="kartu judulbab"><div><div class="lab">Bab 1</div><h1>Membaca Alif Lam, Wawu, dan Ya</h1><p>Pendidikan Al-Qur’an Kelas 2 SD Islam Al Azhar</p></div><button data-zoom="peta" aria-label="Perbesar peta konsep"><img src="${IMG('peta_kecil')}" alt="Peta konsep Bab 1"></button></section>
 <section class="kartu berg"><div><h2>🎯 Tujuan Pembelajaran</h2><p>Setelah mempelajari materi ini, murid dapat:</p><ol class="tj">${TUJUAN.map(x=>`<li>${x}</li>`).join('')}</ol>${btnN('tujuan')}</div><img src="${IMG('baca1')}" alt=""></section>
 <section class="kartu"><h2>🤲 Muatan Adab</h2><p>Adab sebelum membaca Al-Qur’an ${btnN('adab')}</p><div class="adab">${ADAB.map((x,i)=>`<figure><img src="${IMG('adab'+(i+1))}" alt=""><figcaption><b>${i+1}.</b> ${x}</figcaption></figure>`).join('')}</div></section>
 <section class="kartu"><h2>💻 Muatan IPTEK</h2><img class="penuh" src="${IMG('iptek')}" alt="Menggunakan media audio, video, atau slide interaktif untuk membedakan bunyi lam yang dibaca jelas dan yang masuk ke huruf sesudahnya."><p></p>${btnN('iptek')}</section>
 <section class="kartu"><h2>🗺️ Peta Konsep</h2><button data-zoom="peta" style="padding:0;width:100%"><img class="penuh" src="${IMG('peta')}" alt="Peta konsep: Alif Lam Qamariyah, Alif Lam Syamsiyah, huruf alif dan huruf wawu yang ditulis tapi tidak dibaca"></button></section>${lanjut('pemantik','Kata kunci dan pemantik')}`},
pemantik(r){r.innerHTML=kepala('Kata Kunci dan Pertanyaan Pemantik','Baca kata kuncinya, lalu pikirkan jawaban pertanyaannya.','putra')+MATERI.map((m,i)=>`<section class="kartu berg"><div><h2>${i+1}. ${m.judul}</h2><h3>🔑 Kata Kunci</h3><p class="kecil">Ketuk kata kunci untuk melihat penjelasan dan contohnya.</p><div class="kunci">${m.kunci.map((k,n)=>`<button data-kk="${i}-${n}" aria-expanded="false">${k} <i>▾</i></button>`).join('')}</div><div class="kkp" hidden></div><h3 style="margin-top:.8rem">❓ Pemantik</h3><p style="font-size:1.15rem">${m.tanya}</p>${btnN('t_'+m.id)}</div><img src="${IMG(m.img)}" alt=""></section>`).join('')+lanjut('aktivitas','Aktivitasku');
 $$('[data-kk]',r).forEach(b=>b.onclick=()=>{const[i,n]=b.dataset.kk.split('-').map(Number),m=MATERI[i],s=b.closest('section'),P=$('.kkp',s),tampil=b.getAttribute('aria-expanded')!=='true';stopSuara();$$('[data-kk]',s).forEach(x=>x.setAttribute('aria-expanded',x===b&&tampil));P.hidden=!tampil;if(!tampil)return;SFX.tik();const[t,c]=KUNCI[m.id][n];
  P.innerHTML=`<h3>${m.kunci[n]}</h3><p>${t} ${btnN('k_'+m.id+'_'+n)}</p><b>Contoh:</b><div class="tabel k2"><div class="br">${c.map(x=>kartuL(x)).join('')}</div></div>`;P.scrollIntoView({behavior:'smooth',block:'nearest'})})},
aktivitas(r){r.innerHTML=kepala('Aktivitasku','1. Dengarkan bacaannya dengan penuh perhatian. 2. Tirukan bersama guru. 3. Bacalah sendiri secara bertahap.','baca2')+
 MATERI.map((m,i)=>`<section class="kartu" data-m="${m.id}"><h2>${i+1}. ${m.judul}</h2><div class="tabel k${m.contoh.length}"><div class="br">${m.contoh.map(x=>kartuL(x,{main:1})).join('')}</div></div>
 <div class="petunjuk"><span class="e">❗</span><div><b>Petunjuk cara baca</b><br>${m.cara}</div>${btnN('c_'+m.id,'')}</div><div class="baris"><button class="btn s p" data-lat aria-pressed="false">👀 Lihat cara baca</button></div>
 <div class="tabel k${m.tabel[0].length}"><div class="br hd">${m.kepala.map(k=>`<div>${k}</div>`).join('')}</div>${m.tabel.map(b=>`<div class="br ${b.length===1?'satu':''}">${b.map(x=>kartuL(x,{sembunyi:1})).join('')}</div>`).join('')}</div>
 <div class="baris tengah"><button class="btn" data-sdh ${S.baca[m.id]?'disabled':''}>${S.baca[m.id]?'✅ Sudah kubaca':'⭐ Aku sudah membacanya'}</button></div></section>`).join('')+
 `<section class="kartu"><h2>🎬 Video Edukatif</h2><p>Tonton bersama guru atau orang tua. Video memerlukan internet.</p><div class="vid">${VIDEO.map(v=>`<a href="https://www.youtube.com/watch?v=${v[0]}" target="_blank" rel="noopener"><i>▶</i><span>${v[1]}</span></a>`).join('')}</div></section>
 <section class="kartu berg"><div><h2>🎨 Yuk, Mewarnai!</h2><p>Pilih warna, lalu ketuk bagian gambar.</p><canvas id="cv"></canvas><div class="cat"></div><div class="baris tengah"><button class="btn s p" id="cvU">↩️ Ulangi</button><button class="btn s b" id="cvS">💾 Simpan gambar</button></div></div><img src="${IMG('kanvas')}" alt=""></section>${lanjut('rangkuman','Rangkuman')}`;
 $$('[data-lat]',r).forEach(b=>b.onclick=()=>{const s=b.closest('section'),on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);b.textContent=on?'🙈 Tutup cara baca':'👀 Lihat cara baca';$$('.lz:not(.main) .lat',s).forEach(x=>x.hidden=!on)});
 $$('[data-sdh]',r).forEach(b=>b.onclick=()=>{S.baca[b.closest('section').dataset.m]=1;simpan();SFX.ok();b.disabled=true;b.textContent='✅ Sudah kubaca'});warnai()},
rangkuman(r){r.innerHTML=kepala('Rangkuman Materi','Empat hal penting yang sudah kita pelajari.','putri2')+`<div class="gm" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,19rem),1fr))">${RANGKUM.map(([j,i,t,l],n)=>`<section class="kartu" style="margin:0"><h2>${/[\u0600-\u06ff]/.test(i)?`<span class="ar" style="font-size:2rem;line-height:1.2">${i}</span>`:i} ${JENIS[j]}</h2><p>${t}</p>${btnN('al'+j)}<p></p>${kartuL(l,{main:1})}</section>`).join('')}</div>
 <section class="kartu" style="margin-top:1.2rem"><h2>🔎 Cara cepat membedakan</h2><div class="tabel k2"><div class="br"><div class="lz"><div class="ar">اَ<b>لْ</b>…</div><div>Ada <b>sukun</b> di atas lam?<br>Lam dibaca <b>jelas</b>.</div></div><div class="lz S"><div class="ar">اَل<b>ـّـ</b>…</div><div>Ada <b>tasydid</b> sesudah lam?<br>Lam <b>tidak dibaca</b>.</div></div></div></div></section>
 <section class="kartu tengah"><h2>“Jadikan Al-Qur’an Sahabat Terbaikmu”</h2></section>${lanjut('formatif','Asesmen Formatif')}`},
formatif:formatif,game(r){daftarGame(r)},sumatif:sumatif,refleksi:refleksi,sertifikat:sertifikat,
bintang(r){const g=Object.keys(S.game).length;r.innerHTML=kepala('⭐ Bintangku','Lihat semua hasil belajarmu di sini.','putra2')+`<div class="ringk"><div><b>${bintang(S)}</b>Bintang</div><div><b>${Object.keys(S.baca).length}/4</b>Materi dibaca</div><div><b>${S.form.ok?S.form.n:'–'}</b>Nilai Formatif</div><div><b>${g}/10</b>Game dimainkan</div><div><b>${S.sum.ok?S.sum.n:'–'}</b>Nilai Sumatif</div></div>
 <section class="kartu"><h2>🎮 Permainanku</h2><div class="gul"><table class="rk"><tr><th>Game</th><th>Level 1</th><th>Level 2</th><th>Level 3</th></tr>${GAMES.map(x=>`<tr><td>${x.ik} ${x.nm}</td>${[1,2,3].map(l=>{const n=S.game[x.id]?.[l];return`<td>${n==null?'–':n+' '+'⭐'.repeat(bin(n))}</td>`}).join('')}</tr>`).join('')}</table></div></section>${lanjut('sertifikat','Sertifikatku')}`},
rekap:rekap};
/* ---------- mewarnai ---------- */
function warnai(){const cv=$('#cv'),x=cv.getContext('2d',{willReadFrequently:true}),im=new Image(),W=['#e63946','#ff8c1a','#ffd23f','#3fae49','#17803d','#4cc3ff','#1572c4','#9b5de5','#ff7eb6','#8d5a34','#ffffff'];let c=W[0],asal;
 im.onload=()=>{cv.width=im.width;cv.height=im.height;x.drawImage(im,0,0);asal=x.getImageData(0,0,cv.width,cv.height)};im.src=IMG('warnai');
 $('.cat').innerHTML=W.map((w,i)=>`<button style="background:${w}" aria-label="Warna ${i+1}" aria-pressed="${!i}"></button>`).join('');$$('.cat button').forEach((b,i)=>b.onclick=()=>{c=W[i];$$('.cat button').forEach(z=>z.setAttribute('aria-pressed',z===b))});
 cv.onclick=e=>{const q=cv.getBoundingClientRect(),w=cv.width,h=cv.height,X=(e.clientX-q.left)/q.width*w|0,Y=(e.clientY-q.top)/q.height*h|0,d=x.getImageData(0,0,w,h),p=d.data,o=asal.data,R=parseInt(c.slice(1,3),16),G=parseInt(c.slice(3,5),16),B=parseInt(c.slice(5),16);
  if(o[(Y*w+X)*4]<128)return;const v=new Uint8Array(w*h),st=[Y*w+X];while(st.length){const i=st.pop();if(v[i]||o[i*4]<128)continue;v[i]=1;p[i*4]=R;p[i*4+1]=G;p[i*4+2]=B;const a=i%w;a&&st.push(i-1);a<w-1&&st.push(i+1);i>=w&&st.push(i-w);i<w*(h-1)&&st.push(i+w)}x.putImageData(d,0,0);SFX.tik()};
 $('#cvU').onclick=()=>x.putImageData(asal,0,0);$('#cvS').onclick=()=>unduh(cv.toDataURL('image/png'),'Mewarnai_'+U.nama+'.png')}
function unduh(u,n){const a=document.createElement('a');a.href=u;a.download=n;document.body.append(a);a.click();a.remove()}
/* ---------- umpan balik ---------- */
function konfeti(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;for(let i=0;i<36;i++){const d=document.createElement('div');d.className='conf';d.style.cssText=`left:${Math.random()*100}vw;background:${['#ffc928','#17803d','#1572c4','#e8637a'][i%4]};animation-delay:${Math.random()*.6}s`;document.body.append(d);setTimeout(()=>d.remove(),3300)}}
function umpan(ok,suara,isi,lagi,img){return new Promise(res=>{$('#fb')?.remove();ok?SFX.ok():SFX.no();const ar=suara.startsWith('ar_'),d=document.createElement('div');d.id='fb';d.innerHTML=`<div class="ds ${ok?'':'x'}" role="dialog" aria-live="assertive"><img src="${IMG(img||(ok?'putra2':'putri'))}" alt=""><div class="uc ${ar?'ar':''}" ${ar?'lang="ar"':'lang="en" style="font-family:var(--lt)"'}>${UCAP[suara]}</div><div>${isi||''}</div><p></p><button class="btn trs ${ok?'':'k'}">${lagi||'Lanjut'} ➡️</button></div>`;
 document.body.append(d);ok&&konfeti();setTimeout(()=>ucap(suara),350);const b=$('.trs',d);b.focus();b.onclick=()=>{stopSuara();d.remove();res()}})}
/* ---------- formatif ---------- */
function formatif(r){const f=S.form,cek=(k,v)=>`<div class="cek"><button class="ya" data-c="${k}" data-v="1" aria-pressed="${v===1}">Lancar</button><button class="tdk" data-c="${k}" data-v="0" aria-pressed="${v===0}">Belum lancar</button></div>`;
 r.innerHTML=kepala('Asesmen Formatif','Ayo, amati dan baca! Lalu kerjakan tantangannya.','putri3')+`<section class="kartu"><img class="penuh" style="max-height:11rem;object-fit:cover;object-position:top" src="${IMG('bisa')}" alt="Bismillah Saya Bisa"><p></p>${FORM_TABEL.map((t,i)=>`<h2>${i?'B':'A'}. ${t.j}</h2><p>Dengarkan, tirukan, lalu baca berpasangan dengan temanmu. Tandai kemampuanmu.</p>${t.b.map((b,n)=>`<div class="tabel k${b.length}"><div class="br">${b.map(x=>kartuL(x,{lat:false})).join('')}</div>${cek('f'+i+n,S.cek['f'+i+n])}</div>`).join('')}`).join('')}</section><section class="kartu" id="tan"></section>`;
 ikatCek(r);const T=$('#tan'),no=Object.keys(f.a).length;
 function soal(i){if(i>=FORMATIF.length){const n=FORMATIF.filter((q,j)=>f.a[j]===q.k).length*10;if(!f.ok){f.ok=1;f.n=n;f.w=Date.now();simpan();SFX.menang()}T.innerHTML=`<div class="tengah"><h2>Memilih Tantangan selesai! 🎉</h2><div class="nilai">${f.n}</div><p>Kamu menjawab benar ${f.n/10} dari 10 pertanyaan.</p></div>${FORMATIF.map((q,j)=>`<div class="bahas ${f.a[j]===q.k?'':'x'}">${f.a[j]===q.k?'✅':'❌'} <b>${j+1}.</b> Jawaban: ${opsi(q.o[q.k])}${q.p?'<br>'+q.p:''}</div>`).join('')}<p></p>${lanjut('game','Ayo bermain')}`;return}
  const q=FORMATIF[i];T.innerHTML=`<h2>🎯 Memilih Tantangan (${i+1} dari 10)</h2><div class="prog" style="background:var(--hjm)"><i style="width:${i*10}%"></i></div><p></p>${q.a?`<div class="st tengah"><p>Dengarkan, lalu pilih lafaz yang kamu dengar! ${btnN('f_a','')}</p><button class="btn k" data-q="${q.a}">🔊 Dengarkan ayat</button></div>`:`<div class="st tengah"><b>${q.s}</b> ${btnN('f'+i,'')}${q.ar?`<div class="ayat"><span class="ar">${polos(L[q.ar][0])}</span>${btnDgr(q.ar)}</div>`:''}</div>`}<div class="op dua">${q.o.map((o,k)=>`<button data-o="${k}"><span class="h">${'AB'[k]}</span>${opsi(o)}</button>`).join('')}</div>`;
  $$('[data-o]',T).forEach(b=>b.onclick=async()=>{if(f.a[i]!=null)return;stopSuara();const k=+b.dataset.o;f.a[i]=k;simpan();const ok=k===q.k;b.classList.add(ok?'ok':'no');$$('[data-o]',T)[q.k].classList.add('ok');const id=q.a||'';await umpan(ok,ok?['en_good','ar_benar','en_great','en_wonderful'][i%4]:['en_nice','ar_salah','en_try'][i%3],q.p||`Lafaz yang dibaca: ${opsi(q.o[q.k])}<br>${ALASAN[L[id][1]]}`);soal(i+1)})}
 soal(f.ok?99:no)}
const opsi=o=>L[o]?`<span class="ar">${polos(L[o][0])}</span>`:o.startsWith('@')?`<span class="ar">${polos(L[o.slice(1)][0])}</span>`:esc(o);
function ikatCek(r){$$('[data-c]',r).forEach(b=>b.onclick=()=>{S.cek[b.dataset.c]=+b.dataset.v;simpan();SFX.tik();$$(`[data-c="${b.dataset.c}"]`,r).forEach(z=>z.setAttribute('aria-pressed',z===b))})}
/* ---------- sumatif ---------- */
const URUT_BANK=[2,4,0,3,1];
const nrm=s=>String(s).toLowerCase().replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[’‘`]/g,"'").replace(/[^a-z0-9' ]/g,' ').replace(/\s+/g,' ').trim();
function skorS(i){const q=SUMATIF[i],a=S.sum.a[i];if(a==null||a==='')return 0;if(q.t==='pg'||q.t==='jodoh')return a===q.k?BOBOT[q.t]:0;
 if(q.t==='pgk'){const b=q.k.filter(x=>a.includes(x)).length,s=a.length-b;return Math.max(0,Math.round((b-s)/q.k.length*BOBOT.pgk*10)/10)}
 if(q.t==='isi'){const t=nrm(a),m=t.match(/\d+/g);return q.k.includes(t)||(m&&m.length===1&&m[0]===q.k[0])||q.k.slice(1).some(k=>(' '+t+' ').includes(' '+k+' ')&&!m)?BOBOT.isi:0}
 const t=nrm(a);if(t.length<12)return 0;return Math.round(q.kk.filter(g=>g.some(k=>t.includes(nrm(k)))).length/q.kk.length*BOBOT.esai*2)/2}
const terisi=i=>{const a=S.sum.a[i];return Array.isArray(a)?a.length>0:a!=null&&String(a).trim()!==''};
function sumatif(r){const m=S.sum;if(m.ok)return hasil(r);let i=Math.min(m.pos||0,24);
 r.innerHTML=kepala('Asesmen Sumatif','25 soal. Bacalah dengan teliti. Jawabanmu tersimpan sendiri, jadi kamu boleh melanjutkannya nanti.','dengar1')+`<div class="grid25"></div><section class="kartu" id="sl"></section>`;
 const kisi=()=>{$('.grid25').innerHTML=SUMATIF.map((q,j)=>`<button data-j="${j}" class="${terisi(j)?'ada':''}" aria-current="${j===i}" aria-label="Soal ${j+1}">${j+1}</button>`).join('');$$('.grid25 button').forEach(b=>b.onclick=()=>{i=+b.dataset.j;gambar()})};
 function gambar(){m.pos=i;simpan();stopSuara();kisi();const q=SUMATIF[i],E=$('#sl'),jd=q.t==='jodoh';let isi='';const gb=q.img&&!jd?`<img src="${IMG(q.img)}" alt="" style="height:6rem;max-width:40%;object-fit:contain;float:right;margin:0 0 .5rem .8rem;border-radius:.7rem;mix-blend-mode:multiply">`:'';
  if(jd)isi=`<p>Ketuk kotak kosong, lalu ketuk jawaban yang tepat. ${btnN('jodoh','')}</p><div class="jd">${[10,11,12,13,14].map(j=>`<div class="it"><div><b>${j+1}.</b> ${teks(SUMATIF[j].st)}</div><button class="slot ${m.a[j]!=null?'isi2':''}" data-sl="${j}">${m.a[j]!=null?JODOH[m.a[j]]:'…'}</button></div>`).join('')}</div><div class="bank">${URUT_BANK.map(k=>`<button data-b="${k}" class="${[10,11,12,13,14].some(j=>m.a[j]===k)?'pakai':''}">${JODOH[k]}</button>`).join('')}</div>`;
  else{isi=`<div class="st" style="overflow:hidden">${gb}${teks(q.st)}${q.tab?`<table>${q.tab.map((b,n)=>`<tr>${b.map(c=>n?`<td>${c}</td>`:`<th>${c}</th>`).join('')}</tr>`).join('')}</table>`:''}</div><p style="font-size:1.12rem"><b>${teks(q.s)}</b> ${btnN('s'+i)}</p>`;
   if(q.o){const g=[1,3,0,2,3,2,1,3,0,1][i],n=q.o.map((_,k)=>(k+g)%4),a=m.a[i];isi+=`<div class="op ${q.t==='pgk'?'cek2':''}">${n.map((k,p)=>`<button class="${q.t==='pgk'?'kt':''}" data-k="${k}" aria-pressed="${q.t==='pgk'?(a||[]).includes(k):a===k}"><span class="h">${q.t==='pgk'?((a||[]).includes(k)?'✓':''):'ABCD'[p]}</span>${opsi(q.o[k])}</button>`).join('')}</div>`}
   if(q.t==='isi')isi+=`<input class="isi" inputmode="text" maxlength="40" autocomplete="off" aria-label="Jawaban" placeholder="Ketik jawabanmu di sini" value="${esc(m.a[i]||'')}">`;
   if(q.t==='esai')isi+=`<textarea class="isi" rows="5" maxlength="900" aria-label="Jawaban" placeholder="Tulis jawabanmu di sini">${esc(m.a[i]||'')}</textarea>`}
  const sblm=jd?9:i-1,ssdh=jd?15:i+1;
  E.innerHTML=`<h2>${jd?'Soal 11–15':'Soal '+(i+1)} · ${TIPE[q.t]}</h2>${isi}<div class="baris" style="justify-content:space-between;margin-top:1rem"><button class="btn p" id="sb" ${i===0?'disabled':''}>⬅️ Sebelumnya</button>${ssdh<25?'<button class="btn" id="ss">Berikutnya ➡️</button>':'<button class="btn k" id="kp">📨 Kumpulkan</button>'}</div>`;
  $('#sb').onclick=()=>{i=sblm;gambar()};if($('#ss'))$('#ss').onclick=()=>{i=ssdh;gambar()};
  $$('[data-k]',E).forEach(b=>b.onclick=()=>{const k=+b.dataset.k;if(q.t==='pg')m.a[i]=k;else{const a=new Set(m.a[i]||[]);a.has(k)?a.delete(k):a.add(k);m.a[i]=[...a].sort()}SFX.tik();simpan();kisi();$$('[data-k]',E).forEach(z=>{const on=q.t==='pg'?+z.dataset.k===k:m.a[i].includes(+z.dataset.k);z.setAttribute('aria-pressed',on);if(q.t==='pgk')$('.h',z).textContent=on?'✓':''})});
  const inp=$('.isi',E);if(inp)inp.oninput=()=>{m.a[i]=inp.value;simpan();kisi()};
  if(jd){let sel=[10,11,12,13,14].find(j=>m.a[j]==null)??null;const tdk=()=>$$('.slot',E).forEach(s=>s.classList.toggle('sel',+s.dataset.sl===sel));tdk();$$('.slot',E).forEach(s=>s.onclick=()=>{const j=+s.dataset.sl;if(sel===j&&m.a[j]!=null){delete m.a[j];i=j;gambar();return}sel=j;tdk()});
   $$('.bank button',E).forEach(b=>b.onclick=()=>{if(sel==null)return;const k=+b.dataset.b;for(let j=10;j<15;j++)if(m.a[j]===k)delete m.a[j];m.a[sel]=k;i=sel;SFX.tik();gambar()})}
  if($('#kp'))$('#kp').onclick=()=>{const kos=SUMATIF.map((_,j)=>j).filter(j=>!terisi(j));const d=document.createElement('div');d.id='fb';d.innerHTML=`<div class="ds"><h2>Kumpulkan jawaban?</h2><p>${kos.length?`Masih ada ${kos.length} soal yang belum dijawab: nomor ${kos.map(x=>x+1).join(', ')}.`:'Semua soal sudah dijawab. Hebat!'} Sesudah dikumpulkan, jawaban tidak bisa diubah.</p><div class="baris tengah"><button class="btn p" id="bt">Periksa lagi</button><button class="btn" id="ya">Kumpulkan</button></div></div>`;document.body.append(d);
   $('#bt').onclick=()=>{d.remove();if(kos.length){i=kos[0];gambar()}};$('#ya').onclick=()=>{d.remove();const sk=SUMATIF.map((_,j)=>skorS(j));m.sk=sk;m.obj=Math.round(sk.slice(0,20).reduce((a,b)=>a+b)*10)/10;m.es=sk.slice(20).reduce((a,b)=>a+b);m.n=Math.round(m.obj+m.es);m.ok=1;m.w=Date.now();simpan();SFX.menang();konfeti();buka('sumatif')}};
 }gambar()}
function jawabT(q,a){if(a==null||a===''||(Array.isArray(a)&&!a.length))return'<i>belum dijawab</i>';if(q.t==='jodoh')return JODOH[a];if(q.t==='pg')return opsi(q.o[a]);if(q.t==='pgk')return a.map(x=>opsi(q.o[x])).join('; ');return esc(a)}
function hasil(r){const m=S.sum;r.innerHTML=kepala('Hasil Asesmen Sumatif','Alhamdulillah, kamu sudah menyelesaikan 25 soal.',m.n>=75?'putra2':'putri')+`<section class="kartu tengah"><div class="nilai">${m.n}</div><p>${m.n>=90?'Luar biasa!':m.n>=75?'Bagus sekali!':'Kamu sudah berusaha. Baca lagi pembahasannya, ya!'}</p><p class="kecil">Nilai esai dihitung sementara dari kata-kata penting. Guru dapat memperbaikinya.</p></section>
 <section class="kartu"><h2>📚 Pembahasan</h2>${SUMATIF.map((q,i)=>`<div class="bahas ${m.sk[i]>=BOBOT[q.t]*.6?'':'x'}"><b>${i+1}. ${TIPE[q.t]}</b> (${m.sk[i]} dari ${BOBOT[q.t]})<br>Jawabanmu: ${jawabT(q,m.a[i])}<br>${q.t==='esai'?'Contoh jawaban: ':''}${teks(q.p)}</div>`).join('')}</section>${lanjut('refleksi','Refleksi')}`}
/* ---------- refleksi ---------- */
function refleksi(r){const f=S.ref;r.innerHTML=kepala('Refleksi','Nilailah kemampuanmu sendiri dengan jujur, ya!','baca1')+`<section class="kartu"><p>Bacalah setiap lafaz. Pilih yang sesuai dengan kemampuanmu setelah mempelajari materi ini.</p>${REFLEKSI.map((b,i)=>`<h3>${i+1}.</h3><div class="tabel k2"><div class="br" style="grid-template-columns:repeat(auto-fit,minmax(8.6rem,1fr))">${b.map(x=>kartuL(x,{lat:false})).join('')}</div><div class="cek"><button class="ya" data-c="r${i}" data-v="1" aria-pressed="${S.cek['r'+i]===1}">⭐ Lancar</button><button class="tdk" data-c="r${i}" data-v="0" aria-pressed="${S.cek['r'+i]===0}">💪 Belum lancar</button></div></div>`).join('')}</section>
 <section class="kartu berg"><div><h2>Bagaimana perasaanmu belajar bab ini?</h2><div class="emo">${[['😍','Senang sekali'],['🙂','Senang'],['😐','Biasa saja'],['😕','Masih bingung']].map((e,i)=>`<button data-e="${i}" aria-pressed="${f.e===i}">${e[0]}<small>${e[1]}</small></button>`).join('')}</div>
 <h3 style="margin-top:1rem"><label for="r1">Apa yang paling kamu ingat dari bab ini?</label></h3><textarea id="r1" rows="2" maxlength="300">${esc(f.t1)}</textarea><h3 style="margin-top:.6rem"><label for="r2">Bagian mana yang ingin kamu latih lagi?</label></h3><textarea id="r2" rows="2" maxlength="300">${esc(f.t2)}</textarea></div><img src="${IMG('putra')}" alt=""></section>
 <div class="baris tengah"><p class="pesan" style="width:100%"></p><button class="btn" id="rs">💾 Simpan refleksi</button></div>`;ikatCek(r);
 $$('[data-e]',r).forEach(b=>b.onclick=()=>{f.e=+b.dataset.e;simpan();SFX.tik();$$('[data-e]',r).forEach(z=>z.setAttribute('aria-pressed',z===b))});['r1','r2'].forEach((x,i)=>$('#'+x).oninput=e=>{f['t'+(i+1)]=e.target.value;simpan()});
 $('#rs').onclick=()=>{if(f.e==null||REFLEKSI.some((_,i)=>S.cek['r'+i]==null)){$('.pesan',r).textContent='Pilih dulu Lancar atau Belum lancar untuk nomor 1 sampai 5, dan perasaanmu.';return}f.ok=1;simpan();SFX.ok();buka('sertifikat')}}
/* ---------- sertifikat ---------- */
function sertifikat(r){if(!siapSer()){const c=[[S.form.ok,'Selesaikan Asesmen Formatif','formatif'],[Object.keys(S.game).length>=3,`Mainkan 3 game (baru ${Object.keys(S.game).length})`,'game'],[S.sum.ok,'Selesaikan Asesmen Sumatif','sumatif'],[S.ref.ok,'Isi Refleksi','refleksi']];
  r.innerHTML=kepala('Sertifikat dan Lencana','Selesaikan tugas ini untuk membuka sertifikatmu.','putra')+`<section class="kartu">${c.map(x=>`<div class="petunjuk" style="background:${x[0]?'var(--hjm)':'var(--knm)'}"><span class="e">${x[0]?'✅':'⬜'}</span><b style="margin-right:auto">${x[1]}</b>${x[0]?'':`<button class="btn s" data-ke="${x[2]}">Kerjakan</button>`}</div>`).join('')}</section>`;return}
 const n=S.sum.n,lc=n>=90?['Lencana Emas','#e7a800','🥇']:n>=75?['Lencana Perak','#8a98a8','🥈']:['Lencana Perunggu','#b3703a','🥉'];
 r.innerHTML=kepala('Selamat, '+esc(U.nama)+'! 🎉','Ini sertifikat penghargaanmu.','putra2')+`<section class="kartu"><canvas id="srt" width="1600" height="1130"></canvas></section><div class="baris tengah"><button class="btn" id="su">⬇️ Unduh sertifikat</button><button class="btn b" id="sc">🖨️ Cetak</button></div>`;ucap('lulus');SFX.menang();konfeti();
 const cv=$('#srt'),x=cv.getContext('2d'),im=s=>new Promise(a=>{const i=new Image();i.onload=()=>a(i);i.onerror=()=>a(null);i.src=IMG(s)});
 Promise.all([im('ombak_atas'),im('ombak_bawah'),im('putra2'),im('putri2'),document.fonts.ready]).then(([a,b,p,q])=>{x.fillStyle='#fffef8';x.fillRect(0,0,1600,1130);a&&x.drawImage(a,0,0,1600,190);b&&x.drawImage(b,0,900,1600,230);x.strokeStyle='#ffc928';x.lineWidth=8;x.strokeRect(34,34,1532,1062);
  x.textAlign='center';const F=getComputedStyle(document.body).fontFamily,t=(s,y,z,c,w='700')=>{x.fillStyle=c;let k=z;do{x.font=`${w} ${k}px ${F}`;k-=2}while(x.measureText(s).width>1060);x.fillText(s,800,y)};
  t('SD Islam Al Azhar',235,38,'#1572c4');t('Sertifikat Penghargaan',320,78,'#0f5c2b');t('diberikan kepada',385,32,'#53645a','400');t(U.nama,480,76,'#14235c');t('Kelas '+U.kelas+(U.sekolah?' · '+U.sekolah:''),535,32,'#53645a','400');
  t('telah menyelesaikan Pembelajaran Digital Interaktif',600,32,'#1c2b22','400');t('Bab 1: Membaca Alif Lam, Wawu, dan Ya',650,40,'#0f5c2b');t('Pendidikan Al-Qur’an Kelas 2',695,30,'#1c2b22','400');
  x.beginPath();for(let i=0;i<32;i++){const g=i*Math.PI/16,d=i%2?82:98;x.lineTo(800+Math.cos(g)*d,810+Math.sin(g)*d)}x.closePath();x.fillStyle=lc[1];x.fill();x.fillStyle='#fff';x.beginPath();x.arc(800,810,68,0,7);x.fill();x.fillStyle=lc[1];x.font=`700 58px ${F}`;x.fillText(n,800,832);
  t(lc[0]+'  ·  '+bintang(S)+' bintang',950,34,'#0f5c2b');const kt=(i,X)=>{if(!i)return;x.save();x.beginPath();x.roundRect(X,560,230,330,30);x.clip();const s=Math.max(230/i.width,330/i.height);x.drawImage(i,X+(230-i.width*s)/2,560,i.width*s,i.height*s);x.restore()};kt(p,80);kt(q,1290);
  t(new Date(S.sum.w).toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'}),995,26,'#53645a','400')});
 $('#su').onclick=()=>unduh(cv.toDataURL('image/png'),'Sertifikat_'+U.nama.replace(/\s+/g,'_')+'.png');$('#sc').onclick=()=>{$('#cetak').innerHTML=`<img alt="" src="${cv.toDataURL('image/jpeg',.92)}">`;setTimeout(()=>print(),200)}}
/* ---------- rekap guru ---------- */
let kodeG=null;
function rekap(r){r.innerHTML=kepala('📊 Rekap Nilai Seluruh Murid','Halaman ini untuk guru.','guru')+`<section class="kartu" id="rg"></section>`;const E=$('#rg');if(kodeG)return muat();
 const lok=Object.values(LS.g('murid',{}));
 E.innerHTML=`<form><label for="kg"><b>Kode guru</b></label><div class="baris"><input id="kg" class="isi" style="max-width:16rem" type="password" autocomplete="off"><button class="btn">Buka rekap</button></div><p class="pesan" role="alert"></p></form><h3>Murid di perangkat ini</h3>${tabelR(lok.map(u=>({...u,diubah:u.data.t})))}<p class="kecil">Tanpa internet, hanya murid di perangkat ini yang tampil. Nilai mereka terkirim ke rekap saat perangkat tersambung internet.</p>`;
 $('form',E).onsubmit=e=>{e.preventDefault();kodeG=$('#kg').value.trim();muat()};
 async function muat(){const m=$('.pesan',E);if(m)m.textContent='Memuat …';let d;try{d=await rpc('paq2_guru_aksi',{p_kode:kodeG,p_aksi:'rekap'})}catch(e){kodeG=null;if(m)m.textContent='Tidak tersambung ke internet. Coba lagi.';else rekap(r);return}
  if(!d.ok){kodeG=null;if(m)m.textContent='Kode guru belum tepat.';return}lihat(d.murid,'')}
 function lihat(M,kel){const ks=[...new Set(M.map(x=>x.kelas))].sort(),P=M.filter(x=>!kel||x.kelas===kel),sl=P.map(x=>nSum(x.data,x.esai_guru)).filter(x=>x!=null),rt=sl.length?Math.round(sl.reduce((a,b)=>a+b)/sl.length):'–';
  E.innerHTML=`<div class="ringk"><div><b>${P.length}</b>Murid</div><div><b>${sl.length}</b>Selesai sumatif</div><div><b>${rt}</b>Rata-rata sumatif</div><div><b>${sl.filter(x=>x>=75).length}</b>Nilai 75 ke atas</div></div><div class="baris" style="margin-bottom:.8rem"><label>Kelas <select id="kf" class="isi" style="width:auto"><option value="">Semua</option>${ks.map(k=>`<option ${k===kel?'selected':''}>${esc(k)}</option>`).join('')}</select></label><button class="btn s b" id="ul">🔄 Muat ulang</button><button class="btn s" id="cs">⬇️ Unduh Excel (CSV)</button><button class="btn s p" id="kl">Tutup rekap</button></div>${tabelR(P,1)}<div id="dt"></div>`;
  $('#kf').onchange=e=>lihat(M,e.target.value);$('#ul').onclick=()=>muat();$('#kl').onclick=()=>{kodeG=null;rekap(r)};
  $('#cs').onclick=()=>{const q=v=>{v=String(v??'');if(/^[=+\-@\t]/.test(v)&&isNaN(v))v="'"+v;return'"'+v.replace(/"/g,'""')+'"'},b=[['No','Nama','Kelas','Sekolah','Bintang','Materi dibaca','Formatif','Rata-rata game','Game dimainkan','Sumatif','Refleksi','Terakhir']].concat(P.map((x,i)=>[i+1,x.nama,x.kelas,x.sekolah,bintang(x.data),Object.keys(x.data.baca||{}).length,x.data.form?.ok?x.data.form.n:'',nGame(x.data)??'',Object.keys(x.data.game||{}).length,nSum(x.data,x.esai_guru)??'',x.data.ref?.ok?'Sudah':'Belum',tgl(x.diubah)]));
   unduh(URL.createObjectURL(new Blob(['\ufeffsep=;\r\n'+b.map(z=>z.map(q).join(';')).join('\r\n')],{type:'text/csv'})),'Rekap_PAQ2_Bab1.csv')};
  $$('[data-d]',E).forEach(b=>b.onclick=()=>rinci(M,M.find(x=>x.id===b.dataset.d),kel))}
 function rinci(M,x,kel){const s=x.data.sum||{a:{}},D=$('#dt');D.innerHTML=`<div class="kartu" style="box-shadow:0 0 0 .15rem var(--hj);margin-top:1rem"><h2>${esc(x.nama)} · ${esc(x.kelas)}</h2><p>Refleksi: ${x.data.ref?.e!=null?['😍 Senang sekali','🙂 Senang','😐 Biasa saja','😕 Masih bingung'][x.data.ref.e]:'–'}${x.data.ref?.t1?'<br>Paling diingat: '+esc(x.data.ref.t1):''}${x.data.ref?.t2?'<br>Ingin dilatih: '+esc(x.data.ref.t2):''}</p>
  ${s.ok?SUMATIF.map((q,i)=>q.t==='esai'?`<div class="bahas"><b>${i+1}.</b> ${teks(q.s)}<br><b>Jawaban:</b> ${esc(s.a[i]||'–')}<br><span class="kecil">Skor sementara ${s.sk[i]} dari 6</span></div>`:'').join('')+`<p></p><div class="baris"><label>Nilai esai dari guru (0–30) <input id="ne" class="isi" style="width:6rem" type="number" min="0" max="30" step="0.5" value="${x.esai_guru??s.es}"></label><button class="btn s" id="nb">Simpan nilai esai</button></div>`:'<p>Belum mengumpulkan sumatif.</p>'}
  <p></p><div class="baris"><button class="btn s p" id="hp" style="color:var(--mr)">Hapus murid</button></div><p class="pesan"></p></div>`;D.scrollIntoView({behavior:'smooth'});
  const ak=async(a,n)=>{try{const z=await rpc('paq2_guru_aksi',{p_kode:kodeG,p_aksi:a,p_id:x.id,p_nilai:n??null});if(!z.ok)throw 0;return 1}catch(e){$('.pesan',D).textContent='Belum berhasil. Periksa internet.';return 0}};
  if($('#nb'))$('#nb').onclick=async()=>{const v=Math.min(30,Math.max(0,+$('#ne').value||0));if(await ak('esai',v)){x.esai_guru=v;lihat(M,kel)}};
  $('#hp').onclick=async e=>{const b=e.currentTarget;if(!b._y){b._y=1;b.textContent='Tekan lagi untuk menghapus';return}if(await ak('hapus'))lihat(M.filter(z=>z!==x),kel)}}
}
const tgl=t=>t?new Date(t).toLocaleString('id-ID',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):'–';
function tabelR(M,d){return M.length?`<div class="gul"><table class="rk"><tr><th>No</th><th>Nama</th><th>Kelas</th><th>⭐</th><th>Formatif</th><th>Game</th><th>Sumatif</th><th>Refleksi</th><th>Terakhir</th>${d?'<th></th>':''}</tr>${M.map((x,i)=>`<tr><td>${i+1}</td><td>${esc(x.nama)}</td><td>${esc(x.kelas)}</td><td>${bintang(x.data)}</td><td>${x.data.form?.ok?x.data.form.n:'–'}</td><td>${nGame(x.data)??'–'}</td><td><b>${nSum(x.data,x.esai_guru)??'–'}</b></td><td>${x.data.ref?.ok?'✅':'–'}</td><td>${tgl(x.diubah)}</td>${d?`<td><button class="btn s" data-d="${x.id}">Lihat</button></td>`:''}</tr>`).join('')}</table></div>`:'<p>Belum ada murid.</p>'}
sampul();cobaSambutan();kirimTertunda();
