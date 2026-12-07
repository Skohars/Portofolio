const DATA = {
  nama: "Abdul Ghani",
  foto: "foto/Foto Profil lamaran kerja.png",                       // contoh: "foto/saya.jpg" (kosong = tampil inisial)
  roles: ["Mahasiswa Sistem Informasi", "Flutter & Web Developer", "IT Problem Solver"],
  tagline: "Mahasiswa yang suka membangun aplikasi, menganalisis sistem informasi, dan memecahkan masalah teknis dari software sampai hardware. Mencari kesempatan magang untuk belajar dan berkontribusi di dunia kerja.",
  tentang: [
    "Saya mahasiswa Sistem Informasi di Universitas Pamulang Serang. Di kampus saya belajar analisis dan perancangan sistem (UML, BPMN), data warehouse, dan audit sistem informasi.",
    "Di luar kuliah, saya membangun aplikasi mobile dengan Flutter dan backend PHP/MySQL, membuat website dengan HTML, CSS, dan JavaScript, serta memperbaiki laptop dan perangkat Android. Saya juga mengelola usaha digital sendiri, jadi terbiasa bertanggung jawab pada layanan pelanggan dan keamanan akun."
  ],
  info: [["Nama lengkap","Abdul Ghani"],["Kampus","Universitas Pamulang Serang"],["Jurusan","Sistem Informasi"],["Lokasi","Serang, Banten"],["Status","Terbuka untuk magang & proyek"]],
  skill: [
    {judul:"Pemrograman", warna:"#3B82F6", items:[["Flutter & Dart",75],["PHP & MySQL",70],["HTML & CSS",85],["JavaScript",70]]},
    {judul:"Sistem & Analisis", warna:"#8B5CF6", items:[["UML & BPMN",75],["Analisis proses bisnis",70],["Data warehouse",65],["Audit sistem informasi",60]]},
    {judul:"Hardware & Tools", warna:"#FB923C", items:[["Troubleshooting laptop",80],["Android tinkering",75],["Google Apps Script",65],["XAMPP & phpMyAdmin",70]]},
    {judul:"Soft skill", warna:"#34D399", items:[["Problem solving",85],["Belajar mandiri",90],["Wirausaha digital",80],["Layanan pelanggan",75]]}
  ],
  proyek: [
    {judul:"Aplikasi Gacha Blue Archive", kat:"Mobile", warna:"#3B82F6", tech:["Flutter","Dart","PHP","MySQL"],
     desk:"Aplikasi gacha dengan login dan inventori, terhubung ke backend PHP/MySQL.",
     fitur:["Login pengguna lewat REST API PHP","Gacha dengan tingkat kelangkaan (rarity)","Inventori karakter tersimpan di database MySQL"], link:""},
    {judul:"Aplikasi Toko Ban", kat:"Mobile", warna:"#22D3EE", tech:["Flutter","PHP REST API","MySQL"],
     desk:"Aplikasi toko ban dengan enam jenis ban dan pengaturan jumlah pembelian.",
     fitur:["Katalog enam jenis ban","Kontrol jumlah barang","Backend PHP REST API"], link:""},
    {judul:"Kalkulator & BMI Flutter", kat:"Mobile", warna:"#8B5CF6", tech:["Flutter","Dart"],
     desk:"Aplikasi kalkulator digital dan penghitung BMI dengan tampilan bertema.",
     fitur:["Kalkulator digital","Penghitung BMI","Antarmuka bertema Blue Archive"], link:""},
    {judul:"E-Commerce Gadget “Shopping Aja”", kat:"Web", warna:"#F472B6", tech:["HTML","CSS"],
     desk:"Website toko gadget statis (ponsel, laptop, tablet) dengan desain bertema.",
     fitur:["Halaman produk ponsel, laptop, dan tablet","File index.html dan style.css terpisah","Tata letak responsif"], link:""},
    {judul:"TechSummit — Tiket Seminar", kat:"Web", warna:"#FACC15", tech:["HTML","CSS","JavaScript"],
     desk:"Website seminar multi-halaman dengan pemesanan tiket dan simulasi pembayaran.",
     fitur:["Empat seminar dengan jadwal dan pembicara","Pembayaran QRIS, DANA, dan cash (simulasi)","E-tiket tersimpan di localStorage"], link:""},
    {judul:"Audit Kebocoran Data Tokopedia 2020", kat:"Akademik", warna:"#FB923C", tech:["Audit SI","Studi kasus"],
     desk:"Makalah audit sistem informasi tentang kebocoran data Tokopedia tahun 2020.",
     fitur:["Analisis kasus dan temuan audit","Tugas individu mata kuliah Audit Sistem Informasi"], link:""},
    {judul:"BPMN Klaim Garansi Xiaomi", kat:"Akademik", warna:"#34D399", tech:["BPMN","Swimlane"],
     desk:"Makalah lima bab yang memodelkan proses klaim garansi purna jual Xiaomi.",
     fitur:["Diagram swimlane BPMN","Lima bab lengkap dengan daftar pustaka"], link:""},
    {judul:"Arsitektur Data Warehouse 2-Tier", kat:"Akademik", warna:"#3B82F6", tech:["Data Warehouse","Ritel"],
     desk:"Jurnal ilmiah tentang arsitektur data warehouse dua lapis pada transformasi digital ritel.",
     fitur:["22 referensi","Tabel dan analisis arsitektur"], link:""}
  ],
  pengalaman: [
    {th:"Saat ini", judul:"Mahasiswa Sistem Informasi", tempat:"Universitas Pamulang Serang", warna:"#3B82F6",
     desk:"Mempelajari analisis sistem, UML, BPMN, data warehouse, audit sistem informasi, dan pengembangan web."},
    {th:"Wirausaha", judul:"Pengelola Rental Akun Game", tempat:"Usaha mandiri", warna:"#FB923C",
     desk:"Mengelola operasional dan layanan pelanggan, menjaga keamanan akun, dan membuat otomasi dengan Google Apps Script."},
    {th:"Mandiri", judul:"Teknisi Laptop & Android", tempat:"Proyek pribadi", warna:"#34D399",
     desk:"Mendiagnosis dan memperbaiki laptop Lenovo ThinkPad dan Dell Inspiron, serta menganalisis masalah performa ponsel Android."},
    {th:"Mandiri", judul:"Pengembang Aplikasi & Web", tempat:"Proyek kuliah dan pribadi", warna:"#8B5CF6",
     desk:"Membangun aplikasi Flutter dengan backend PHP/MySQL dan website dengan HTML, CSS, dan JavaScript."}
  ],
  kontak: {
    teks:"Tertarik dengan kemampuan saya atau punya proyek? Hubungi lewat salah satu cara berikut, saya senang berdiskusi.",
    email:"emailkamu@gmail.com", wa:"6281234567890",
    sosial:[["GitHub","https://github.com/username","GH","#8B5CF6"],["LinkedIn","https://linkedin.com/in/username","in","#3B82F6"],["Instagram","https://instagram.com/username","IG","#F472B6"]]
  }
};

/* ================= KODE (tidak perlu diubah) ================= */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
let tt; const toast = m => { const t=$("#toast"); t.textContent=m; t.classList.add("show"); clearTimeout(tt); tt=setTimeout(()=>t.classList.remove("show"),2500); };

/* hero */
document.title = DATA.nama + " — Portofolio";
$("#h-nama").textContent = DATA.nama; $("#h-tag").textContent = DATA.tagline; $("#yr").textContent = new Date().getFullYear();
$("#avatar").innerHTML = DATA.foto ? `<img src="${DATA.foto}" alt="Foto ${DATA.nama}">` : `<b>${DATA.nama.split(" ").slice(0,2).map(w=>w[0]).join("")}</b>`;
let ri=0, ci=0, del=false;
(function type(){
  const w = DATA.roles[ri]; if(reduce){ $("#typed").textContent=w; return; }
  ci += del?-1:1; $("#typed").textContent = w.slice(0,ci); let d = del?40:85;
  if(!del && ci===w.length){ del=true; d=1500; } else if(del && ci===0){ del=false; ri=(ri+1)%DATA.roles.length; d=300; }
  setTimeout(type,d);
})();

/* tentang */
$("#about-t").innerHTML = DATA.tentang.map(p=>`<p>${p}</p>`).join("");
$("#info").innerHTML = DATA.info.map(([k,v])=>`<div><span>${k}</span><b>${v}</b></div>`).join("");
const nSkill = DATA.skill.reduce((a,g)=>a+g.items.length,0);
const stats = [[DATA.proyek.filter(p=>p.kat!=="Akademik").length,"Proyek aplikasi & web","#22D3EE"],[DATA.proyek.filter(p=>p.kat==="Akademik").length,"Karya tulis ilmiah","#FB923C"],[nSkill,"Skill yang dipelajari","#F472B6"],[DATA.pengalaman.length,"Peran & pengalaman","#FACC15"]];
$("#stats").innerHTML = stats.map(([n,l,c])=>`<div class="stat" style="--c:${c}"><b data-n="${n}">0</b><span>${l}</span></div>`).join("");

/* skill */
$("#skills").innerHTML = DATA.skill.map(g=>`<div class="sk rv" style="--c:${g.warna}"><h3>${g.judul}</h3>${
  g.items.map(([n,v])=>`<div class="it"><div><span>${n}</span><span>${v}%</span></div><div class="bar"><i style="--w:${v}%"></i></div></div>`).join("")}</div>`).join("");

/* proyek */
let kat = "Semua";
const kats = ["Semua", ...new Set(DATA.proyek.map(p=>p.kat))];
$("#chips").innerHTML = kats.map(k=>`<button class="pill ${k===kat?"on":""}" data-k="${k}">${k}</button>`).join("");
function drawCards(){
  $("#cards").innerHTML = DATA.proyek.map((p,i)=>({p,i})).filter(({p})=>kat==="Semua"||p.kat===kat).map(({p,i})=>
   `<button class="pc" data-i="${i}" style="--c:${p.warna}"><span class="tag">${p.kat}</span><h3>${p.judul}</h3><p>${p.desk}</p>
    <div class="tech">${p.tech.map(t=>`<span>${t}</span>`).join("")}</div><span class="more">Lihat detail →</span></button>`).join("");
  $$(".pc").forEach(c=>{
    c.onclick=()=>openModal(DATA.proyek[c.dataset.i]);
    if(reduce) return;
    c.onmousemove=e=>{ const r=c.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5; c.style.transform=`perspective(700px) rotateX(${-y*8}deg) rotateY(${x*8}deg) translateY(-4px)`; };
    c.onmouseleave=()=>c.style.transform="";
  });
  $$(".pill").forEach(b=>b.classList.toggle("on",b.dataset.k===kat));
}
$$(".pill").forEach(b=>b.onclick=()=>{ kat=b.dataset.k; drawCards(); });
drawCards();
function openModal(p){
  $("#m-k").textContent=p.kat; $("#m-k").style.setProperty("--c",p.warna); $("#m-j").textContent=p.judul; $("#m-d").textContent=p.desk;
  $("#m-f").innerHTML=p.fitur.map(f=>`<li>${f}</li>`).join(""); $("#m-t").innerHTML=p.tech.map(t=>`<span>${t}</span>`).join("");
  const l=$("#m-l"); l.hidden=!p.link; if(p.link) l.href=p.link;
  $("#modal").hidden=false; $("#m-x").focus();
}
const closeModal=()=>$("#modal").hidden=true;
$("#m-x").onclick=closeModal; $("#modal").onclick=e=>{ if(e.target.id==="modal") closeModal(); };
document.addEventListener("keydown",e=>{ if(e.key==="Escape") closeModal(); });

/* pengalaman */
$("#tl").innerHTML = DATA.pengalaman.map(x=>`<li class="rv" style="--c:${x.warna}"><span class="th">${x.th}</span><h3>${x.judul}</h3><span class="tp">${x.tempat}</span><p>${x.desk}</p></li>`).join("");

/* kontak */
const K = DATA.kontak; $("#k-teks").textContent = K.teks;
$("#links").innerHTML =
  `<button class="lk" id="copy" style="--c:#22D3EE"><i>@</i><span><small>Email (klik untuk salin)</small>${K.email}</span></button>
   <a class="lk" style="--c:#34D399" href="https://wa.me/${K.wa}?text=${encodeURIComponent("Halo "+DATA.nama+", saya melihat portofolio Anda.")}" target="_blank" rel="noopener"><i>WA</i><span><small>WhatsApp</small>Chat langsung</span></a>` +
  K.sosial.map(([n,u,ic,c])=>`<a class="lk" style="--c:${c}" href="${u}" target="_blank" rel="noopener"><i>${ic}</i><span><small>${n}</small>${u.replace("https://","")}</span></a>`).join("");
$("#copy").onclick=()=>{ try{navigator.clipboard.writeText(K.email);}catch(e){} toast("Email disalin"); };
$("#form").onsubmit=e=>{
  e.preventDefault(); const f=e.target; let ok=true;
  const rules={nama:v=>v.trim().length>=2||"Isi nama kamu",email:v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)||"Format email belum benar",pesan:v=>v.trim().length>=10||"Tulis pesan minimal 10 karakter"};
  for(const n in rules){ const r=rules[n](f[n].value); f[n].classList.toggle("bad",r!==true); f[n].parentElement.querySelector(".err").textContent=r===true?"":r; if(r!==true) ok=false; }
  if(!ok) return;
  const body=`${f.pesan.value}\n\nDari: ${f.nama.value} (${f.email.value})`;
  toast("Membuka aplikasi email…");
  location.href=`mailto:${K.email}?subject=${encodeURIComponent("Pesan dari portofolio: "+f.nama.value)}&body=${encodeURIComponent(body)}`;
};

/* tema, menu, cv */
const root=document.documentElement;
const setTheme=t=>{ root.dataset.theme=t; $("#theme").textContent=t==="dark"?"🌙":"☀️"; try{localStorage.setItem("pf_theme",t);}catch(e){} };
let saved=null; try{saved=localStorage.getItem("pf_theme");}catch(e){} setTheme(saved||"dark");
$("#theme").onclick=()=>setTheme(root.dataset.theme==="dark"?"light":"dark");
$("#burger").onclick=()=>$("#menu").classList.toggle("open"); $("#menu").onclick=()=>$("#menu").classList.remove("open");
$("#cv").onclick=()=>window.print();

/* muncul saat scroll, bar skill, hitung angka */
$$(".sec h2,.stats,.about>div").forEach(el=>el.classList.add("rv"));
const io=new IntersectionObserver(es=>es.forEach(en=>{
  if(!en.isIntersecting) return; const el=en.target; el.classList.add("in"); io.unobserve(el);
  el.querySelectorAll?.("[data-n]").forEach(b=>{ const n=+b.dataset.n; if(reduce){b.textContent=n;return;} let c=0; const s=setInterval(()=>{ c+=Math.max(1,Math.ceil(n/30)); if(c>=n){c=n;clearInterval(s);} b.textContent=c; },40); });
}),{threshold:.2});
$$(".rv").forEach(el=>io.observe(el));

/* scroll spy + progress */
const secs=$$("main section");
addEventListener("scroll",()=>{
  const h=document.documentElement; $("#bar").style.width=(scrollY/(h.scrollHeight-innerHeight)*100)+"%";
  let cur=secs[0].id; secs.forEach(s=>{ if(scrollY>=s.offsetTop-140) cur=s.id; });
  $$("#menu a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+cur));
},{passive:true});

/* latar jaringan partikel */
(function(){
  if(reduce) return; const cv=$("#bg"), c=cv.getContext("2d"); let W,H,P=[];
  const size=()=>{ W=cv.width=innerWidth; H=cv.height=innerHeight; P=Array.from({length:Math.min(70,Math.floor(W/20))},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4,c:["#22D3EE","#3B82F6","#8B5CF6","#F472B6","#FB923C"][Math.floor(Math.random()*5)]})); };
  size(); addEventListener("resize",size);
  (function loop(){
    c.clearRect(0,0,W,H);
    P.forEach((p,i)=>{ p.x+=p.vx; p.y+=p.vy; if(p.x<0||p.x>W)p.vx*=-1; if(p.y<0||p.y>H)p.vy*=-1;
      c.fillStyle=p.c; c.beginPath(); c.arc(p.x,p.y,2,0,6.3); c.fill();
      for(let j=i+1;j<P.length;j++){ const q=P[j], d=Math.hypot(p.x-q.x,p.y-q.y); if(d<130){ c.strokeStyle=p.c; c.globalAlpha=(1-d/130)*.35; c.beginPath(); c.moveTo(p.x,p.y); c.lineTo(q.x,q.y); c.stroke(); c.globalAlpha=1; } } });
    requestAnimationFrame(loop);
  })();
})();
