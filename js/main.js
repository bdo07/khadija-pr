document.addEventListener("DOMContentLoaded", () => {

    // 1. Smooth Scroll Animations using Intersection Observer
    const animatedElements = document.querySelectorAll('.fade-in, .reveal-up, .reveal-left, .reveal-right');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated-visible');
                
                // Trigger statistics counters if the visible container contains them
                if(entry.target.classList.contains('reveal-up') && entry.target.querySelector('.count')) {
                    startCounters();
                }
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => scrollObserver.observe(el));

    // 2. Photo Gallery Filters
    const filterButtons = document.querySelectorAll('.btn-filter');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Adjust active state
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            galleryItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => item.style.opacity = '1', 50);
                } else {
                    item.style.opacity = '0';
                    setTimeout(() => item.style.display = 'none', 300);
                }
            });
        });
    });

    // 3. Custom Vanilla Lightbox for Pictures
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');

    galleryItems.forEach(item => {
        const img = item.querySelector('img');
        img.addEventListener('click', () => {
            lightboxImg.src = img.src;
            lightbox.classList.add('active');
        });
    });

    lightboxClose.addEventListener('click', () => lightbox.classList.remove('active'));
    lightbox.addEventListener('click', (e) => {
        if(e.target !== lightboxImg) lightbox.classList.remove('active');
    });

    // 4. Video Portfolio Modal Trigger Setup
    const videoCards = document.querySelectorAll('.video-card');
    const modalVideo = document.getElementById('modalVideo');
    const videoModalEl = document.getElementById('videoModal');
    
    if (videoModalEl) {
        const videoModal = new bootstrap.Modal(videoModalEl);
        
        videoCards.forEach(card => {
            card.addEventListener('click', () => {
                const videoUrl = card.getAttribute('data-video-url');
                modalVideo.src = videoUrl;
                videoModal.show();
                modalVideo.play();
            });
        });

        videoModalEl.addEventListener('hidden.bs.modal', () => {
            modalVideo.pause();
            modalVideo.src = "";
        });
    }

    // 5. Stat Counter Animation Engine
    function startCounters() {
        const counters = document.querySelectorAll('.count');
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const speed = target / 60; // Smooth uniform runtime speed

                if (count < target) {
                    counter.innerText = Math.ceil(count + speed);
                    setTimeout(updateCount, 20);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    }

    // Fallback counter starter for visibility standard
    setTimeout(startCounters, 1500);

    // 6. Smooth Navbar Scroll Dynamics
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target) {
                window.scrollTo({
                    top: target.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 7. Simulated Contact Form Handlers
    const contactForm = document.getElementById('contactForm');
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you gorgeous! Your beautiful inquiry was successfully sent.');
            contactForm.reset();
        });
    }
});