
/* ── CURSOR ── */
const cursor = document.getElementById('cursor');
const ring   = document.getElementById('cursorRing');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{
  mx=e.clientX;my=e.clientY;
  cursor.style.left=mx-5+'px';
  cursor.style.top=my-5+'px';
});
(function animateRing(){
  rx+=(mx-rx-18)*.12;
  ry+=(my-ry-18)*.12;
  ring.style.left=rx+'px';
  ring.style.top=ry+'px';
  requestAnimationFrame(animateRing);
})();
document.querySelectorAll('a,button').forEach(el=>{
  el.addEventListener('mouseenter',()=>{cursor.style.transform='scale(2.5)';ring.style.transform='scale(1.5)';ring.style.opacity='.2'});
  el.addEventListener('mouseleave',()=>{cursor.style.transform='scale(1)';ring.style.transform='scale(1)';ring.style.opacity='.5'});
});

/* ── HAMBURGER ── */
const ham=document.getElementById('hamburger');
const navLinks=document.getElementById('navLinks');
ham.addEventListener('click',()=>{
  ham.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
  ham.classList.remove('open');navLinks.classList.remove('open');
}));

/* ── NAV SCROLL ── */
window.addEventListener('scroll',()=>{
  document.querySelector('nav').style.background=
    window.scrollY>60?'rgba(8,12,20,.95)':'rgba(8,12,20,.7)';
});

/* ── TYPED TEXT ── */
const phrases=['Frontend Developer.','HTML & CSS Craftsman.','JavaScript Enthusiast.','React Developer.','Open to Opportunities.'];
let pi=0,ci=0,deleting=false;
const typedEl=document.getElementById('typed-text');
function type(){
  const phrase=phrases[pi];
  if(!deleting){
    typedEl.textContent=phrase.slice(0,++ci);
    if(ci===phrase.length){setTimeout(()=>{deleting=true;type()},1800);return}
  }else{
    typedEl.textContent=phrase.slice(0,--ci);
    if(ci===0){deleting=false;pi=(pi+1)%phrases.length}
  }
  setTimeout(type,deleting?45:80);
}
type();

/* =========================
   REAL GITHUB CALENDAR
========================= */

GitHubCalendar(".github-calendar", "rahulthombare123", {
  responsive: true,
  tooltips: true
});
/* ── REVEAL ── */
const obs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      const delay=e.target.dataset.delay||0;
      setTimeout(()=>e.target.classList.add('visible'),+delay);
    }
  });
},{threshold:.12});
document.querySelectorAll('.reveal').forEach((el,i)=>{
  el.dataset.delay=(i%3)*100;
  obs.observe(el);
});

/* ── SUBJECT PILLS ── */
const pills=document.querySelectorAll('.subject-pill');
const subjectInput=document.getElementById('subjectInput');
pills.forEach(p=>{
  p.addEventListener('click',()=>{
    pills.forEach(x=>x.classList.remove('active'));
    p.classList.add('active');
    subjectInput.value=p.dataset.val;
  });
});

/* ── CONTACT FORM ── */
const form=document.getElementById('contactForm');
const sendBtn=document.getElementById('sendBtn');
const formSuccess=document.getElementById('formSuccess');

function showErr(id,show){document.getElementById(id).style.display=show?'block':'none'}

form&&form.addEventListener('submit',async e=>{
  e.preventDefault();
  let valid=true;
  const name=document.getElementById('name'),email=document.getElementById('email'),msg=document.getElementById('message');
  showErr('nameErr',!name.value.trim());if(!name.value.trim())valid=false;
  showErr('emailErr',!email.value.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/));if(!email.value.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/))valid=false;
  showErr('msgErr',!msg.value.trim());if(!msg.value.trim())valid=false;
  if(!valid)return;

  sendBtn.disabled=true;
  sendBtn.innerHTML='Sending… <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>';

  try{
    const res=await fetch(form.action,{
      method:'POST',
      body:new FormData(form),
      headers:{Accept:'application/json'}
    });
    if(res.ok){
      form.style.display='none';
      formSuccess.style.display='block';
    }else{
      throw new Error('failed');
    }
  }catch{
    sendBtn.disabled=false;
    sendBtn.innerHTML='Send Message <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>';
    alert('Oops! Something went wrong. Please email me directly at rahul@example.com');
  }
});

