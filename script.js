// шапка при прокрутке
const topBar=document.querySelector('.top-bar');
if(topBar){
  const onScroll=()=>topBar.classList.toggle('scrolled',window.scrollY>12);
  onScroll();
  addEventListener('scroll',onScroll,{passive:true});
}

// плавное появление блоков при прокрутке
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

// превью демо-сайтов: масштабируем iframe под ширину карточки
for(const shot of document.querySelectorAll('.shot')){
  const frame=shot.querySelector('iframe');if(!frame)continue;
  const fit=()=>{frame.style.transform=`scale(${shot.clientWidth/1280})`};
  fit();if('ResizeObserver' in window)new ResizeObserver(fit).observe(shot);else addEventListener('resize',fit);
}

// бриф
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
    const brief=`Здравствуйте! Хочу обсудить сайт.\nФормат: ${document.querySelector('#package').value}\nЧем занимаюсь: ${document.querySelector('#business').value.trim()}\nЧто нужно на сайте: ${document.querySelector('#task').value.trim()||'обсудим в переписке'}`;
    const output=document.querySelector('#output'),status=document.querySelector('#status');
    output.hidden=false;output.value=brief;
    try{await navigator.clipboard.writeText(brief);status.textContent='Скопировано. Вставьте сообщение в чат.'}
    catch{output.focus();output.select();status.textContent='Сообщение готово — скопируйте выделенный текст.'}
  });
}
