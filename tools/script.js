/* ============ PARTICLE SYSTEM ============ */
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let particles = [];
let W, H;

function resize(){
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

const colors = ['#a855f7', '#ec4899', '#06b6d4', '#ffffff'];

class Particle {
  constructor(){
    this.reset();
    this.y = Math.random() * H;
  }
  reset(){
    this.x = Math.random() * W;
    this.y = H + Math.random() * 100;
    this.size = Math.random() * 2.2 + 0.4;
    this.speedY = -(Math.random() * 0.6 + 0.15);
    this.speedX = (Math.random() - 0.5) * 0.4;
    this.color = colors[Math.floor(Math.random() * colors.length)];
    this.alpha = Math.random() * 0.6 + 0.2;
    this.pulse = Math.random() * Math.PI * 2;
  }
  update(){
    this.y += this.speedY;
    this.x += this.speedX;
    this.pulse += 0.03;
    if (this.y < -20 || this.x < -20 || this.x > W + 20) this.reset();
  }
  draw(){
    const r = this.size + Math.sin(this.pulse) * 0.6;
    const a = this.alpha * (0.7 + Math.sin(this.pulse) * 0.3);

    ctx.beginPath();
    const grad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, r * 6);
    grad.addColorStop(0, this.color);
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.globalAlpha = a;
    ctx.arc(this.x, this.y, r * 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.globalAlpha = Math.min(1, a * 1.5);
    ctx.fillStyle = this.color;
    ctx.arc(this.x, this.y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

const COUNT = Math.min(120, Math.floor(window.innerWidth / 12));
for (let i = 0; i < COUNT; i++) particles.push(new Particle());

function animate(){
  ctx.clearRect(0, 0, W, H);
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animate);
}
animate();