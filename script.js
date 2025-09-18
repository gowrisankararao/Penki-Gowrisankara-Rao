// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Scroll Progress Bar
const progressBar = document.querySelector('.scroll-progress');
window.addEventListener('scroll', () => {
  const scrollTop = window.pageYOffset;
  const docHeight = document.body.offsetHeight - window.innerHeight;
  const scrollPercent = (scrollTop / docHeight) * 100;
  progressBar.style.width = scrollPercent + '%';
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Enhanced reveal on scroll with stagger
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('visible');
      // Add stagger effect to child elements
      const children = e.target.querySelectorAll('.card, .t-item, .project-card, .skill-col');
      children.forEach((child, index) => {
        setTimeout(() => {
          child.style.opacity = '1';
          child.style.transform = 'translateY(0)';
        }, index * 100);
      });
      observer.unobserve(e.target);
    }
  })
},{threshold:0.1});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

// Removed heavy hero parallax to prevent scroll lag between sections

// Mouse move parallax for avatar
document.addEventListener('mousemove', (e) => {
  const avatar = document.querySelector('.avatar-wrap.circle');
  if (avatar) {
    const rect = avatar.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    avatar.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
  }
});

// Particle gradient background on canvas
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let w,h,pr=Math.min(window.devicePixelRatio||1,2);
function resize(){
  w = canvas.width = window.innerWidth*pr;
  h = canvas.height = window.innerHeight*pr;
}
resize();
window.addEventListener('resize',resize);

const dots = Array.from({length: 70}, (_,i)=>({
  x: Math.random()*w,
  y: Math.random()*h,
  vx: (Math.random()-.5)*0.3*pr,
  vy: (Math.random()-.5)*0.3*pr,
  r: 1 + Math.random()*2*pr,
}));

function draw(){
  ctx.clearRect(0,0,w,h);
  // gradient veil
  const g = ctx.createLinearGradient(0,0,w,h);
  g.addColorStop(0,'rgba(124,92,255,0.08)');
  g.addColorStop(1,'rgba(0,229,255,0.08)');
  ctx.fillStyle = g;
  ctx.fillRect(0,0,w,h);

  // links and dots
  for(let i=0;i<dots.length;i++){
    const a = dots[i];
    a.x += a.vx; a.y += a.vy;
    if(a.x<0||a.x>w) a.vx*=-1;
    if(a.y<0||a.y>h) a.vy*=-1;
    // connections
    for(let j=i+1;j<dots.length;j++){
      const b = dots[j];
      const dx=a.x-b.x, dy=a.y-b.y; const d= Math.hypot(dx,dy);
      if(d<120*pr){
        ctx.strokeStyle = `rgba(124,92,255,${(1-d/(120*pr))*0.25})`;
        ctx.lineWidth = 1*pr;
        ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
      }
    }
    const grd = ctx.createRadialGradient(a.x,a.y,0,a.x,a.y,a.r*6);
    grd.addColorStop(0,'rgba(255,255,255,.7)');
    grd.addColorStop(1,'rgba(124,92,255,.0)');
    ctx.fillStyle = grd;
    ctx.beginPath(); ctx.arc(a.x,a.y,a.r,0,Math.PI*2); ctx.fill();
  }
  requestAnimationFrame(draw);
}
draw();

// Animated counters
function animateCounters(){
  document.querySelectorAll('.stat .num').forEach(el=>{
    const target = Number(el.dataset.count||0);
    let current = 0;
    const step = Math.max(1, Math.ceil(target/60));
    const tick = () => {
      current = Math.min(target, current + step);
      el.textContent = current.toString();
      if(current < target) requestAnimationFrame(tick);
    };
    tick();
  });
}
const stats = document.querySelector('.stats');
if(stats){
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){ animateCounters(); obs.disconnect(); }
    })
  },{threshold:0.3});
  obs.observe(stats);
}


