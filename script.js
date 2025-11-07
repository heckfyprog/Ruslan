document.addEventListener('DOMContentLoaded', () => {
            
    const header = document.getElementById('header');
    const menuToggle = document.getElementById('menu-toggle');
    const menu = document.getElementById('menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('main section');
    const particleCanvas = document.getElementById('particle-canvas');
    // Перевірка, чи canvas існує, перед отриманням context
    const ctx = particleCanvas ? particleCanvas.getContext('2d') : null;
    let particlesArray;

    const contactMessage = document.getElementById('contact-message');
    const sendEmailBtn = document.getElementById('send-email-btn');
    const userEmail = "ваша.пошта@example.com"; // Замініть на вашу пошту

    // Перевірка елементів перед використанням
    if (document.getElementById('current-year')) {
        document.getElementById('current-year').textContent = new Date().getFullYear();
    }

    function setCanvasSize() {
        if (!particleCanvas) return;
        particleCanvas.width = window.innerWidth;
        particleCanvas.height = window.innerHeight;
    }

    class Particle {
        constructor() {
            this.x = Math.random() * particleCanvas.width;
            this.y = Math.random() * particleCanvas.height;
            this.size = Math.random() * 2 + 1;
            this.speedX = Math.random() * 1 - 0.5;
            this.speedY = Math.random() * 1 - 0.5;
            this.color = 'rgba(255, 255, 255, 0.3)';
        }
        update() {
            if (this.x > particleCanvas.width || this.x < 0) {
                this.speedX = -this.speedX;
            }
            if (this.y > particleCanvas.height || this.y < 0) {
                this.speedY = -this.speedY;
            }
            this.x += this.speedX;
            this.y += this.speedY;
        }
        draw() {
            if (!ctx) return;
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function initParticles() {
        if (!particleCanvas) return;
        particlesArray = [];
        let numberOfParticles = (particleCanvas.height * particleCanvas.width) / 9000;
        for (let i = 0; i < numberOfParticles; i++) {
            particlesArray.push(new Particle());
        }
    }

    function animateParticles() {
        if (!ctx || !particlesArray) return;
        ctx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();
        }
        requestAnimationFrame(animateParticles);
    }

    // Запускаємо анімацію частинок, тільки якщо canvas існує
    if (particleCanvas && ctx) {
        setCanvasSize();
        initParticles();
        animateParticles();

        window.addEventListener('resize', () => {
            setCanvasSize();
            initParticles();
        });
    }


    window.addEventListener('scroll', () => {
        if (header) {
            if (window.scrollY > 50) {
                header.classList.add('bg-neutral-900/90', 'backdrop-blur-lg', 'shadow-lg');
            } else {
                header.classList.remove('bg-neutral-900/90', 'backdrop-blur-lg', 'shadow-lg');
            }
        }
    });

    if (menuToggle && menu) {
        menuToggle.addEventListener('click', () => {
            menu.classList.toggle('hidden');
            menu.classList.toggle('flex');
            
            if (menu.classList.contains('flex')) {
                menuToggle.innerHTML = '<span class="text-3xl">✕</span>';
            } else {
                menuToggle.innerHTML = '<span class="text-3xl">☰</span>';
            }
        });
    }
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            if (link.hash !== "") {
                e.preventDefault();
                const hash = link.hash;
                const targetSection = document.querySelector(hash);
                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
            if (menu && menu.classList.contains('flex')) {
                menu.classList.remove('flex');
                menu.classList.add('hidden');
                if (menuToggle) {
                    menuToggle.innerHTML = '<span class="text-3xl">☰</span>';
                }
            }
        });
    });

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll('.scroll-target').forEach(target => {
        scrollObserver.observe(target);
    });
    
    if (sections.length > 0) {
        const navObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    document.querySelectorAll('.nav-link').forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${id}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }, {
            rootMargin: '-50% 0px -50% 0px'
        });

        sections.forEach(section => {
            navObserver.observe(section);
        });
    }

    // --- Contact Form Logic ---

    function updateSendButtonHref() {
        if (!contactMessage || !sendEmailBtn) return;
        
        const message = encodeURIComponent(contactMessage.value);
        sendEmailBtn.href = `mailto:${userEmail}?subject=Запит%20з%20портфоліо&body=${message}`;
    }

    // Initial state
    updateSendButtonHref();

    if (contactMessage) {
        contactMessage.addEventListener('input', updateSendButtonHref);
    }

    // --- End of Contact Form Logic ---


    // --- Skills Chart Logic ---
    const skillsChartCanvas = document.getElementById('skillsChart');
    
    // Перевіряємо, чи існує Chart та елемент canvas
    if (typeof Chart !== 'undefined' && skillsChartCanvas) {
        const skillsChartCtx = skillsChartCanvas.getContext('2d');
        const skillsChart = new Chart(skillsChartCtx, {
            type: 'radar',
            data: {
                labels: ['JavaScript (ES6+)', 'React / Next.js', 'Tailwind CSS', 'Node.js', 'UI/UX Дизайн', 'Figma', 'TypeScript'],
                datasets: [{
                    label: 'Рівень володіння',
                    data: [90, 85, 95, 75, 80, 88, 70],
                    backgroundColor: 'rgba(13, 148, 136, 0.2)', // teal-600
                    borderColor: 'rgba(13, 148, 136, 1)',
                    borderWidth: 2,
                    pointBackgroundColor: 'rgba(13, 148, 136, 1)',
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: 'rgba(13, 148, 136, 1)'
                }]
            },
            options: {
                maintainAspectRatio: false,
                scales: {
                    r: {
                        angleLines: {
                            color: 'rgba(0, 0, 0, 0.1)'
                        },
                        grid: {
                            color: 'rgba(0, 0, 0, 0.1)'
                        },
                        pointLabels: {
                            font: {
                                size: 14,
                                family: 'Inter, sans-serif'
                            },
                            color: '#404040' // neutral-700
                        },
                        ticks: {
                            backdropColor: 'transparent',
                            color: '#525252', // neutral-600
                            font: {
                                size: 12
                            },
                            stepSize: 20,
                            beginAtZero: true,
                            max: 100,
                            display: false
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        enabled: true,
                        backgroundColor: '#171717', // neutral-900
                        titleFont: {
                            size: 14,
                            family: 'Inter, sans-serif'
                        },
                        bodyFont: {
                            size: 12,
                            family: 'Inter, sans-serif'
                        },
                        padding: 12,
                        cornerRadius: 4
                    }
                }
            }
        });
    }
    // --- End of Skills Chart Logic ---
});