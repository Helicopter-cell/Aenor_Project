const canvas = document.getElementById('energy-canvas');
const ctx = canvas.getContext('2d');
const btn = document.getElementById('energy-btn');

// Marges du canvas autour du bouton.
const paddingX = 250;
const paddingY = 150;
let width, height, btnRect;

// Palette de couleurs : différentes teintes de vert
const greenShades = [
    '#44fe449e', // Vert classique (Lime)
    '#63df90b9', // LimeGreen
    '#1bffa79b', // MediumSpringGreen
    '#48bc095f', // LightGreen
    '#17d368b3', // SeaGreen
    '#7fc614ce'  // GreenYellow
];

function resize() {
    btnRect = btn.getBoundingClientRect();
    width = btnRect.width + (paddingX * 2);
    height = btnRect.height + (paddingY * 2);
    canvas.width = width;
    canvas.height = height;
}

class Particle {
    constructor(side) {
        this.side = side; // 'left' ou 'right'
        this.reset();
    }

    reset() {
        const startX = this.side === 'left' ? paddingX : paddingX + btnRect.width;
        const startY = paddingY + (Math.random() * btnRect.height);

        this.x = startX;
        this.y = startY;

        const offset = 75; // Plus ce chiffre est petit, plus le point est proche du bouton
        const targetX = this.side === 'left' ? (paddingX - offset) : (paddingX + btnRect.width + offset);
        const targetY = paddingY + (btnRect.height / 2);

        const dx = targetX - this.x;
        const dy = targetY - this.y;
        
        const angle = Math.atan2(dy, dx); 
        
        const speed = Math.random() * 3 + 3;

        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;

        this.life = 1.0; 
        
        const distanceTotal = Math.sqrt(dx * dx + dy * dy);
        const timeToReach = distanceTotal / speed;
        const speedFactor = 1.25; // > 1 raccourcit la durée de vie et fait disparaître la particule avant la cible.
        this.decay = (1.0 / timeToReach) * speedFactor;
        
        this.color = greenShades[Math.floor(Math.random() * greenShades.length)];
        this.size = Math.random() * 3 + 1.5;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life -= this.decay;
        
        if (this.life <= 0) {
            this.reset();
        }
    }

    draw() {
        ctx.globalAlpha = Math.max(0, this.life);
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

window.addEventListener('resize', resize);
resize();

const particles = [];
const PARTICLE_COUNT = 100; // Nombre total de particules

// Répartit les particules entre les deux côtés du bouton.
for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push(new Particle(i % 2 === 0 ? 'left' : 'right'));
}

function animate() {
    ctx.clearRect(0, 0, width, height);
    
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    
    requestAnimationFrame(animate);
}

animate();