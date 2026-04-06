// 1. Mobile Menu Toggle
const menuBtn = document.getElementById('menu-btn');
const navLinks = document.getElementById('nav-links');
const navItems = document.querySelectorAll('.nav-links a');

menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = menuBtn.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('ri-menu-3-line');
        icon.classList.add('ri-close-line');
    } else {
        icon.classList.remove('ri-close-line');
        icon.classList.add('ri-menu-3-line');
    }
});

navItems.forEach(item => {
    item.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = menuBtn.querySelector('i');
        icon.classList.remove('ri-close-line');
        icon.classList.add('ri-menu-3-line');
    });
});

// 2. Navbar Scroll Effect & Spy
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href').includes(current)) {
            item.classList.add('active');
        }
    });
});

// 3. Custom Cursor
const cursorDot = document.getElementById('cursor-dot');
const cursorOutline = document.getElementById('cursor-outline');

window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    // Add slight delay for outline
    setTimeout(() => {
        cursorOutline.style.left = `${posX}px`;
        cursorOutline.style.top = `${posY}px`;
    }, 50);
});

document.querySelectorAll('a, button, input, textarea, .project-card, .repo-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursorOutline.style.width = '60px';
        cursorOutline.style.height = '60px';
        cursorOutline.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
    });
    el.addEventListener('mouseleave', () => {
        cursorOutline.style.width = '40px';
        cursorOutline.style.height = '40px';
        cursorOutline.style.backgroundColor = 'transparent';
    });
});

// 4. Reveal Animations on Scroll
function reveal() {
    const reveals = document.querySelectorAll('.reveal');
    for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const elementTop = reveals[i].getBoundingClientRect().top;
        const elementVisible = 100;

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add('active');
        }
    }
}
window.addEventListener('scroll', reveal);
reveal(); // Trigger on load

// 5. Typewriter Effect
const typewriter = new Typewriter('#typewriter', {
    loop: true,
    delay: 75,
});

typewriter
    .pauseFor(1000)
    .typeString('<span style="color: var(--accent-secondary)">Software Developer</span>')
    .pauseFor(2000)
    .deleteChars(18)
    .typeString('<span style="color: var(--accent-primary)">AI & Data Science Student</span>')
    .pauseFor(2000)
    .deleteChars(25)
    .typeString('<span style="color: var(--accent-secondary)">Real-Time Systems Enthusiast</span>')
    .pauseFor(2000)
    .start();

// 6. Particles.js configuration
particlesJS("particles-js", {
    "particles": {
        "number": {
            "value": 40,
            "density": {
                "enable": true,
                "value_area": 800
            }
        },
        "color": {
            "value": ["#4f46e5", "#06b6d4", "#8b5cf6"]
        },
        "shape": {
            "type": "circle",
        },
        "opacity": {
            "value": 0.3,
            "random": false,
        },
        "size": {
            "value": 3,
            "random": true,
        },
        "line_linked": {
            "enable": true,
            "distance": 150,
            "color": "#a1a1aa",
            "opacity": 0.2,
            "width": 1
        },
        "move": {
            "enable": true,
            "speed": 1.5,
            "direction": "none",
            "random": true,
            "straight": false,
            "out_mode": "out",
            "bounce": false,
        }
    },
    "interactivity": {
        "detect_on": "canvas",
        "events": {
            "onhover": {
                "enable": true,
                "mode": "grab"
            },
            "onclick": {
                "enable": true,
                "mode": "push"
            },
            "resize": true
        },
        "modes": {
            "grab": {
                "distance": 140,
                "line_linked": {
                    "opacity": 0.5
                }
            },
            "push": {
                "particles_nb": 3
            }
        }
    },
    "retina_detect": true
});

// 7. Auto Fetch GitHub Projects
async function fetchGitHubRepos() {
    const username = 'sreeruthin'; // GitHub Username
    const repoContainer = document.getElementById('repo-container');
    
    try {
        const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`);
        
        if (!response.ok) {
            throw new Error('Could not fetch repos');
        }
        
        const repos = await response.json();
        
        if (repos.length === 0) {
            repoContainer.innerHTML = '<div style="text-align: center; width: 100%; color: var(--text-muted);">No public repositories found.</div>';
            return;
        }

        repoContainer.innerHTML = ''; // Clear loading text
        
        repos.forEach(repo => {
            // Skip forks
            if (repo.fork) return;
            
            const desc = repo.description || 'No description provided.';
            const language = repo.language || 'Code';
            
            const repoCard = document.createElement('a');
            repoCard.href = repo.html_url;
            repoCard.target = '_blank';
            repoCard.className = 'repo-card glass-panel reveal';
            
            repoCard.innerHTML = `
                <h4 class="repo-name"><i class="ri-git-repository-line"></i> ${repo.name}</h4>
                <p class="repo-desc">${desc}</p>
                <div class="repo-stats">
                    <span><i class="ri-code-box-line"></i> ${language}</span>
                    <span><i class="ri-star-line"></i> ${repo.stargazers_count}</span>
                    <span><i class="ri-git-branch-line"></i> ${repo.forks_count}</span>
                </div>
            `;
            
            repoContainer.appendChild(repoCard);
        });
        
        // Re-trigger reveal for dynamically added elements
        setTimeout(reveal, 100);
        
    } catch (error) {
        console.error('Error fetching repos:', error);
        repoContainer.innerHTML = '<div style="text-align: center; width: 100%; color: var(--accent-primary);">Failed to load repositories. Please check GitHub.</div>';
    }
}

// Call on load
document.addEventListener('DOMContentLoaded', () => {
    fetchGitHubRepos();
});
