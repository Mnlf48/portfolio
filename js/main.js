



document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initScrollEffects();
    initProjectsGrid();
    initSmoothScroll();
    initParallaxEffects();
    initCursorEffects();
});





function initNavigation() {
    const navbar = document.getElementById('navbar');
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
    
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', () => {
            mobileMenuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });
    }
    
    
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                mobileMenuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });
    
    
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
}





function initScrollEffects() {
    const scrollRevealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealOnScroll = () => {
        scrollRevealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                element.classList.add('revealed');
            }
        });
    };
    
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); 
}





function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            if (href === '#') return;
            
            e.preventDefault();
            
            const target = document.querySelector(href);
            
            if (target) {
                const navHeight = document.getElementById('navbar').offsetHeight;
                const targetPosition = target.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}





function initParallaxEffects() {
    const heroDecoration = document.querySelector('.hero-decoration');
    
    if (heroDecoration) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * 0.3;
            heroDecoration.style.transform = `translateY(calc(-50% + ${rate}px))`;
        });
    }
}





function initCursorEffects() {
    if (window.innerWidth < 768) return; 
    
    const interactiveElements = document.querySelectorAll('a, button, .project-card, .skill-tag, .stat-card');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            document.body.style.cursor = 'pointer';
        });
        
        element.addEventListener('mouseleave', () => {
            document.body.style.cursor = 'default';
        });
    });
}





function initProjectsGrid() {
    const projectsGrid = document.getElementById('projectsGrid');
    
    if (!projectsGrid || typeof projectsData === 'undefined') {
        console.warn('Projects data not found');
        return;
    }
    
    projectsData.forEach((project, index) => {
        const projectCard = createProjectCard(project);
        projectCard.classList.add('scroll-reveal');
        projectCard.style.transitionDelay = `${index * 0.1}s`;
        projectsGrid.appendChild(projectCard);
    });
}

function createProjectCard(project) {
    const card = document.createElement('div');
    card.className = 'project-card';
    
    const header = document.createElement('div');
    header.className = 'project-header';
    
    const title = document.createElement('h3');
    title.className = 'project-title';
    title.textContent = project.title;
    
    const description = document.createElement('p');
    description.className = 'project-description';
    description.textContent = project.description;
    
    const techContainer = document.createElement('div');
    techContainer.className = 'project-tech';
    
    project.tech.forEach(tech => {
        const techTag = document.createElement('span');
        techTag.className = 'tech-tag';
        techTag.textContent = tech;
        techContainer.appendChild(techTag);
    });
    
    header.appendChild(title);
    header.appendChild(description);
    header.appendChild(techContainer);
    
    const linksContainer = document.createElement('div');
    linksContainer.className = 'project-links';
    
    
    if (project.liveUrl) {
        const liveLink = document.createElement('a');
        liveLink.href = project.liveUrl;
        liveLink.className = 'project-link';
        liveLink.textContent = 'Live Demo';
        liveLink.target = '_blank';
        liveLink.rel = 'noopener noreferrer';
        linksContainer.appendChild(liveLink);
    }
    
    
    if (project.githubUrl) {
        const githubLink = document.createElement('a');
        githubLink.href = project.githubUrl;
        githubLink.className = 'project-link';
        githubLink.textContent = 'GitHub';
        githubLink.target = '_blank';
        githubLink.rel = 'noopener noreferrer';
        linksContainer.appendChild(githubLink);
    }
    
    card.appendChild(header);
    
    
    if (linksContainer.children.length > 0) {
        card.appendChild(linksContainer);
    }
    
    return card;
}






function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}


function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}


if ('IntersectionObserver' in window) {
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -80px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    
    setTimeout(() => {
        document.querySelectorAll('.scroll-reveal').forEach(el => {
            observer.observe(el);
        });
    }, 100);
}





document.addEventListener('DOMContentLoaded', () => {
    const skillTags = document.querySelectorAll('.skill-tag');
    
    skillTags.forEach(tag => {
        tag.addEventListener('mouseenter', function() {
            this.style.position = 'relative';
            this.style.zIndex = '1';
        });
    });
});





function animateValue(element, start, end, duration, suffix = '') {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        
        
        if (suffix === '%') {
            const value = Math.floor(progress * (end - start) + start);
            element.textContent = value + suffix;
        } else {
            const value = Math.floor(progress * (end - start) + start);
            element.textContent = value + suffix;
        }
        
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}


if ('IntersectionObserver' in window) {
    const statObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.animated) {
                const statNumber = entry.target.querySelector('.stat-number');
                if (statNumber) {
                    const text = statNumber.textContent;
                    
                    
                    let number = 0;
                    let suffix = '';
                    
                    if (text.includes('%')) {
                        number = parseInt(text.replace('%', ''));
                        suffix = '%';
                    } else if (text.includes('+')) {
                        number = parseInt(text.replace('+', ''));
                        suffix = '+';
                    } else {
                        number = parseInt(text);
                        suffix = '';
                    }
                    
                    animateValue(statNumber, 0, number, 2000, suffix);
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