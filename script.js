const nav=document.getElementById('nav');document.getElementById('menuToggle').addEventListener('click',()=>nav.classList.toggle('show'));document.querySelectorAll('#nav a').forEach(link=>link.addEventListener('click',()=>nav.classList.remove('show')));const themeBtn=document.getElementById('themeToggle');function setTheme(theme){document.body.classList.toggle('light',theme==='light');themeBtn.textContent=theme==='light'?'☾':'☼';localStorage.setItem('dinethPortfolioTheme',theme)}themeBtn.addEventListener('click',()=>setTheme(document.body.classList.contains('light')?'dark':'light'));if(localStorage.getItem('dinethPortfolioTheme')==='light')setTheme('light');document.getElementById('year').textContent=new Date().getFullYear();

// Decorative snowfall effect. It does not block clicks or page interaction.
const snowLayer=document.createElement('div');
snowLayer.className='snow-layer';
snowLayer.setAttribute('aria-hidden','true');
document.body.appendChild(snowLayer);
const snowSymbols=['❄','✦','❅','·'];
for(let i=0;i<34;i++){
  const flake=document.createElement('span');
  flake.className='snowflake';
  flake.textContent=snowSymbols[Math.floor(Math.random()*snowSymbols.length)];
  flake.style.left=(Math.random()*100)+'%';
  flake.style.fontSize=(7+Math.random()*13)+'px';
  flake.style.animationDuration=(9+Math.random()*15)+'s';
  flake.style.animationDelay=(-Math.random()*22)+'s';
  flake.style.setProperty('--drift',((Math.random()*140)-70)+'px');
  snowLayer.appendChild(flake);
}

// Hide the opening loader after the page and local assets are ready.
const pageLoader=document.getElementById('pageLoader');
window.addEventListener('load',()=>{if(pageLoader){setTimeout(()=>pageLoader.classList.add('loaded'),450)}});
if(pageLoader){setTimeout(()=>pageLoader.classList.add('loaded'),3500)}

// Reveal sections and project cards smoothly as they enter the viewport.
const revealTargets=document.querySelectorAll('.section-index,.section-heading,.about-copy,.skill-panel,.project-card,.project-heading,.contact-content');
revealTargets.forEach(el=>el.classList.add('reveal'));
if('IntersectionObserver' in window){
  const revealObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },{threshold:0.12});
  revealTargets.forEach(el=>revealObserver.observe(el));
}else{
  revealTargets.forEach(el=>el.classList.add('visible'));
}
