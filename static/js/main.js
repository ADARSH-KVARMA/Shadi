const $=s=>document.querySelector(s),fx=$('#fx');
const MAP=WEDDING.map;
$('#map').href=MAP;

const FN=WEDDING.events;
$('#fns').innerHTML=FN.map((f,i)=>`<button class="fn rv ${i%2?'fr':'fl'}" data-i="${i}"><span class="ic">${f.ic}</span><h3>${f.n}</h3><div class="when">${f.d}<br>${f.t}</div><span class="tap">विवरण देखें ›</span></button>`).join('');

// popup
const sh=$('#sh'),bx=$('#bx');
function pop(html,mid){bx.innerHTML='<button class="x" aria-label="बंद करें">×</button>'+html;sh.classList.toggle('mid',!!mid);sh.classList.add('on');document.body.classList.add('lock');bx.querySelector('.x').onclick=close}
function close(){sh.classList.remove('on');if(document.body.classList.contains('in'))document.body.classList.remove('lock')}
sh.onclick=e=>{if(e.target===sh)close()};addEventListener('keydown',e=>{if(e.key==='Escape')close()});
function toast(m){const t=$('#tst');t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),2600)}

$('#fns').onclick=e=>{const b=e.target.closest('.fn');if(!b)return;const f=FN[b.dataset.i];
 pop(`<span class="big">${f.ic}</span><h3>${f.n}</h3><p><b>${f.d}</b><br>${f.t}</p><p>📍 ${f.p}</p><p>👗 परिधान: ${f.dc}</p>
 <a class="btn" target="_blank" rel="noopener" href="${f.map}">मैप देखें</a>
 <button class="btn alt" onclick="cal(${b.dataset.i})">कैलेंडर में जोड़ें</button>`)};
function cal(i){const f=FN[i];const ics=`BEGIN:VCALENDAR\nVERSION:2.0\nBEGIN:VEVENT\nSUMMARY:${f.n} - पंकज संग काजल\nDTSTART:${f.s}\nDTEND:${f.e}\nLOCATION:${f.p.replace(/,/g,'\\,')}\nEND:VEVENT\nEND:VCALENDAR`;
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));a.download='wedding-'+i+'.ics';a.click();toast('कैलेंडर फ़ाइल तैयार 📅')}

// photo lightbox
$('#car').onclick=e=>{const s=e.target.closest('.slide');if(!s)return;pop(`<img src="${s.querySelector('img').src}" alt=""><h3>${s.querySelector('p').textContent}</h3>`,1)};

// rsvp
document.querySelectorAll('[data-r]').forEach(b=>b.onclick=ev=>{
 const y=b.dataset.r==='yes';burst(ev.clientX,ev.clientY,60);
 pop(`<span class="big">${y?'🎊':'🙏'}</span><h3>${y?'बहुत धन्यवाद!':'शुक्रिया!'}</h3><p>${y?'आपके आने से हमारी खुशी दोगुनी हो जाएगी।':'आपका प्यार और आशीर्वाद हमारे साथ है।'}</p><p style="font-family:var(--serif);font-style:italic;color:var(--wine)">– पंकज &amp; काजल</p>`,1)});
$('#share').onclick=()=>{const d={title:'पंकज संग काजल',text:'शुभ विवाह · 7 दिसंबर 2026 · जबलपुर। आप सभी सादर आमंत्रित हैं!',url:location.href};
 if(navigator.share)navigator.share(d).catch(()=>{});else{navigator.clipboard&&navigator.clipboard.writeText(location.href);toast('लिंक कॉपी हो गया 🔗')}};

// effects
const R=(a,b)=>a+Math.random()*(b-a);
function petals(n){for(let i=0;i<n;i++)setTimeout(()=>{const p=document.createElement('span');p.className='pt';p.textContent=['🌸','🌼','🏵️','🌺'][i%4];
 p.style.cssText=`left:${R(0,96)}vw;--s:${R(16,28)}px;--d:${R(7,12)}s`;fx.appendChild(p);setTimeout(()=>p.remove(),12500)},i*260)}
function burst(x,y,n=50){const c=['#c9a24a','#b3122b','#f2c200','#fff','#e85d75'];for(let i=0;i<n;i++){const s=document.createElement('i');s.className='cf';const a=R(0,6.28),r=R(80,220);
 s.style.cssText=`--x:${x}px;--y:${y}px;--c:${c[i%5]};--dx:${Math.cos(a)*r}px;--dy:${Math.sin(a)*r+80}px`;fx.appendChild(s);setTimeout(()=>s.remove(),1500)}}
$('#hero').addEventListener('pointerdown',e=>{const h=document.createElement('span');h.className='hrt';h.textContent=['❤️','💛','🌸'][Math.floor(R(0,3))];
 h.style.cssText=`--x:${e.clientX-13}px;--y:${e.clientY-13}px`;fx.appendChild(h);setTimeout(()=>h.remove(),1700)});

// music
const aud=$('#aud'),mus=$('#mus');let fade;
function play(){aud.volume=0;aud.play().then(()=>{mus.textContent="❚❚";mus.classList.add('pl');clearInterval(fade);fade=setInterval(()=>{aud.volume=Math.min(.5,aud.volume+.025);if(aud.volume>=.5)clearInterval(fade)},150)}).catch(()=>{})}
mus.onclick=()=>{if(aud.paused)play();else{aud.pause();mus.textContent="♪";mus.classList.remove('pl')}};

// open
$('#openBtn').onclick=e=>{const r=e.target.getBoundingClientRect();burst(r.left+r.width/2,r.top,70);
 $('#cover').classList.add('open');play();
 setTimeout(()=>{document.body.classList.remove('lock');document.body.classList.add('in');petals(16);toast('आपका स्वागत है 🙏')},1500);
 setTimeout(()=>petals(10),14000)};

// countdown (7 Dec 2026, 7 PM IST)
const T=new Date("2026-12-07T19:00:00+05:30"),cd=$('#cd');
function tick(){const s=Math.max(0,Math.floor((T-Date.now())/1000));
 const v=[[Math.floor(s/86400),'दिन'],[Math.floor(s%86400/3600),'घंटे'],[Math.floor(s%3600/60),'मिनट'],[s%60,'सेकंड']];
 cd.innerHTML=v.map(x=>`<div><b>${x[0]}</b><small>${x[1]}</small></div>`).join('')}
tick();setInterval(tick,1000);

// reveal, progress bar, carousel
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('show');io.unobserve(x.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
addEventListener('scroll',()=>{$('#prog').style.width=(scrollY/(document.documentElement.scrollHeight-innerHeight)*100)+'%'},{passive:true});
const car=$('#car'),dots=[...document.querySelectorAll('#dots i')];let auto;
car.addEventListener('scroll',()=>{const i=Math.round(car.scrollLeft/(car.scrollWidth/dots.length));dots.forEach((d,k)=>d.classList.toggle('on',k===i))},{passive:true});
auto=setInterval(()=>{if(sh.classList.contains('on'))return;const w=car.scrollWidth/dots.length,i=Math.round(car.scrollLeft/w);car.scrollTo({left:((i+1)%dots.length)*w,behavior:'smooth'})},3500);
