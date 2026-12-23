// reveal on scroll
const rv=[...document.querySelectorAll('.rv')];
function reveal(){
  if(!('IntersectionObserver' in window)){rv.forEach(e=>e.classList.add('in'));return}
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
  rv.forEach(e=>{if(!e.classList.contains('in'))io.observe(e)});
}
reveal();
// typing text
const ty=document.getElementById('type');
if(ty){
  const words=['software development','web technologies','ethical hacking','secure code'];
  let w=0,c=0,del=false;
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){ty.textContent=words[0]}
  else(function tick(){
    const word=words[w];
    ty.textContent=word.slice(0,c);
    if(!del&&c===word.length){del=true;return setTimeout(tick,1400)}
    if(del&&c===0){del=false;w=(w+1)%words.length}
    c+=del?-1:1;setTimeout(tick,del?40:80);
  })();
}
// contact form (demo)
const cf=document.getElementById('form');
if(cf)cf.onsubmit=e=>{e.preventDefault();document.getElementById('ok').textContent='Thanks, '+document.getElementById('name').value+'! Your message was sent.';cf.reset()};

// page switching (one HTML file, five pages)
function route(){
  let v=(location.hash||'#home').slice(1);
  if(!document.getElementById('v-'+v))v='home';
  document.querySelectorAll('.view').forEach(s=>{
    s.hidden=s.id!=='v-'+v;
    if(!s.hidden){
      document.body.dataset.who=s.dataset.who;
      s.querySelectorAll('.rv').forEach(e=>setTimeout(()=>e.classList.add('in'),60));
    }
  });
  document.querySelectorAll('nav ul a').forEach(a=>{
    if(a.getAttribute('href')==='#'+v)a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  scrollTo(0,0);
}
addEventListener('hashchange',route);
route();
