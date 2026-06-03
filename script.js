/* ==========================================================================
   Veltrix Interactivity Engine (Vanilla JS)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* --------------------------------------------------------------------------
       1. Theme Toggle System
       -------------------------------------------------------------------------- */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // Load initial theme
    const savedTheme = localStorage.getItem('veltrix-theme') || 'dark';
    htmlElement.setAttribute('data-theme', savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('veltrix-theme', newTheme);
    });

    /* --------------------------------------------------------------------------
       2. Scroll Reveal Animation Engine
       -------------------------------------------------------------------------- */
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    /* --------------------------------------------------------------------------
       3. Spotlight Mouse Grid Effect (Services)
       -------------------------------------------------------------------------- */
    const spotlightCards = document.querySelectorAll('[data-spotlight]');

    spotlightCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    /* --------------------------------------------------------------------------
       4. 3D Rotating Works Carousel
       -------------------------------------------------------------------------- */
    const carousel = document.getElementById('works-carousel');
    const cards = document.querySelectorAll('.carousel-card');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const dotsContainer = document.getElementById('carousel-dots');

    const cardCount = cards.length;
    const angleStep = 360 / cardCount;
    let currentRotationAngle = 0;
    let autoplayTimer = null;
    let isHovered = false;
    const radius = 280; // Radius of the 3D cylinder in px

    // Setup Cylindrical Layout
    function arrangeCarousel() {
        cards.forEach((card, index) => {
            const cardAngle = index * angleStep;
            card.style.transform = `rotateY(${cardAngle}deg) translateZ(${radius}px)`;
        });
        updateIndicatorDots();
        updateActiveCardClass();
    }

    // Set Active State on Center Card
    function updateActiveCardClass() {
        const normalizedAngle = ((currentRotationAngle % 360) + 360) % 360;
        const activeIndex = (cardCount - Math.round(normalizedAngle / angleStep)) % cardCount;

        cards.forEach((card, idx) => {
            if (idx === activeIndex) {
                card.classList.add('active-card');
            } else {
                card.classList.remove('active-card');
            }
        });
    }

    // Create Dot Indicators
    function setupDots() {
        dotsContainer.innerHTML = '';
        for (let i = 0; i < cardCount; i++) {
            const dot = document.createElement('span');
            dot.classList.add('carousel-dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => {
                rotateToCard(i);
            });
            dotsContainer.appendChild(dot);
        }
    }

    function updateIndicatorDots() {
        const normalizedAngle = ((currentRotationAngle % 360) + 360) % 360;
        const activeIndex = (cardCount - Math.round(normalizedAngle / angleStep)) % cardCount;
        const dots = dotsContainer.querySelectorAll('.carousel-dot');

        dots.forEach((dot, idx) => {
            if (idx === activeIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    function rotateCarousel(direction) {
        if (direction === 'next') {
            currentRotationAngle -= angleStep;
        } else {
            currentRotationAngle += angleStep;
        }
        carousel.style.transform = `rotateY(${currentRotationAngle}deg)`;
        updateIndicatorDots();
        updateActiveCardClass();
    }

    function rotateToCard(index) {
        const normalizedAngle = ((currentRotationAngle % 360) + 360) % 360;
        const currentActive = (cardCount - Math.round(normalizedAngle / angleStep)) % cardCount;

        let diff = index - currentActive;
        // Find shortest path in circular system
        if (diff > cardCount / 2) diff -= cardCount;
        if (diff < -cardCount / 2) diff += cardCount;

        currentRotationAngle -= diff * angleStep;
        carousel.style.transform = `rotateY(${currentRotationAngle}deg)`;
        updateIndicatorDots();
        updateActiveCardClass();
    }

    // Event Listeners
    nextBtn.addEventListener('click', () => {
        rotateCarousel('next');
    });

    prevBtn.addEventListener('click', () => {
        rotateCarousel('prev');
    });

    // Carousel Autoplay Loop
    function startAutoplay() {
        autoplayTimer = setInterval(() => {
            if (!isHovered) {
                rotateCarousel('next');
            }
        }, 4000);
    }

    carousel.addEventListener('mouseenter', () => isHovered = true);
    carousel.addEventListener('mouseleave', () => isHovered = false);

    // Initial setup
    arrangeCarousel();
    setupDots();
    startAutoplay();

    /* --------------------------------------------------------------------------
       5. Works Modal Data & Handling
       -------------------------------------------------------------------------- */
    const modal = document.getElementById('works-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');

    // Project Database Content
    const projectDetails = {
        ramesh: {
            title: "P. Ramesh Insurance Advisor",
            tag: "Insurance Solutions",
            desc: "A professional portfolio platform for a trusted composite insurance advisor with 15+ years of experience, offering comprehensive personal and business insurance solutions (Health, Vehicle, Life, Travel).",
            time: "3 Weeks",
            tech: "React, Vite, CSS Grid",
            image: "assets/ramesh.png",
            link: "https://www.ramesh4healthwealth.in/",
            scope: [
                "Designed a responsive, user-friendly insurance landing page",
                "Implemented call-to-action enquiry forms for client quotes",
                "Integrated premium branding assets and brand partnership modules"
            ]
        },
        gkspeedwheels: {
            title: "GK Speed Wheels",
            tag: "Car Rental Platform",
            desc: "A premium car rental and travel agency portal offering hassle-free bookings for hatchbacks, sedans, SUVs, and Tempo Travellers in Pattukkottai.",
            time: "4 Weeks",
            tech: "React, Vite, Node.js, WhatsApp API",
            image: "assets/gkspeedwheels.png",
            link: "https://gkspeedwheels.in/",
            scope: [
                "Developed a beautiful dark-themed fleet showcase UI",
                "Integrated quick WhatsApp booking redirection links",
                "Created responsive vehicle detail filtering options"
            ]
        },
        frutico: {
            title: "Frutico Ice Cream",
            tag: "FMCG & Dairy Landing",
            desc: "A fresh, pastel-themed landing page showcasing 100% natural, chemical-free fruit ice creams and premium dairy products crafted from Kolli Hills & Nilgiris fruits.",
            time: "3 Weeks",
            tech: "React, Vite, Berkshire Swash Fonts",
            image: "assets/frutico.png",
            link: "https://www.ifrutico.com/",
            scope: [
                "Crafted a vibrant, organic design layout highlighting flavors",
                "Built dynamic flavor explorer elements and contact portals",
                "Integrated dealership enquiry flows and responsive navigation"
            ]
        },
        yaashvan: {
            title: "Yaashvan Veterinary Services",
            tag: "Biotech & Livestock",
            desc: "A scientific, next-generation biotech platform providing veterinary solutions, feed mill optimization, and farm biosecurity for protein producers globally.",
            time: "5 Weeks",
            tech: "React, Vite, Framer Motion, Chart.js",
            image: "assets/yaashvan.png",
            link: "https://yaashvanveterinary.com/",
            scope: [
                "Designed a clean, modern biotech dashboard for livestock growth metrics",
                "Implemented interactive product catalog with search and filters",
                "Developed responsive layout showcasing ISO certified processes"
            ]
        }
    };

    // Open Modal
    cards.forEach(card => {
        card.addEventListener('click', (e) => {
            const projectKey = card.getAttribute('data-project');
            const data = projectDetails[projectKey];

            if (data) {
                document.getElementById('modal-project-title').textContent = data.title;
                document.getElementById('modal-project-tag').textContent = data.tag;
                document.getElementById('modal-project-desc').textContent = data.desc;
                document.getElementById('modal-metric-time').textContent = data.time;
                document.getElementById('modal-metric-tech').textContent = data.tech;

                // Screenshot Image or fallback graphic
                const modalImg = document.getElementById('modal-project-image');
                const defaultGraphic = document.getElementById('modal-default-graphic');
                if (data.image) {
                    modalImg.src = data.image;
                    modalImg.style.display = 'block';
                    defaultGraphic.style.display = 'none';
                } else {
                    modalImg.style.display = 'none';
                    defaultGraphic.style.display = 'flex';
                }

                // Launch Site Link redirect
                const linkBtn = document.getElementById('modal-project-link');
                if (data.link) {
                    linkBtn.href = data.link;
                    linkBtn.style.display = 'inline-flex';
                } else {
                    linkBtn.style.display = 'none';
                }

                const scopeList = document.getElementById('modal-project-scope-list');
                scopeList.innerHTML = '';
                data.scope.forEach(item => {
                    const li = document.createElement('li');
                    li.textContent = item;
                    scopeList.appendChild(li);
                });

                modal.classList.add('open');
            }
        });
    });

    // Close Modal
    modalCloseBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    function closeModal() {
        modal.classList.remove('open');
    }

    /* --------------------------------------------------------------------------
       6. Team Cover-Flow Slider & Dock Controller
       -------------------------------------------------------------------------- */
    const teamCards = document.querySelectorAll('.team-card');
    const teamPrevBtn = document.getElementById('team-prev');
    const teamNextBtn = document.getElementById('team-next');
    const teamPlayBtn = document.getElementById('team-play');
    const activeNameEl = document.getElementById('team-active-name');
    const activeRoleEl = document.getElementById('team-active-role');
    const visualizer = document.getElementById('visualizer');

    let teamActiveIndex = 0;
    const teamCardCount = teamCards.length;
    let teamAutoplayInterval = null;
    let teamIsPlaying = false;

    // Cover Flow rendering algorithm
    function updateTeamSlider() {
        teamCards.forEach((card, index) => {
            // Clear current classes/styles
            card.style.pointerEvents = 'none';

            let offset = index - teamActiveIndex;

            // Handle wrapping loops for adjacent positions
            if (offset > teamCardCount / 2) offset -= teamCardCount;
            if (offset < -teamCardCount / 2) offset += teamCardCount;

            const absOffset = Math.abs(offset);

            if (offset === 0) {
                // Active Card
                card.style.transform = 'translate3d(0, 0, 0) scale(1) rotateY(0deg)';
                card.style.opacity = '1';
                card.style.zIndex = '10';
                card.style.pointerEvents = 'auto';

                // Update Dock Info
                const name = card.querySelector('h3').textContent;
                const role = card.querySelector('.team-role').textContent;
                activeNameEl.textContent = name;
                activeRoleEl.textContent = role;
            }
            else if (offset === 1 || (offset === -3 && index === 3)) {
                // Stack Card on Right
                card.style.transform = 'translate3d(150px, 0, -100px) scale(0.82) rotateY(-15deg)';
                card.style.opacity = '0.55';
                card.style.zIndex = '5';
            }
            else if (offset === -1 || (offset === 3 && index === 0)) {
                // Stack Card on Left
                card.style.transform = 'translate3d(-150px, 0, -100px) scale(0.82) rotateY(15deg)';
                card.style.opacity = '0.55';
                card.style.zIndex = '5';
            }
            else {
                // Out-of-bounds Cards (layered background stack)
                const shiftDirection = offset > 0 ? 1 : -1;
                card.style.transform = `translate3d(${shiftDirection * 280}px, 0, -200px) scale(0.7) rotateY(${-shiftDirection * 30}deg)`;
                card.style.opacity = '0';
                card.style.zIndex = '1';
            }
        });
    }

    function advanceTeam(direction = 'next') {
        if (direction === 'next') {
            teamActiveIndex = (teamActiveIndex + 1) % teamCardCount;
        } else {
            teamActiveIndex = (teamActiveIndex - 1 + teamCardCount) % teamCardCount;
        }
        updateTeamSlider();
    }

    // Play/Pause handling
    function toggleTeamPlay() {
        const iconPlay = teamPlayBtn.querySelector('.icon-play');
        const iconPause = teamPlayBtn.querySelector('.icon-pause');

        if (teamIsPlaying) {
            // Pause
            clearInterval(teamAutoplayInterval);
            iconPlay.classList.remove('hidden');
            iconPause.classList.add('hidden');
            visualizer.classList.remove('animating');
            teamIsPlaying = false;
        } else {
            // Play
            teamAutoplayInterval = setInterval(() => advanceTeam('next'), 3500);
            iconPlay.classList.add('hidden');
            iconPause.classList.remove('hidden');
            visualizer.classList.add('animating');
            teamIsPlaying = true;
        }
    }

    // Events
    teamNextBtn.addEventListener('click', () => {
        advanceTeam('next');
    });

    teamPrevBtn.addEventListener('click', () => {
        advanceTeam('prev');
    });

    teamPlayBtn.addEventListener('click', toggleTeamPlay);

    // Clicking stack cards brings them forward
    teamCards.forEach((card, index) => {
        card.addEventListener('click', () => {
            if (index !== teamActiveIndex) {
                teamActiveIndex = index;
                updateTeamSlider();
            }
        });
    });

    // Initial setup
    updateTeamSlider();

    // Mobile menu drawer toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const drawer = document.querySelector('.mobile-drawer');
    const drawerClose = document.querySelector('.drawer-close');
    const drawerLinks = document.querySelectorAll('.drawer-link');

    mobileBtn.addEventListener('click', () => {
        drawer.classList.add('open');
    });

    drawerClose.addEventListener('click', () => {
        drawer.classList.remove('open');
    });

    drawerLinks.forEach(link => {
        link.addEventListener('click', () => {
            drawer.classList.remove('open');
        });
    });

    // Contact Enquiry Form Interception (Visual Feedback)
    const enquiryForm = document.getElementById('enquiry-form');
    enquiryForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Visual sending transition on button
        const submitBtn = enquiryForm.querySelector('button[type="submit"]');
        const originalContent = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Transmitting... <i class="fa-solid fa-spinner fa-spin"></i>';

        setTimeout(() => {
            submitBtn.innerHTML = 'Sent Successfully! <i class="fa-solid fa-circle-check"></i>';
            enquiryForm.reset();

            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalContent;
            }, 3000);
        }, 2000);
    });

    /* --------------------------------------------------------------------------
       7. Premium Custom Cursor Follower & Ambient Glow
       -------------------------------------------------------------------------- */
    const customCursor = document.getElementById('custom-cursor');
    const cursorGlow = document.getElementById('cursor-glow');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let cursorX = mouseX;
    let cursorY = mouseY;
    let glowX = mouseX;
    let glowY = mouseY;

    let isMouseActive = false;

    // Track mouse coordinates
    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        if (!isMouseActive) {
            isMouseActive = true;
            customCursor.style.opacity = '1';
            cursorGlow.style.opacity = '0.5';
        }
    });

    // Hide cursors when leaving window
    document.addEventListener('mouseleave', () => {
        customCursor.style.opacity = '0';
        cursorGlow.style.opacity = '0';
        isMouseActive = false;
    });

    document.addEventListener('mouseenter', () => {
        customCursor.style.opacity = '1';
        cursorGlow.style.opacity = '0.5';
        isMouseActive = true;
    });

    // Dynamic animation loop for smooth trailing follower with spring-damping
    function animateCursor() {
        // Dot follower: very tight delay
        cursorX += (mouseX - cursorX) * 0.3;
        cursorY += (mouseY - cursorY) * 0.3;

        // Ring glow: slower delay for smooth lag trail
        glowX += (mouseX - glowX) * 0.12;
        glowY += (mouseY - glowY) * 0.12;

        customCursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
        cursorGlow.style.transform = `translate3d(${glowX}px, ${glowY}px, 0) translate(-50%, -50%)`;

        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover state transitions on interactive targets
    function updateHoverListeners() {
        const interactiveElements = document.querySelectorAll(
            'a, button, select, input, textarea, [data-project], .carousel-card, .team-card, .testimonial-card, .theme-toggle-btn, .carousel-arrow, .carousel-dot'
        );

        interactiveElements.forEach(el => {
            el.removeEventListener('mouseenter', addHoverClass);
            el.removeEventListener('mouseleave', removeHoverClass);

            el.addEventListener('mouseenter', addHoverClass);
            el.addEventListener('mouseleave', removeHoverClass);
        });
    }

    function addHoverClass() {
        customCursor.classList.add('hovering');
        cursorGlow.classList.add('hovering');
    }

    function removeHoverClass() {
        customCursor.classList.remove('hovering');
        cursorGlow.classList.remove('hovering');
    }

    updateHoverListeners();

    // Update hover listeners on structural mutations
    const observer = new MutationObserver(() => {
        updateHoverListeners();
    });
    observer.observe(document.body, { childList: true, subtree: true });

});
