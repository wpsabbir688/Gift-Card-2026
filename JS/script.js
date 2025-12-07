// Particles Background (একই)
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particlesArray = [];
const numberOfParticles = 150;

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 4 + 1;
        this.speedX = Math.random() * 1.5 - 0.75;
        this.speedY = Math.random() * 1.5 - 0.75;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x > canvas.width || this.x < 0) this.speedX *= -1;
        if (this.y > canvas.height || this.y < 0) this.speedY *= -1;
    }
    draw() {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function init() {
    particlesArray = [];
    for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particlesArray.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animate);
}

init();
animate();

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    init();
});

// ৪টা লিংক অ্যারে – র্যান্ডম রিডিরেক্ট
const redirectLinks = [
    "https://www.effectivegatecpm.com/h1fqgbh4?key=830b094494749f190f43773c1056e5f5",
    "https://www.effectivegatecpm.com/kibh1cykws?key=04f83632cfa1949e789538749f188932",
    "https://www.effectivegatecpm.com/gc4f8szy?key=92e6afa01ef027acb8f2f526e8fe3163",
    "https://www.effectivegatecpm.com/xah2sxr0p?key=8fa48453578199d47d2e90b045a35715"
];

// Claim Button – র্যান্ডম লিংক রিডিরেক্ট
document.getElementById('claimBtn').addEventListener('click', function() {
    // প্রসেসিং মেসেজ (অপশনাল)
   // alert("Processing your $100 Gift Card claim... Redirecting now!");
    
    // র্যান্ডম লিংক সিলেক্ট করে রিডিরেক্ট
    const randomLink = redirectLinks[Math.floor(Math.random() * redirectLinks.length)];
    window.location.href = randomLink;
});