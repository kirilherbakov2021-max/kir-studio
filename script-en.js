// sticky header shadow on scroll
const topBar=document.querySelector('.top-bar');
if(topBar){
  const onScroll=()=>topBar.classList.toggle('scrolled',window.scrollY>12);
  onScroll();
  addEventListener('scroll',onScroll,{passive:true});
}

// smooth scroll-reveal animations
const reveals=document.querySelectorAll('.reveal');
if(reveals.length){
  if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    const io=new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      }
    },{threshold:0.08,rootMargin:'0px 0px -24px 0px'});
    reveals.forEach(el=>io.observe(el));
  }else{
    reveals.forEach(el=>el.classList.add('is-visible'));
  }
}

// demo previews: scale iframes to the card width
for(const shot of document.querySelectorAll('.shot')){
  const frame=shot.querySelector('iframe');if(!frame)continue;
  const fit=()=>{frame.style.transform=`scale(${shot.clientWidth/1280})`};
  fit();if('ResizeObserver' in window)new ResizeObserver(fit).observe(shot);else addEventListener('resize',fit);
}

// brief
const form=document.querySelector('#briefForm');
for(const link of document.querySelectorAll('[data-package]')){
  link.addEventListener('click',()=>{
    const pkg=document.querySelector('#package');
    if(pkg)pkg.value=link.dataset.package;
    if(form){
      form.classList.add('highlight');
      setTimeout(()=>form.classList.remove('highlight'),1400);
    }
  });
}
if(form){
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    const brief=`Hi! I'd like to talk about a website.\nFormat: ${document.querySelector('#package').value}\nMy business: ${document.querySelector('#business').value.trim()}\nWhat the site needs: ${document.querySelector('#task').value.trim()||'let’s discuss in chat'}`;
    const output=document.querySelector('#output'),status=document.querySelector('#status');
    output.hidden=false;output.value=brief;
    try{await navigator.clipboard.writeText(brief);status.textContent='Copied. Paste it into the chat.'}
    catch{output.focus();output.select();status.textContent='Message ready — copy the selected text.'}
  });
}
