const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement;

// Loading screen
let load=0;const loaderBar=$("#loaderBar"),loaderText=$("#loaderText"),loader=$("#loader");
const loading=setInterval(()=>{load+=Math.ceil(Math.random()*12);load=Math.min(load,100);loaderBar.style.width=load+"%";loaderText.textContent=load+"%";if(load>=100){clearInterval(loading);setTimeout(()=>loader.classList.add("hide"),450)}},90);

// Cursor glow
const dot=$(".cursor-dot"),ring=$(".cursor-ring"),glow=$(".mouse-glow");
window.addEventListener("pointermove",e=>{const x=e.clientX,y=e.clientY;dot.style.left=ring.style.left=glow.style.left=x+"px";dot.style.top=ring.style.top=glow.style.top=y+"px"});

// Particles background
const canvas=$("#particleCanvas"),ctx=canvas.getContext("2d");let particles=[];
function resize(){canvas.width=innerWidth;canvas.height=innerHeight;particles=Array.from({length:Math.min(90,Math.floor(innerWidth/18))},()=>({x:Math.random()*canvas.width,y:Math.random()*canvas.height,vx:(Math.random()-.5)*.45,vy:(Math.random()-.5)*.45,r:Math.random()*1.8+0.5}))}
function draw(){ctx.clearRect(0,0,canvas.width,canvas.height);particles.forEach((p,i)=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>canvas.width)p.vx*=-1;if(p.y<0||p.y>canvas.height)p.vy*=-1;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle="rgba(147,197,253,.65)";ctx.fill();for(let j=i+1;j<particles.length;j++){const q=particles[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<120){ctx.strokeStyle=`rgba(99,102,241,${(1-d/120)*.16})`;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke()}}});requestAnimationFrame(draw)}
resize();draw();addEventListener("resize",resize);

// Nav, scroll progress, active section
const header=$("#siteHeader"),progress=$("#scrollProgress"),backTop=$("#backTop"),navLinks=$$(".nav a");
function onScroll(){const h=document.documentElement;const sc=h.scrollTop;progress.style.width=sc/(h.scrollHeight-h.clientHeight)*100+"%";header.classList.toggle("scrolled",sc>18);backTop.classList.toggle("show",sc>600);let current="home";$$("main section[id]").forEach(sec=>{if(scrollY>=sec.offsetTop-160)current=sec.id});navLinks.forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+current))}
addEventListener("scroll",onScroll);onScroll();backTop.onclick=()=>scrollTo({top:0,behavior:"smooth"});

// Mobile menu
const menuBtn=$("#menuBtn"),mainNav=$("#mainNav");menuBtn.onclick=()=>{menuBtn.classList.toggle("open");mainNav.classList.toggle("open")};navLinks.forEach(a=>a.onclick=()=>{menuBtn.classList.remove("open");mainNav.classList.remove("open")});

// Theme and accent
$("#themeBtn").onclick=()=>{const light=root.dataset.theme==="light";root.dataset.theme=light?"dark":"light";$("#themeBtn i").className=light?"fa-solid fa-moon":"fa-solid fa-sun";toast(light?"Dark mode aktif":"Light mode aktif")};
$$(".theme-swatches button").forEach(btn=>btn.onclick=()=>{$$(".theme-swatches button").forEach(b=>b.classList.remove("active"));btn.classList.add("active");root.dataset.accent=btn.dataset.accent;toast(`Tema ${btn.dataset.accent} aktif`)});

// Typing effect
const roles=["AI Engineer","Machine Learning Engineer","Computer Vision Engineer","Deep Learning Engineer","Full Stack Developer","Backend Developer","Software Engineer"];
let ri=0,ci=0,del=false;const typed=$("#typedText");
setInterval(()=>{const word=roles[ri];typed.textContent=word.slice(0,ci);if(!del&&ci++===word.length+8)del=true;if(del&&ci--===0){del=false;ri=(ri+1)%roles.length}},75);

// Reveal and counters
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("show");if(e.target.matches(".skill-item"))e.target.classList.add("show");if(e.target.querySelector?.("[data-count]"))animateCounts(e.target);io.unobserve(e.target)}}),{threshold:.16});
$$(".reveal,.skill-item,.stats-grid").forEach(el=>io.observe(el));
function animateCounts(scope){$$("[data-count]",scope).forEach(el=>{const target=+el.dataset.count;let n=0;const t=setInterval(()=>{n+=Math.max(1,Math.ceil(target/32));el.textContent=Math.min(n,target);if(n>=target)clearInterval(t)},28)})}

// Tilt cards
$$(".tilt-card").forEach(card=>{card.addEventListener("pointermove",e=>{const r=card.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform=`perspective(900px) rotateX(${y*-8}deg) rotateY(${x*8}deg) translateY(-4px)`});card.addEventListener("pointerleave",()=>card.style.transform="")});

// Filter helpers
function setupFilter({search,filters,items}){const input=$(search),wrap=$(filters),cards=$$(items);function apply(){const q=input.value.toLowerCase();const active=$("button.active",wrap).dataset.filter;cards.forEach(c=>{const hay=(c.dataset.title||c.textContent).toLowerCase();const cat=c.dataset.category||"";c.classList.toggle("hidden",!(hay.includes(q)&&(active==="all"||cat.includes(active))))})}input.addEventListener("input",apply);$$("button",wrap).forEach(b=>b.onclick=()=>{$$("button",wrap).forEach(x=>x.classList.remove("active"));b.classList.add("active");apply()})}
setupFilter({search:"#projectSearch",filters:"#projectFilters",items:".project-card"});
setupFilter({search:"#certSearch",filters:"#certFilters",items:".cert-card"});

// Blog search
$("#blogSearch").addEventListener("input",e=>{const q=e.target.value.toLowerCase();$$(".blog-card").forEach(c=>c.classList.toggle("hidden",!c.dataset.title.toLowerCase().includes(q)))});

// Modal: project case study and certificates
const modal=$("#detailModal"),modalContent=$("#modalContent");
function openModal(html){modalContent.innerHTML=html;modal.classList.add("show");modal.setAttribute("aria-hidden","false")}
function closeModal(){modal.classList.remove("show");modal.setAttribute("aria-hidden","true")}
modal.addEventListener("click",e=>{if(e.target===modal||e.target.closest("[data-close]"))closeModal()});
$$("[data-project]").forEach(btn=>btn.onclick=()=>openModal(`<h2>${btn.dataset.project}</h2><p>Case study project ini disusun untuk menampilkan alur lengkap: overview, problem, solution, architecture, features, performance, challenges, dan lessons learned.</p><ul><li><b>Problem:</b> kebutuhan sistem yang cepat, aman, dan mudah digunakan.</li><li><b>Solution:</b> UI premium, struktur data rapi, validasi, dan pengalaman pengguna yang responsif.</li><li><b>Tech:</b> HTML, CSS, JavaScript, AI/Web/Security stack sesuai kategori project.</li><li><b>Next step:</b> hubungkan GitHub, live demo, screenshot asli, dan video demo.</li></ul>`));
$$(".cert-card").forEach(c=>c.onclick=()=>openModal(`<h2>${c.dataset.title}</h2><p>Preview sertifikat digital untuk <b>${c.dataset.title}</b>. Nanti bagian ini bisa diganti dengan gambar sertifikat asli.</p><div class="cert-card" style="margin-top:18px;min-height:260px"><span>Bintang Ahmad</span><h3>${c.dataset.title}</h3><p>Verified Certificate · Portfolio Gallery</p></div>`));

// Command palette / global search
const command=$("#commandPalette"),commandInput=$("#commandInput"),commandList=$("#commandList");
const commands=[
  ["Home","#home"],["About","#about"],["Skills","#skills"],["Experience","#experience"],["Projects","#projects"],["Certificates","#certificates"],["Services","#services"],["Achievements","#achievements"],["Blog","#blog"],["Contact","#contact"],
  ["Pay Easy Project","#projects"],["AES vs RSA Project","#projects"],["YOLOv12 Weather Project","#projects"],["Machine Learning Certificate","#certificates"]
];
function renderCommands(q=""){commandList.innerHTML=commands.filter(([t])=>t.toLowerCase().includes(q.toLowerCase())).map(([t,h])=>`<button class="command-item" data-href="${h}">${t}<br><small>${h}</small></button>`).join("")||`<div class="command-item">Tidak ada hasil</div>`}
function openCommand(){renderCommands();command.classList.add("show");commandInput.focus()}
function closeCommand(){command.classList.remove("show")}
$("#searchBtn").onclick=openCommand;commandInput.oninput=e=>renderCommands(e.target.value);commandList.onclick=e=>{const item=e.target.closest("[data-href]");if(item){closeCommand();location.hash=item.dataset.href}};
addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();openCommand()}if(e.key==="Escape"){closeCommand();closeModal()}});
command.addEventListener("click",e=>{if(e.target===command)closeCommand()});

// Contact validation and toast
$("#contactForm").addEventListener("submit",e=>{e.preventDefault();let ok=true;$$(".field",e.target).forEach(f=>{const el=$("input,textarea",f);const bad=!el.checkValidity();f.classList.toggle("error",bad);if(bad)ok=false});toast(ok?"Pesan berhasil divalidasi. Sambungkan EmailJS untuk kirim asli.":"Cek lagi form kamu ya.")});
$("#downloadCv").onclick=()=>toast("Tambahkan file CV asli, lalu tombol ini bisa diarahkan ke file tersebut.");
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(window.__toast);window.__toast=setTimeout(()=>t.classList.remove("show"),2800)}

// Tiny language chart
function drawChart(){const c=$("#langChart");if(!c)return;const g=c.getContext("2d"),data=[["JavaScript",86,"#facc15"],["Python",92,"#3b82f6"],["TypeScript",78,"#6366f1"],["CSS",88,"#8b5cf6"]];g.clearRect(0,0,c.width,c.height);g.font="15px Inter";data.forEach((d,i)=>{const y=34+i*44;g.fillStyle="rgba(255,255,255,.72)";g.fillText(d[0],18,y);g.fillStyle="rgba(255,255,255,.11)";round(g,150,y-15,330,18,9);g.fill();g.fillStyle=d[2];round(g,150,y-15,330*d[1]/100,18,9);g.fill();g.fillStyle="rgba(255,255,255,.75)";g.fillText(d[1]+"%",492,y)})}
function round(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
drawChart();addEventListener("resize",drawChart);

// Testimonials
const quotes=[
  ["“Bintang cepat memahami kebutuhan, desainnya rapi, dan hasil akhirnya terasa profesional.”","Project Partner","Web Collaboration"],
  ["“Pendekatannya detail: dari UI, validasi, sampai alur pengguna diperhatikan.”","Team Mate","Software Project"],
  ["“Suka karena hasilnya bukan sekadar jalan, tapi juga enak dipakai.”","Client","Prototype Build"]
];let qi=0;setInterval(()=>{qi=(qi+1)%quotes.length;$("#testimonialCard").innerHTML=`<div class="stars">★★★★★</div><p>${quotes[qi][0]}</p><div><strong>${quotes[qi][1]}</strong><span> ${quotes[qi][2]}</span></div>`},4200);

$("#year").textContent=new Date().getFullYear();
if("serviceWorker" in navigator){/* ready for future PWA registration */}
