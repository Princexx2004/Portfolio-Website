/* ========================================
   Custom Cursor Logic
======================================== */
const cursorDot = document.querySelector("[data-cursor-dot]");
const cursorOutline = document.querySelector("[data-cursor-outline]");
const hoverElements = document.querySelectorAll("[data-cursor='hover']");

let cursorX = window.innerWidth / 2;
let cursorY = window.innerHeight / 2;
let dotX = cursorX;
let dotY = cursorY;
let outlineX = cursorX;
let outlineY = cursorY;

// Update actual mouse coordinates
window.addEventListener("mousemove", (e) => {
    cursorX = e.clientX;
    cursorY = e.clientY;
});

// Smooth animation loop for cursor
function animateCursor() {
    // Interpolation factor for smoothness (lower is smoother/laggy, higher is faster)
    const dotEasing = 0.2;
    const outlineEasing = 0.15;
    
    dotX += (cursorX - dotX) * dotEasing;
    dotY += (cursorY - dotY) * dotEasing;
    
    outlineX += (cursorX - outlineX) * outlineEasing;
    outlineY += (cursorY - outlineY) * outlineEasing;
    
    cursorDot.style.transform = `translate(${dotX}px, ${dotY}px) translate(-50%, -50%)`;
    cursorOutline.style.transform = `translate(${outlineX}px, ${outlineY}px) translate(-50%, -50%)`;
    
    requestAnimationFrame(animateCursor);
}
animateCursor();

// Mouse tracking for hover states
hoverElements.forEach((el) => {
    el.addEventListener("mouseenter", () => {
        document.body.classList.add("cursor-hover");
    });
    el.addEventListener("mouseleave", () => {
        document.body.classList.remove("cursor-hover");
    });
});

/* ========================================
   Advanced Particle/Network Hero Canvas
======================================== */
const canvas = document.getElementById("hero-canvas");
const ctx = canvas.getContext("2d");

let particles = [];
let mouse = { x: null, y: null, radius: 150 };

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

window.addEventListener('mousemove', (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
});

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
        this.color = Math.random() < 0.5 ? '#00f0ff' : '#ff003c'; // Theme accents
        this.baseOpacity = Math.random() * 0.5 + 0.1;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Bounce off edges
        if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
        if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;

        // Mouse interaction (push away)
        if (mouse.x && mouse.y) {
            let dx = mouse.x - this.x;
            let dy = mouse.y - this.y;
            let distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < mouse.radius) {
                const forceDirectionX = dx / distance;
                const forceDirectionY = dy / distance;
                const force = (mouse.radius - distance) / mouse.radius;
                
                this.x -= forceDirectionX * force * 3;
                this.y -= forceDirectionY * force * 3;
            }
        }
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.baseOpacity;
        ctx.fill();
        ctx.globalAlpha = 1; // Reset
    }
}

function initParticles() {
    particles = [];
    const numberOfParticles = Math.min(window.innerWidth / 15, 100); // Responsive amount
    for (let i = 0; i < numberOfParticles; i++) {
        particles.push(new Particle());
    }
}

function connectParticles() {
    for (let a = 0; a < particles.length; a++) {
        for (let b = a; b < particles.length; b++) {
            let dx = particles[a].x - particles[b].x;
            let dy = particles[a].y - particles[b].y;
            let distance = Math.sqrt(dx * dx + dy * dy);

            // Connect nearby nodes
            if (distance < 120) {
                const opacity = 1 - (distance / 120);
                // Create gradient line between two particles
                const grad = ctx.createLinearGradient(particles[a].x, particles[a].y, particles[b].x, particles[b].y);
                grad.addColorStop(0, particles[a].color);
                grad.addColorStop(1, particles[b].color);
                
                ctx.strokeStyle = grad;
                ctx.globalAlpha = opacity * 0.5; // max 0.5 opacity for lines
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(particles[a].x, particles[a].y);
                ctx.lineTo(particles[b].x, particles[b].y);
                ctx.stroke();
                ctx.globalAlpha = 1;
            }
        }
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
    }
    connectParticles();
    requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();

/* ========================================
   Typing Effect for Role
======================================== */
const typingText = document.querySelector('.typing-text');
const words = ["Creative Developer", "UI/UX Engineer", "Web Alchemist", "Frontend Expert"];
let wordIdx = 0;
let charIdx = 0;
let isDeleting = false;

function typeEffect() {
    const currentWord = words[wordIdx];
    
    if (isDeleting) {
        typingText.textContent = currentWord.substring(0, charIdx - 1);
        charIdx--;
    } else {
        typingText.textContent = currentWord.substring(0, charIdx + 1);
        charIdx++;
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIdx === currentWord.length) {
        // Pause at end
        typeSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        wordIdx = (wordIdx + 1) % words.length;
        typeSpeed = 500; // Pause before new word
    }

    setTimeout(typeEffect, typeSpeed);
}
setTimeout(typeEffect, 1000); // Start after 1s


/* ========================================
   Scroll Events: Navbar & Progress Bar
======================================== */
const navbar = document.getElementById("navbar");
const scrollProgress = document.getElementById("scroll-progress");

window.addEventListener("scroll", () => {
    // Navbar background
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

    // Scroll progress bar
    const totalScroll = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercentage = (totalScroll / scrollHeight) * 100;
    scrollProgress.style.width = scrollPercentage + "%";
});


/* ========================================
   Magnetic Button Effect (Advanced interaction)
======================================== */
const magneticButtons = document.querySelectorAll('.magnetic');

magneticButtons.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const h = rect.width / 2;
        const v = rect.height / 2;
        
        // Calculate mouse position relative to center of button
        const x = e.clientX - rect.left - h;
        const y = e.clientY - rect.top - v;
        
        // Move button slightly towards mouse
        btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
        
        // If the button has an inner element (like text), move it even more for parallax
        const content = btn.querySelector('.btn-content');
        if (content) {
            content.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
        }
    });

    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0px, 0px)';
        const content = btn.querySelector('.btn-content');
        if (content) {
            content.style.transform = 'translate(0px, 0px)';
        }
    });
});


/* ========================================
   Intersection Observer (Scroll Revealed Animations)
======================================== */
const revealElements = document.querySelectorAll('.reveal');

const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        
        entry.target.classList.add('active');
        // Optional: stop observing once revealed
        // observer.unobserve(entry.target); 
    });
}, revealOptions);

revealElements.forEach(el => {
    revealObserver.observe(el);
});

/* ========================================
   Skill Progress Bars Animation
======================================== */
const progressBars = document.querySelectorAll('.progress');

const skillsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const width = entry.target.getAttribute('data-width');
            // Give it a small delay for better visual effect after reveal
            setTimeout(() => {
                entry.target.style.width = width;
            }, 300);
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

progressBars.forEach(bar => {
    skillsObserver.observe(bar);
});

/* ========================================
   Project Filtering
======================================== */
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filterValue = btn.getAttribute('data-filter');
        
        projectCards.forEach(card => {
            if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 50);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    });
});

/* ========================================
   Contact Form Submission (prevent default)
======================================== */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('.btn-submit');
        const originalContent = btn.innerHTML;
        
        btn.innerHTML = '<span class="btn-content">Sending... <i class="fa-solid fa-spinner fa-spin"></i></span>';
        
        setTimeout(() => {
            btn.innerHTML = '<span class="btn-content">Sent Successfully <i class="fa-solid fa-check"></i></span>';
            btn.style.background = 'linear-gradient(135deg, #00ff88, #00b8ff)';
            contactForm.reset();
            
            setTimeout(() => {
                btn.innerHTML = originalContent;
                btn.style.background = ''; // reset to css
            }, 3000);
        }, 1500);
    });
}
