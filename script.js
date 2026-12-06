/* ===== DATA ===== */
const T = (a,b,c,pa,pb,pc) => [
  {id:"early",name:"Early Bird",price:a,quota:50,perks:["Akses semua sesi","Sertifikat digital"]},
  {id:"reguler",name:"Reguler",price:b,quota:120,perks:["Akses semua sesi","Sertifikat digital","Makan siang"]},
  {id:"vip",name:"VIP",price:c,quota:30,perks:["Kursi barisan depan","Makan siang","Merchandise","Tanya jawab privat"]}];
const SEM = [
 {id:"ai",cat:"AI",title:"AI untuk Indonesia",date:"2027-03-18T08:00:00+07:00",place:"Gedung Sabuga, Bandung",mode:"Offline · 2 hari",
  desc:"Dari model bahasa lokal sampai AI untuk layanan publik, bersama para peneliti dan praktisi.",tickets:T(75000,125000,250000),
  sessions:[[1,"08.00","Registrasi & sambutan","Tim Techno"],[1,"09.00","Keynote: AI untuk layanan publik","Dr. Rina Kusuma"],[1,"11.00","Membangun model bahasa Indonesia","Bima Prasetyo"],[1,"13.00","Panel: karier di bidang AI","Semua pembicara"],[2,"09.00","Prompt engineering praktis (workshop)","Bima Prasetyo"],[2,"13.00","Etika dan regulasi AI","Dr. Rina Kusuma"]],
  speakers:[["Dr. Rina Kusuma","Peneliti AI, BRIN"],["Bima Prasetyo","ML Engineer"]]},
 {id:"cyber",cat:"Keamanan",title:"Cyber Defense Summit",date:"2027-04-02T08:00:00+07:00",place:"JCC Senayan, Jakarta",mode:"Offline · 1 hari",
  desc:"Strategi bertahan dari kebocoran data dan serangan siber untuk kampus, UMKM, dan perusahaan.",tickets:T(60000,100000,200000),
  sessions:[[1,"08.30","Registrasi","Tim TechSummit"],[1,"09.30","Zero Trust untuk organisasi kecil","Sari Wulandari"],[1,"11.30","Belajar dari kasus kebocoran data","Raka Mahendra"],[1,"13.30","Workshop: dasar pentest web","Raka Mahendra"],[1,"15.30","Respons insiden dalam 24 jam","Sari Wulandari"]],
  speakers:[["Sari Wulandari","Konsultan Keamanan Siber"],["Raka Mahendra","Penetration Tester"]]},
 {id:"startup",cat:"Startup",title:"Startup Nusantara Pitch Day",date:"2027-04-16T09:00:00+07:00",place:"Jogja Digital Valley, Yogyakarta",mode:"Offline · 1 hari",
  desc:"Belajar membangun MVP, mencari pendanaan, dan tampil di depan investor langsung.",tickets:T(50000,90000,180000),
  sessions:[[1,"09.00","Dari ide ke MVP dalam 30 hari","Andika Rahman"],[1,"11.00","Cara investor menilai startup","Maya Anggraini"],[1,"13.00","Workshop: menyusun pitch deck","Maya Anggraini"],[1,"15.00","Sesi pitching peserta","Andika Rahman"]],
  speakers:[["Andika Rahman","Founder startup edutech"],["Maya Anggraini","Venture Associate"]]},
 {id:"webdev",cat:"Pengembangan",title:"Web & Mobile Dev Fest",date:"2027-05-07T09:00:00+07:00",place:"Online via Zoom",mode:"Online · 1 hari",
  desc:"Bangun website dan aplikasi mobile dari nol: HTML, CSS, JavaScript, sampai Flutter.",
  tickets:[{id:"reguler",name:"Reguler",price:35000,quota:200,perks:["Akses siaran langsung","Sertifikat digital"]},{id:"premium",name:"Premium",price:60000,quota:80,perks:["Siaran langsung","Rekaman 30 hari","Sertifikat digital","Source code workshop"]}],
  sessions:[[1,"09.00","Frontend modern dengan HTML, CSS, JS","Dimas Aryo"],[1,"11.00","Flutter: aplikasi pertama","Nadia Putri"],[1,"13.00","Menghubungkan aplikasi ke API","Dimas Aryo"],[1,"15.00","Portofolio yang dilirik recruiter","Nadia Putri"]],
  speakers:[["Dimas Aryo","Frontend Engineer"],["Nadia Putri","Mobile Developer"]]}
  
].map(s => ({...s, sessions:s.sessions.map(([day,time,t,sp])=>({day,time,t,s:sp})), speakers:s.speakers.map(([n,r])=>({n,r}))}));
const PROMOS = {TEKNO10:.10, MAHASISWA20:.20};
const METHODS = [
 {id:"qris",name:"QRIS",desc:"Scan dengan e-wallet atau m-banking apa pun",cls:"m-qris",ic:"QR"},
 {id:"dana",name:"DANA",desc:"Transfer ke nomor DANA panitia",cls:"m-dana",ic:"D"},
 {id:"cash",name:"Cash",desc:"Bayar tunai di loket panitia",cls:"m-cash",ic:"Rp"}];

/* ===== UTIL & STATE ===== */
const KEY="ts2_state", PEND="ts2_pending";
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const rp = n => "Rp" + n.toLocaleString("id-ID");
const byId = id => SEM.find(s => s.id===id);
const fmtDate = d => new Date(d).toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
let state = {sold:{}, orders:[]};
try{ const s = JSON.parse(localStorage.getItem(KEY)); if(s) state = s; }catch(e){}
const save = () => { try{ localStorage.setItem(KEY, JSON.stringify(state)); }catch(e){} };
const left = (s,t) => t.quota - (state.sold[s.id+":"+t.id]||0);
const leftAll = s => s.tickets.reduce((a,t)=>a+left(s,t),0);
const minPrice = s => Math.min(...s.tickets.map(t=>t.price));
const calc = (t,qty,disc) => { const sub=t.price*qty, d=Math.round(sub*disc); return {sub,d,total:sub-d}; };
let tt;
function toast(m){ const t=$("#toast"); t.textContent=m; t.classList.add("show"); clearTimeout(tt); tt=setTimeout(()=>t.classList.remove("show"),2600); }

function renderNav(){
  const pg = document.body.dataset.page;
  $("#nav").innerHTML = `<a href="index.html" class="logo"><span class="dot"></span>Techno Nusantara</a>
  <button class="burger" id="burger" aria-label="Buka menu">☰</button>
  <nav id="menu"><a href="index.html" class="${pg==="home"?"on":""}">Beranda</a>
  <a href="index.html#seminar" class="${pg==="seminar"?"on":""}">Seminar</a>
  <a href="tiket-saya.html" class="${pg==="mine"?"on":""}">Tiket Saya <span class="badge">${state.orders.length}</span></a></nav>`;
  $("#burger").onclick = () => $("#menu").classList.toggle("open");
}

/* QR palsu (simulasi) — pola deterministik dari teks */
function drawQR(cv, text){
  const N=29, c=cv.getContext("2d"); let h=2166136261;
  for(const ch of text){ h^=ch.charCodeAt(0); h=Math.imul(h,16777619); }
  const rnd=()=>{ h+=0x6D2B79F5; let t=Math.imul(h^h>>>15,1|h); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; };
  c.fillStyle="#fff"; c.fillRect(0,0,N,N); c.fillStyle="#0A2A66";
  const finder=(x,y)=>{ c.fillRect(x,y,7,7); c.fillStyle="#fff"; c.fillRect(x+1,y+1,5,5); c.fillStyle="#0A2A66"; c.fillRect(x+2,y+2,3,3); };
  const inF=(x,y)=>(x<8&&y<8)||(x>N-9&&y<8)||(x<8&&y>N-9);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++) if(!inF(x,y)&&rnd()>.52) c.fillRect(x,y,1,1);
  finder(0,0); finder(N-7,0); finder(0,N-7);
}
function countdown(date){
  const f=()=>{ const d=Math.max(0,new Date(date)-Date.now()), p=n=>String(n).padStart(2,"0");
    $("#cd-d").textContent=p(Math.floor(d/864e5)); $("#cd-h").textContent=p(Math.floor(d/36e5)%24);
    $("#cd-m").textContent=p(Math.floor(d/6e4)%60); $("#cd-s").textContent=p(Math.floor(d/1e3)%60); };
  f(); setInterval(f,1000);
}
function cardHTML(s){
  return `<a class="scard c-${s.cat}" href="seminar.html?id=${s.id}"><div class="band"></div><div class="in">
   <span class="tag ${s.cat}">${s.cat}</span><h3>${s.title}</h3>
   <p>${fmtDate(s.date)}<br>${s.place} · ${s.mode}</p><p>${s.desc}</p>
   <div class="foot"><span><small>mulai dari</small><br><b class="from">${rp(minPrice(s))}</b></span><span class="btn small">Lihat & beli</span></div>
   <small>${leftAll(s)>0?"Sisa "+leftAll(s)+" kursi":"Tiket habis"}</small></div></a>`;
}

/* ===== HALAMAN ===== */
const pages = {
home(){
  const next = [...SEM].sort((a,b)=>new Date(a.date)-new Date(b.date))[0];
  $("#next-name").textContent = next.title; $("#next-link").href = "seminar.html?id="+next.id; countdown(next.date);
  let cat = "";
  const cats = ["", ...new Set(SEM.map(s=>s.cat))];
  const draw = () => {
    const q = $("#cari").value.toLowerCase();
    const list = SEM.filter(s => (!cat||s.cat===cat) && (s.title+s.place+s.cat).toLowerCase().includes(q));
    $("#cards").innerHTML = list.length ? list.map(cardHTML).join("") : `<p class="empty">Tidak ada seminar yang cocok. Coba kata kunci lain.</p>`;
    $$(".pill").forEach(p => p.classList.toggle("active", p.dataset.c===cat));
  };
  $("#chips").innerHTML = cats.map(c=>`<button class="pill" data-c="${c}">${c||"Semua"}</button>`).join("");
  $$(".pill").forEach(p => p.onclick = () => { cat=p.dataset.c; draw(); });
  $("#cari").oninput = draw; draw();
},

seminar(){
  const s = byId(new URLSearchParams(location.search).get("id"));
  if(!s){ $("#main").innerHTML=`<section class="sec"><h2>Seminar tidak ditemukan</h2><a class="btn primary" href="index.html#seminar">Lihat semua seminar</a></section>`; return; }
  document.title = s.title+" — TechSummit Nusantara";
  $("#h-cat").textContent=s.cat; $("#h-cat").className="tag "+s.cat; $("#h-title").textContent=s.title; $("#h-desc").textContent=s.desc;
  $("#h-meta").innerHTML=`<span>📅 ${fmtDate(s.date)}</span><span>📍 ${s.place}</span><span>🎫 ${s.mode}</span>`;
  $("#h-bar").className="hb c-"+s.cat;

  const days=[...new Set(s.sessions.map(x=>x.day))]; let day=days[0];
  const drawS = () => {
    const q=$("#cari").value.toLowerCase();
    const l=s.sessions.filter(x=>x.day===day&&(x.t+x.s).toLowerCase().includes(q));
    $("#timeline").innerHTML=l.length?l.map(x=>`<li><span class="time">${x.time} WIB</span><div><b>${x.t}</b><p>${x.s}</p></div></li>`).join(""):`<li class="empty">Tidak ada sesi yang cocok.</li>`;
    $$(".tabs .pill").forEach(p=>p.classList.toggle("active",+p.dataset.d===day));
  };
  $("#tabs").innerHTML=days.map(d=>`<button class="pill" data-d="${d}">Hari ${d}</button>`).join("");
  $$(".tabs .pill").forEach(p=>p.onclick=()=>{day=+p.dataset.d;drawS();});
  $("#cari").oninput=drawS; drawS();
  $("#speakers").innerHTML=s.speakers.map(x=>`<div class="spk"><div class="avatar">${x.n.replace("Dr. ","").split(" ").map(w=>w[0]).join("")}</div><b>${x.n}</b><br><small>${x.r}</small></div>`).join("");
  $("#others").innerHTML=SEM.filter(x=>x.id!==s.id).map(cardHTML).join("");

  let sel=null, qty=1, disc=0;
  const tk=()=>s.tickets.find(t=>t.id===sel);
  const sum=()=>{ const t=tk(), c=t?calc(t,qty,disc):{sub:0,d:0,total:0};
    $("#s-tiket").textContent=t?`${t.name} × ${qty}`:"—"; $("#s-sub").textContent=rp(c.sub); $("#s-disc").textContent="−"+rp(c.d); $("#s-total").textContent=rp(c.total); };
  const drawT=()=>{
    $("#tickets").innerHTML=s.tickets.map(t=>`<button type="button" class="tk ${sel===t.id?"sel":""} ${left(s,t)<=0?"out":""}" data-id="${t.id}" ${left(s,t)<=0?"disabled":""}>
      <span class="price">${rp(t.price)}</span><b>${t.name}</b><ul>${t.perks.map(p=>`<li>${p}</li>`).join("")}</ul>
      <span class="left">${left(s,t)>0?"Sisa "+left(s,t)+" kursi":"Habis terjual"}</span></button>`).join("");
    $$(".tk").forEach(b=>b.onclick=()=>{sel=b.dataset.id;qty=Math.min(qty,left(s,tk()));$("#qty").textContent=qty;drawT();sum();});
  };
  drawT(); sum();
  $("#plus").onclick=()=>{ if(!tk()) return toast("Pilih jenis tiket dulu"); if(qty<Math.min(5,left(s,tk()))) qty++; else toast("Maksimal 5 tiket atau sesuai sisa kuota"); $("#qty").textContent=qty; sum(); };
  $("#min").onclick=()=>{ if(qty>1) qty--; $("#qty").textContent=qty; sum(); };
  $("#apply").onclick=()=>{ const c=$("#promo").value.trim().toUpperCase(), m=$("#promo-msg");
    if(PROMOS[c]){disc=PROMOS[c];m.textContent=`Kode berlaku: diskon ${disc*100}%`;m.className="ok";}
    else{disc=0;m.textContent="Kode tidak dikenal";m.className="err";} sum(); };
  const rules={
    nama:v=>v.trim().length>=3||"Isi nama minimal 3 huruf",
    email:v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)||"Format email belum benar",
    hp:v=>/^(\+62|62|0)8\d{8,11}$/.test(v.replace(/[\s-]/g,""))||"Nomor WhatsApp harus diawali 08 atau +62",
    instansi:v=>v.trim().length>=2||"Isi nama instansi atau kampus"};
  $("#form").onsubmit=e=>{ e.preventDefault(); let ok=true;
    Object.keys(rules).forEach(n=>{const el=e.target[n],r=rules[n](el.value);el.classList.toggle("bad",r!==true);el.parentElement.querySelector(".err").textContent=r===true?"":r;if(r!==true)ok=false;});
    if(!sel){toast("Pilih jenis tiket dulu");ok=false;} if(!ok) return;
    const p={sem:s.id,tid:sel,qty,disc,nama:e.target.nama.value.trim(),email:e.target.email.value.trim(),hp:e.target.hp.value.trim(),instansi:e.target.instansi.value.trim()};
    try{sessionStorage.setItem(PEND,JSON.stringify(p));}catch(x){}
    location.href="pembayaran.html"; };
},

pay(){
  let p=null; try{p=JSON.parse(sessionStorage.getItem(PEND));}catch(e){}
  const s=p&&byId(p.sem), t=s&&s.tickets.find(x=>x.id===p.tid);
  if(!t){ $("#main").innerHTML=`<h2>Belum ada pesanan</h2><p style="margin-bottom:1rem">Pilih seminar dan tiket dulu sebelum membayar.</p><a class="btn primary" href="index.html#seminar">Pilih seminar</a>`; return; }
  const c=calc(t,p.qty,p.disc);
  $("#sum").innerHTML=`<div><span>Seminar</span><b>${s.title}</b></div><div><span>Tiket</span><b>${t.name} × ${p.qty}</b></div><div><span>Peserta</span><b>${p.nama}</b></div>
   <div><span>Subtotal</span><b>${rp(c.sub)}</b></div><div><span>Diskon</span><b>−${rp(c.d)}</b></div><div class="total"><span>Total bayar</span><b>${rp(c.total)}</b></div>`;
  ["q-total","d-total","c-total"].forEach(i=>$("#"+i).textContent=rp(c.total));
  let m="qris", timer, secs;
  const startQR=()=>{ drawQR($("#qr"),"TSN|"+s.id+"|"+t.id+"|"+c.total+"|"+Date.now()); secs=900; $("#q-new").hidden=true; clearInterval(timer);
    timer=setInterval(()=>{ secs--; $("#q-time").textContent=String(Math.floor(secs/60)).padStart(2,"0")+":"+String(secs%60).padStart(2,"0");
      if(secs<=0){clearInterval(timer);$("#q-time").textContent="habis";$("#q-new").hidden=false;} },1000); };
  $("#q-new").onclick=startQR;
  const showM=()=>{ $$(".method").forEach(x=>x.classList.toggle("sel",x.dataset.m===m)); METHODS.forEach(x=>$("#p-"+x.id).hidden=x.id!==m);
    $("#confirm").textContent=m==="cash"?"Buat pesanan (bayar di loket)":"Saya sudah membayar"; };
  $("#methods").innerHTML=METHODS.map(x=>`<label class="method" data-m="${x.id}"><input type="radio" name="m" ${x.id===m?"checked":""}><span class="logo-m ${x.cls}">${x.ic}</span><div><b>${x.name}</b><span>${x.desc}</span></div></label>`).join("");
  $$(".method").forEach(x=>x.onclick=()=>{m=x.dataset.m;showM();});
  showM(); startQR();
  $("#d-copy").onclick=()=>{ try{navigator.clipboard.writeText($("#d-num").textContent.replace(/-/g,""));}catch(e){} toast("Nomor DANA disalin"); };
  $("#confirm").onclick=()=>{
    if(m==="dana"&&!/^(\+62|62|0)8\d{8,11}$/.test($("#d-from").value.replace(/[\s-]/g,""))){ $("#d-err").textContent="Isi nomor DANA pengirim (08xxxxxxxxxx)"; return; }
    if(m==="qris"&&secs<=0) return toast("QR kedaluwarsa, buat QR baru dulu");
    if(p.qty>left(s,t)) return toast("Kuota tidak cukup lagi");
    const o={code:"TSN-"+Math.random().toString(36).slice(2,8).toUpperCase(),sem:s.id,tid:t.id,qty:p.qty,nama:p.nama,email:p.email,total:c.total,
      method:m,status:m==="cash"?"menunggu":"lunas",at:new Date().toLocaleString("id-ID")};
    state.sold[s.id+":"+t.id]=(state.sold[s.id+":"+t.id]||0)+p.qty; state.orders.unshift(o); save();
    try{sessionStorage.removeItem(PEND);}catch(e){}
    location.href="tiket-saya.html?baru="+o.code; };
},

mine(){
  const baru=new URLSearchParams(location.search).get("baru");
  if(baru) $("#hello").textContent="Pesanan berhasil dibuat. Tiketmu ada di bawah.";
  const draw=()=>{
    $("#mine").innerHTML=state.orders.length?state.orders.map(o=>{ const s=byId(o.sem), t=s.tickets.find(x=>x.id===o.tid);
      return `<div class="eticket ${o.code===baru?"new":""}"><span class="st ${o.status}">${o.status==="lunas"?"Lunas":"Menunggu pembayaran"}</span>
      <h3 style="margin:.6rem 0 .2rem">${s.title}</h3><p>${t.name} × ${o.qty} · ${METHODS.find(x=>x.id===o.method).name}</p>
      <p>${fmtDate(s.date)} · ${s.place}</p><div class="code">${o.code}</div><p><b>${o.nama}</b> · ${o.email}</p>
      <div class="qrs"><canvas width="29" height="29" data-code="${o.code}"></canvas></div>
      <div class="row"><b>${rp(o.total)}</b><span>
        ${o.status==="menunggu"?`<button class="linkbtn pay" data-pay="${o.code}">Simulasi bayar di loket</button>`:""}
        <button class="linkbtn del" data-del="${o.code}">Batalkan</button></span></div></div>`; }).join("")
      :`<p class="empty">Belum ada tiket. <a href="index.html#seminar" style="color:var(--blue);font-weight:700">Pilih seminar</a> untuk memesan.</p>`;
    $$("canvas[data-code]").forEach(cv=>drawQR(cv,cv.dataset.code));
    $$("[data-pay]").forEach(b=>b.onclick=()=>{ state.orders.find(o=>o.code===b.dataset.pay).status="lunas"; save(); draw(); toast("Pembayaran di loket tercatat"); });
    $$("[data-del]").forEach(b=>b.onclick=()=>{ const i=state.orders.findIndex(o=>o.code===b.dataset.del), o=state.orders[i];
      if(!confirm("Batalkan tiket "+o.code+"?")) return; state.sold[o.sem+":"+o.tid]-=o.qty; state.orders.splice(i,1); save(); renderNav(); draw(); toast("Tiket dibatalkan, kuota dikembalikan"); });
  };
  draw();
}};

renderNav();
(pages[document.body.dataset.page]||(()=>{}))();
