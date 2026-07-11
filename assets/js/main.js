(function(){
  const progress = document.getElementById('progress');
  const nav = document.getElementById('nav');

  window.addEventListener('scroll', ()=>{
    const h = document.documentElement;
    const pct = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
    progress.style.width = pct + '%';
    nav.classList.toggle('scrolled', h.scrollTop > 40);
  }, {passive:true});

  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, {threshold:.15});
  document.querySelectorAll('[data-reveal], [data-draw]').forEach(el=>io.observe(el));

  const counterIO = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(!e.isIntersecting) return;
      const el = e.target;
      const target = parseInt(el.dataset.counter, 10);
      const suffix = el.dataset.suffix || '';
      const dur = 1400;
      const start = performance.now();
      function tick(now){
        const p = Math.min((now-start)/dur, 1);
        const eased = 1 - Math.pow(1-p, 3);
        el.textContent = Math.round(eased*target) + suffix;
        if(p<1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      counterIO.unobserve(el);
    });
  }, {threshold:.5});
  document.querySelectorAll('[data-counter]').forEach(el=>counterIO.observe(el));

  document.querySelectorAll('.magnetic').forEach(btn=>{
    btn.addEventListener('mousemove', (e)=>{
      const r = btn.getBoundingClientRect();
      const x = e.clientX - r.left - r.width/2;
      const y = e.clientY - r.top - r.height/2;
      btn.style.transform = `translate(${x*0.25}px, ${y*0.35}px)`;
    });
    btn.addEventListener('mouseleave', ()=>{ btn.style.transform = 'translate(0,0)'; });
  });

  document.querySelectorAll('.ripple-btn').forEach(btn=>{
    btn.addEventListener('click', function(e){
      const r = document.createElement('span');
      r.className = 'ripple';
      const rect = btn.getBoundingClientRect();
      r.style.left = (e.clientX-rect.left)+'px';
      r.style.top = (e.clientY-rect.top)+'px';
      r.style.width = r.style.height = Math.max(rect.width, rect.height)+'px';
      btn.appendChild(r);
      setTimeout(()=>r.remove(), 650);
    });
  });

  document.querySelectorAll('.faq-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const panel = btn.nextElementSibling;
      const icon = btn.querySelector('.faq-icon');
      const isOpen = panel.style.maxHeight;
      document.querySelectorAll('.acc-panel').forEach(p=>p.style.maxHeight = null);
      document.querySelectorAll('.faq-icon').forEach(i=>i.style.transform = 'rotate(0deg)');
      if(!isOpen){
        panel.style.maxHeight = panel.scrollHeight + 'px';
        icon.style.transform = 'rotate(45deg)';
      }
    });
  });

  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const id = this.getAttribute('href');
      if(id.length<2) return;
      const target = document.querySelector(id);
      if(!target) return;
      e.preventDefault();
      const y = target.getBoundingClientRect().top + window.pageYOffset - 70;
      window.scrollTo({top:y, behavior:'smooth'});
    });
  });
})();
