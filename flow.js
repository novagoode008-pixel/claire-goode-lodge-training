function enquiry(form,channel){const f=new FormData(form),get=k=>String(f.get(k)||'').trim();const text=`Hi Claire, I'm ${get('manager')} from ${get('lodge')} in ${get('location')}. Could you share availability and a quote for the Intuitive Flow Intensive?\nTeam: ${get('team')} therapist(s)\nDates: ${get('dates')||'Flexible'}${get('goals')?'\nTraining goals: '+get('goals'):''}`;return (channel==='mail'?'mailto:info@clairemassage.co.za?subject=Team%20training%20enquiry&body=':'https://wa.me/27823850915?text=')+encodeURIComponent(text)}document.querySelector('form').addEventListener('submit',e=>{e.preventDefault();location.href=enquiry(e.target,e.submitter?.value)});
if(window.gsap){gsap.matchMedia().add('(prefers-reduced-motion: no-preference)',()=>{
const targets=document.querySelectorAll('.intro > *, .lead .copy > *');gsap.from(targets,{opacity:0,y:20,duration:.72,stagger:.09,ease:'power3.out',clearProps:'opacity,transform'});
const image=document.querySelector('.hero .bg');if(image)gsap.from(image,{scale:1.065,duration:2.6,ease:'power2.out',clearProps:'transform'});
const observer=new IntersectionObserver(items=>items.forEach(item=>{if(!item.isIntersecting)return;observer.unobserve(item.target);if(!matchMedia('(prefers-reduced-motion: reduce)').matches)gsap.from(item.target,{y:24,opacity:.35,duration:.7,ease:'power2.out',clearProps:'opacity,transform'});}),{threshold:.06});
document.querySelectorAll('section:not(.lead):not(#lodges) .copy, .steps article, .chapter article, blockquote, .contact>div').forEach(el=>observer.observe(el));return ()=>observer.disconnect();});}

(()=>{const box=document.querySelector('#testimonials');if(!box)return;const slides=[...box.querySelectorAll('figure')], [back,next,toggle]=box.querySelectorAll('button'),motion=matchMedia('(prefers-reduced-motion: reduce)');let i=0,timer,paused=motion.matches,visible=false;
function sync(){clearInterval(timer);toggle.textContent=paused?'Play':'Pause';if(visible&&!paused&&!document.hidden)timer=setInterval(()=>show(1),7000)}
function show(step){slides[i].setAttribute('aria-hidden','true');i=(i+step+slides.length)%slides.length;slides[i].setAttribute('aria-hidden','false');box.querySelector('.switches span').textContent=`${i+1} / ${slides.length}`;if(window.gsap&&!motion.matches)gsap.fromTo(slides[i],{opacity:0,y:8},{opacity:1,y:0,duration:.55,overwrite:true})}
function manual(step){paused=true;sync();show(step)}back.onclick=()=>manual(-1);next.onclick=()=>manual(1);toggle.onclick=()=>{paused=!paused;sync()};document.addEventListener('visibilitychange',sync);motion.addEventListener('change',()=>{paused=motion.matches;sync()});sync();new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(box)})();

;(()=>{
 const hero=document.querySelector('.hero'),button=hero?.querySelector('.photo-toggle');if(!button)return;
 const motion=matchMedia('(prefers-reduced-motion: reduce)'),photos=['treatment.webp','madikwe-suite.webp','shoulder.webp','lodge-deck.webp','hands.webp'];
 let current=hero.querySelector('.bg'),index=0,paused=motion.matches,visible=false,timer,epoch=0;
 function schedule(){clearTimeout(timer);epoch++;button.hidden=false;button.textContent=paused?'\u25b6':'\u2161';button.setAttribute('aria-label',(paused?'Play':'Pause')+' background slideshow');if(visible&&!paused&&!document.hidden)timer=setTimeout(advance,7000)}
 async function advance(){const stamp=epoch;index=(index+1)%photos.length;const next=new Image();next.className='bg';next.alt='';next.src=photos[index];try{await next.decode()}catch{if(stamp===epoch)schedule();return}if(stamp!==epoch)return;
 const old=current;old.after(next);current=next;const finish=()=>old.remove();if(window.gsap&&!motion.matches){gsap.fromTo(next,{opacity:0},{opacity:1,duration:1.25,ease:'sine.inOut',onComplete:finish})}else finish();schedule()}
 button.onclick=()=>{paused=!paused;schedule()};motion.addEventListener('change',()=>{paused=motion.matches;schedule()});document.addEventListener('visibilitychange',schedule);new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()}).observe(hero);schedule();
})();

(()=>{const panel=document.getElementById('lodges');if(!panel||!window.gsap||!window.IntersectionObserver)return;
const media=gsap.matchMedia();media.add('(prefers-reduced-motion: no-preference)',()=>{
 let timeline;const observer=new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)return;observer.disconnect();timeline=gsap.timeline().from(panel.querySelector('.guest-photo img'),{scale:1.07,duration:1.6,ease:'power2.out',clearProps:'transform'}).from(panel.querySelectorAll('.copy > *'),{y:22,opacity:0,duration:.72,stagger:.12,ease:'power3.out',clearProps:'opacity,transform'},0);},{threshold:.12});observer.observe(panel);return ()=>{observer.disconnect();timeline?.revert()};});})();
