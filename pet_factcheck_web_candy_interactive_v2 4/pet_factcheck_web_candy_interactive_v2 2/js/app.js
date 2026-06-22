
document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('[data-open-all]').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const target=document.querySelector(btn.getAttribute('data-open-all'));
      if(!target) return;
      target.querySelectorAll('details.audit-item').forEach(d=>d.open=true);
    })
  });
  document.querySelectorAll('[data-close-all]').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const target=document.querySelector(btn.getAttribute('data-close-all'));
      if(!target) return;
      target.querySelectorAll('details.audit-item').forEach(d=>d.open=false);
    })
  });
  document.querySelectorAll('.bar-fill').forEach(el=>{
    const val=el.getAttribute('data-value') || '0';
    requestAnimationFrame(()=>{ el.style.width=val+'%'; });
  });
});

// Lightweight interactions: active nav + image lightbox for report figures
(function(){
  function initLightbox(){
    const figures=document.querySelectorAll('.figure img');
    if(!figures.length) return;
    const box=document.createElement('div');
    box.className='lightbox';
    box.innerHTML='<button class="lightbox-close" aria-label="关闭">×</button><img alt="放大图表"><p></p>';
    document.body.appendChild(box);
    const img=box.querySelector('img'), cap=box.querySelector('p');
    figures.forEach(f=>{
      f.style.cursor='zoom-in';
      f.addEventListener('click',()=>{
        img.src=f.src; img.alt=f.alt||'图表放大预览';
        const text=f.closest('figure')?.querySelector('figcaption')?.textContent||'';
        cap.textContent=text; box.classList.add('show'); document.body.style.overflow='hidden';
      });
    });
    function close(){box.classList.remove('show'); document.body.style.overflow='';}
    box.querySelector('.lightbox-close').addEventListener('click',close);
    box.addEventListener('click',e=>{if(e.target===box) close();});
    document.addEventListener('keydown',e=>{if(e.key==='Escape') close();});
  }
  function initActiveNav(){
    const links=[...document.querySelectorAll('.navlinks a')];
    const sections=links.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
    if(!sections.length) return;
    const obs=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+entry.target.id));
        }
      });
    },{rootMargin:'-45% 0px -45% 0px',threshold:0});
    sections.forEach(s=>obs.observe(s));
  }
  document.addEventListener('DOMContentLoaded',()=>{initLightbox(); initActiveNav();});
})();


// Theme toggle with persistent night mode
(function(){
  function applyTheme(theme){
    document.documentElement.setAttribute('data-theme', theme);
    const btn=document.getElementById('themeToggle');
    if(btn) btn.textContent = theme === 'dark' ? '日间模式' : '夜间模式';
    localStorage.setItem('pet-check-theme', theme);
  }
  document.addEventListener('DOMContentLoaded',()=>{
    const saved=localStorage.getItem('pet-check-theme') || 'light';
    applyTheme(saved);
    const btn=document.getElementById('themeToggle');
    if(btn){
      btn.addEventListener('click',()=>{
        const cur=document.documentElement.getAttribute('data-theme') || 'light';
        applyTheme(cur === 'dark' ? 'light' : 'dark');
      });
    }
  });
})();

// Gentle motion layer: reading progress, audit progress bars, reveal-on-scroll
(function(){
  function updateProgress(){
    const doc=document.documentElement;
    const max=Math.max(1, doc.scrollHeight - window.innerHeight);
    const pct=Math.min(100, Math.max(0, window.scrollY / max * 100));
    const bar=document.getElementById('pageProgressBar');
    const label=document.getElementById('scrollPercent');
    const companion=document.querySelector('.scroll-companion');
    if(bar) bar.style.width=pct.toFixed(1)+'%';
    if(label) label.textContent=Math.round(pct)+'%';
    if(companion) companion.classList.toggle('show', window.scrollY>420);
  }
  function initCaseProgress(){
    document.querySelectorAll('.case-progress').forEach(el=>{
      const value=el.dataset.progress || '100';
      el.style.setProperty('--progress', value+'%');
      const io=new IntersectionObserver(entries=>{
        entries.forEach(entry=>{ if(entry.isIntersecting){ el.classList.add('ready'); io.disconnect(); } });
      },{threshold:.45});
      io.observe(el);
    });
  }
  function initReveal(){
    const targets=document.querySelectorAll('.card,.visual-card,.audit-item,.figure,.step,.download-card,.matrix,.source-list li');
    targets.forEach((el,i)=>{ el.classList.add('reveal-on-scroll'); el.style.transitionDelay=Math.min(i%6*45,220)+'ms'; });
    const io=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{ if(entry.isIntersecting){ entry.target.classList.add('revealed'); io.unobserve(entry.target); } });
    },{threshold:.08, rootMargin:'0px 0px -40px 0px'});
    targets.forEach(el=>io.observe(el));
  }
  document.addEventListener('DOMContentLoaded',()=>{updateProgress(); initCaseProgress(); initReveal();});
  window.addEventListener('scroll',updateProgress,{passive:true});
  window.addEventListener('resize',updateProgress);
})();
