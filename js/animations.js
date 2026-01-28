



document.addEventListener('DOMContentLoaded', () => {
    initParticleCanvas();
    initCursorTrail();
    initMouseParallax();
    initIntersectionAnimations();
});





function initParticleCanvas() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    
    const canvas = document.createElement('canvas');
    canvas.className = 'particle-canvas';
    canvas.style.position = 'absolute';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '0';
    
    const animatedBg = hero.querySelector('.animated-bg');
    if (animatedBg) {
        animatedBg.appendChild(canvas);
    }
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId;
    
    
    function resizeCanvas() {
        canvas.width = hero.offsetWidth;
        canvas.height = hero.offsetHeight;
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    
    class Particle {
        constructor() {
            this.reset();
        }
        
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 1;
            this.speedX = (Math.random() - 0.5) * 0.5;
            this.speedY = (Math.random() - 0.5) * 0.5;
            
            
            const colors = [
                'rgba(210, 105, 30, 0.3)',  
                'rgba(45, 80, 22, 0.3)',     
                'rgba(30, 58, 95, 0.3)'      
            ];
            this.color = colors[Math.floor(Math.random() * colors.length)];
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            
            if (this.x > canvas.width) this.x = 0;
            if (this.x < 0) this.x = canvas.width;
            if (this.y > canvas.height) this.y = 0;
            if (this.y < 0) this.y = canvas.height;
        }
        
        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    
    function createParticles() {
        const particleCount = window.innerWidth < 768 ? 30 : 60;
        particles = [];
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
    }
    
    createParticles();
    
    
    function connectParticles() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 100) {
                    ctx.strokeStyle = `rgba(210, 105, 30, ${0.15 * (1 - distance / 100)})`;
                    ctx.lineWidth = 0.5;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
    }
    
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        connectParticles();
        
        animationId = requestAnimationFrame(animate);
    }
    
    animate();
    
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                cancelAnimationFrame(animationId);
            } else {
                animate();
            }
        });
    });
    
    observer.observe(hero);
}





function initCursorTrail() {
    if (window.innerWidth < 768) return; 
    
    const trail = [];
    const trailLength = 10;
    
    
    for (let i = 0; i < trailLength; i++) {
        const dot = document.createElement('div');
        dot.className = 'cursor-trail-dot';
        dot.style.cssText = `
            position: fixed;
            width: ${8 - i * 0.5}px;
            height: ${8 - i * 0.5}px;
            border-radius: 50%;
            background: rgba(210, 105, 30, ${0.6 - i * 0.05});
            pointer-events: none;
            z-index: 10000;
            transition: all 0.1s ease;
            display: none;
        `;
        document.body.appendChild(dot);
        trail.push({
            element: dot,
            x: 0,
            y: 0
        });
    }
    
    let mouseX = 0;
    let mouseY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        trail.forEach(dot => {
            dot.element.style.display = 'block';
        });
    });
    
    function updateTrail() {
        trail.forEach((dot, index) => {
            const targetX = index === 0 ? mouseX : trail[index - 1].x;
            const targetY = index === 0 ? mouseY : trail[index - 1].y;
            
            dot.x += (targetX - dot.x) * 0.3;
            dot.y += (targetY - dot.y) * 0.3;
            
            dot.element.style.left = `${dot.x - dot.element.offsetWidth / 2}px`;
            dot.element.style.top = `${dot.y - dot.element.offsetHeight / 2}px`;
        });
        
        requestAnimationFrame(updateTrail);
    }
    
    updateTrail();
}





function initMouseParallax() {
    if (window.innerWidth < 768) return; 
    
    const hero = document.querySelector('.hero');
    const parallaxElements = document.querySelectorAll('.floating-shape, .gradient-orb');
    
    if (!hero || parallaxElements.length === 0) return;
    
    hero.addEventListener('mousemove', (e) => {
        const { clientX, clientY } = e;
        const { offsetWidth, offsetHeight } = hero;
        
        const xPercent = (clientX / offsetWidth - 0.5) * 2;
        const yPercent = (clientY / offsetHeight - 0.5) * 2;
        
        parallaxElements.forEach((element, index) => {
            const speed = 10 + index * 5;
            const x = xPercent * speed;
            const y = yPercent * speed;
            
            element.style.transform = `translate(${x}px, ${y}px)`;
        });
    });
    
    hero.addEventListener('mouseleave', () => {
        parallaxElements.forEach(element => {
            element.style.transform = 'translate(0, 0)';
        });
    });
}





function initIntersectionAnimations() {
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('revealed');
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    
    setTimeout(() => {
        document.querySelectorAll('.scroll-reveal').forEach(el => {
            observer.observe(el);
        });
    }, 100);
    
    
    const statObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.animated) {
                const statNumber = entry.target.querySelector('.stat-number');
                if (statNumber) {
                    animateStatNumber(statNumber);
                    entry.target.dataset.animated = 'true';
                }
            }
        });
    }, { threshold: 0.5 });
    
    setTimeout(() => {
        document.querySelectorAll('.stat-card').forEach(card => {
            statObserver.observe(card);
        });
    }, 100);
}

function animateStatNumber(element) {
    const text = element.textContent;
    const number = parseInt(text.replace(/\D/g, ''));
    const suffix = text.replace(/[0-9]/g, '');
    
    let current = 0;
    const increment = number / 60; 
    const duration = 2000;
    const frameTime = duration / 60;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= number) {
            element.textContent = number + suffix;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + suffix;
        }
    }, frameTime);
}

function initTypingEffect() {
    const titleLine = document.querySelector('.title-line');
    if (!titleLine) return;
    
    const text = titleLine.textContent;
    titleLine.textContent = '';
    titleLine.style.display = 'inline-block';
    
    let index = 0;
    
    function type() {
        if (index < text.length) {
            titleLine.textContent += text.charAt(index);
            index++;
            setTimeout(type, 100);
        }
    }
    
    
    setTimeout(type, 500);
}

function initMagneticButtons() {
    if (window.innerWidth < 768) return;
    
    const buttons = document.querySelectorAll('.btn, .social-link');
    
    buttons.forEach(button => {
        button.addEventListener('mousemove', (e) => {
            const { left, top, width, height } = button.getBoundingClientRect();
            const centerX = left + width / 2;
            const centerY = top + height / 2;
            
            const deltaX = (e.clientX - centerX) * 0.3;
            const deltaY = (e.clientY - centerY) * 0.3;
            
            button.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
        });
        
        button.addEventListener('mouseleave', () => {
            button.style.transform = 'translate(0, 0)';
        });
    });
}

initMagneticButtons();

function initSmoothScrollEnhanced() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            
            const target = document.querySelector(href);
            if (!target) return;
            
            const navHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = target.offsetTop - navHeight;
            
            
            const start = window.pageYOffset;
            const distance = targetPosition - start;
            const duration = 1000;
            let startTime = null;
            
            function easeInOutCubic(t) {
                return t < 0.5 
                    ? 4 * t * t * t 
                    : 1 - Math.pow(-2 * t + 2, 3) / 2;
            }
            
            function animation(currentTime) {
                if (startTime === null) startTime = currentTime;
                const timeElapsed = currentTime - startTime;
                const progress = Math.min(timeElapsed / duration, 1);
                
                window.scrollTo(0, start + distance * easeInOutCubic(progress));
                
                if (timeElapsed < duration) {
                    requestAnimationFrame(animation);
                }
            }
            
            requestAnimationFrame(animation);
        });
    });
}

initSmoothScrollEnhanced();

if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.style.setProperty('--transition-fast', '0s');
    document.documentElement.style.setProperty('--transition-base', '0s');
    document.documentElement.style.setProperty('--transition-slow', '0s');
}


document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        document.body.style.animationPlayState = 'paused';
    } else {
        document.body.style.animationPlayState = 'running';
    }
});