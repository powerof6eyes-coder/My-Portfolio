// Enhanced interactions: nav toggle, smooth scroll, active nav, skill animations
document.addEventListener('DOMContentLoaded',()=>{
  const nav = document.getElementById('main-nav');
  const toggle = document.getElementById('nav-toggle');
  const navLinks = Array.from(document.querySelectorAll('#main-nav a'));

  toggle.addEventListener('click',()=>{
    nav.classList.toggle('open');
  });

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',e=>{
      const target = a.getAttribute('href');
      if(target.length>1){
        e.preventDefault();
        const el = document.querySelector(target);
        if(el) el.scrollIntoView({behavior:'smooth',block:'start'});
        if(window.innerWidth<=700) nav.classList.remove('open');
      }
    });
  });

  // Highlight active nav link based on section in view
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const obs = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      const id = entry.target.id;
      const link = document.querySelector(`#main-nav a[href="#${id}"]`);
      if(entry.isIntersecting){
        navLinks.forEach(l=>l.classList.remove('active'));
        if(link) link.classList.add('active');
      }
    });
  },{root:null,threshold:0.45});
  sections.forEach(s=>obs.observe(s));

  // Animate skill bars when visible
  const skills = document.querySelectorAll('.skill-bar');
  if(skills.length){
    const skillObs = new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          const bar = entry.target.querySelector('i');
          const pct = entry.target.dataset.percent || bar.dataset.percent || '80%';
          bar.style.width = pct;
          skillObs.unobserve(entry.target);
        }
      });
    },{threshold:0.35});
    document.querySelectorAll('.skill').forEach(s=>{
      const container = s.querySelector('.skill-bar');
      if(container) skillObs.observe(container);
    });
  }

  // Contact form demo handler
  const form = document.getElementById('contact-form');
  if(form){
    form.addEventListener('submit',e=>{
      e.preventDefault();
      alert('Thanks! This demo form does not send messages.');
      form.reset();
    });
  }
});